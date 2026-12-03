import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import { BlogAnalytics, BlogArticle, BlogSection, BlogStatus } from '../types/apn';
import { db, handleFirestoreError, OperationType } from './firebase';

const ID_PATTERN = /^[a-zA-Z0-9_-]+$/;
const SLUG_PATTERN = /^[a-z0-9-]+$/;

const clampStr = (val: string | undefined, max: number, fallback = ''): string => {
  const cleaned = (val ?? fallback).trim();
  return cleaned.slice(0, max);
};

export const sanitizeBlogId = (rawId: string): string => {
  const cleaned = rawId.trim().replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 128);
  if (ID_PATTERN.test(cleaned)) return cleaned;
  return `blog-${Date.now()}`;
};

export const sanitizeSlug = (rawSlug: string, fallbackTitle: string): string => {
  const source = (rawSlug || fallbackTitle || 'article').toLowerCase();
  const cleaned = source
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 160);
  if (SLUG_PATTERN.test(cleaned) && cleaned.length > 0) return cleaned;
  return `article-${Date.now()}`;
};

const sanitizeSections = (sections: BlogSection[]): BlogSection[] =>
  sections
    .filter((s) => s.heading.trim() || s.paragraphs.some((p) => p.trim()))
    .slice(0, 30)
    .map((sec) => {
      const cleaned: BlogSection = {
        heading: clampStr(sec.heading, 300, 'Overview') || 'Overview',
        paragraphs: sec.paragraphs
          .map((p) => clampStr(p, 5000))
          .filter(Boolean)
          .slice(0, 30),
      };
      const cleanedBullets = (sec.bullets || [])
        .map((b) => clampStr(b, 1000))
        .filter(Boolean)
        .slice(0, 30);
      if (cleanedBullets.length > 0) {
        cleaned.bullets = cleanedBullets;
      }
      return cleaned;
    });

export const sanitizeAnalytics = (analytics?: Partial<BlogAnalytics>): BlogAnalytics => {
  const daily = Array.isArray(analytics?.dailyViews) ? analytics.dailyViews.slice(0, 7) : [];
  while (daily.length < 7) daily.push(0);
  return {
    views: Math.max(0, Math.round(Number(analytics?.views || 0))),
    portalReads: Math.max(0, Math.round(Number(analytics?.portalReads || 0))),
    avgReadSeconds: Math.min(86400, Math.max(0, Math.round(Number(analytics?.avgReadSeconds || 0)))),
    shares: Math.max(0, Math.round(Number(analytics?.shares || 0))),
    dailyViews: daily.map((n) => Math.max(0, Math.round(Number(n || 0)))),
  };
};

export const sanitizeArticlePayload = (
  article: BlogArticle,
  authorId: string
): {
  blogId: string;
  postFields: Record<string, unknown>;
  analyticsFields: Record<string, unknown>;
} => {
  const blogId = sanitizeBlogId(article.id);
  const slug = sanitizeSlug(article.slug, article.title);
  const title = clampStr(article.title, 240, 'Untitled Article') || 'Untitled Article';
  const excerpt = clampStr(article.excerpt, 600, title) || title;
  const introList = article.introParagraphs
    .map((p) => clampStr(p, 5000))
    .filter(Boolean)
    .slice(0, 30);

  const validStatuses: BlogStatus[] = ['published', 'draft', 'scheduled'];
  const status: BlogStatus = validStatuses.includes(article.status) ? article.status : 'draft';

  const postFields: Record<string, unknown> = {
    id: blogId,
    slug,
    category: clampStr(article.category, 80, 'ServiceNow ITOM') || 'ServiceNow ITOM',
    date: clampStr(article.date, 60, 'Draft') || 'Draft',
    readTime: clampStr(article.readTime, 40, '4 min read') || '4 min read',
    title,
    excerpt,
    author: clampStr(article.author, 120, 'APN Consulting Editorial') || 'APN Consulting Editorial',
    authorRole:
      clampStr(article.authorRole, 120, 'ServiceNow Advisory Practice') ||
      'ServiceNow Advisory Practice',
    introParagraphs: introList.length > 0 ? introList : [excerpt],
    sections: sanitizeSections(article.sections || []),
    status,
    authorId,
  };

  const sourceUrl = clampStr(article.sourceUrl, 500);
  if (sourceUrl) postFields.sourceUrl = sourceUrl;

  const image = clampStr(article.image, 500);
  if (image) postFields.image = image;

  const imageAlt = clampStr(article.imageAlt, 240);
  if (imageAlt) postFields.imageAlt = imageAlt;

  const scheduledFor = clampStr(article.scheduledFor, 64);
  if (scheduledFor) postFields.scheduledFor = scheduledFor;

  const cleanAnalytics = sanitizeAnalytics(article.analytics);

  return {
    blogId,
    postFields,
    analyticsFields: {
      blogId,
      ...cleanAnalytics,
    },
  };
};

export const timestampToIsoMinute = (val: unknown): string => {
  if (val instanceof Timestamp) {
    return val.toDate().toISOString().slice(0, 16);
  }
  if (typeof val === 'string' && val) {
    return val.slice(0, 16);
  }
  return new Date().toISOString().slice(0, 16);
};

export async function saveBlogArticleToFirestore(
  article: BlogArticle,
  adminUid: string
): Promise<void> {
  const { blogId, postFields, analyticsFields } = sanitizeArticlePayload(article, adminUid);
  const blogRef = doc(db, 'blogs', blogId);
  const analyticsRef = doc(db, 'blogAnalytics', blogId);

  try {
    const existingSnap = await getDoc(blogRef);
    if (existingSnap.exists()) {
      const updatePayload: Record<string, unknown> = {
        slug: postFields.slug,
        category: postFields.category,
        date: postFields.date,
        readTime: postFields.readTime,
        title: postFields.title,
        excerpt: postFields.excerpt,
        author: postFields.author,
        authorRole: postFields.authorRole,
        introParagraphs: postFields.introParagraphs,
        sections: postFields.sections,
        status: postFields.status,
        updatedAt: serverTimestamp(),
      };
      if (postFields.sourceUrl !== undefined) updatePayload.sourceUrl = postFields.sourceUrl;
      if (postFields.image !== undefined) updatePayload.image = postFields.image;
      if (postFields.imageAlt !== undefined) updatePayload.imageAlt = postFields.imageAlt;
      if (postFields.scheduledFor !== undefined) {
        updatePayload.scheduledFor = postFields.scheduledFor;
      }
      await updateDoc(blogRef, updatePayload);
    } else {
      await setDoc(blogRef, {
        ...postFields,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `blogs/${blogId}`);
  }

  try {
    await setDoc(analyticsRef, {
      ...analyticsFields,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `blogAnalytics/${blogId}`);
  }
}

export async function updateBlogStatusInFirestore(
  blogId: string,
  status: BlogStatus,
  dateLabel: string,
  scheduledFor?: string
): Promise<void> {
  const cleanId = sanitizeBlogId(blogId);
  const blogRef = doc(db, 'blogs', cleanId);
  try {
    const payload: Record<string, unknown> = {
      status,
      date: clampStr(dateLabel, 60, 'Draft'),
      updatedAt: serverTimestamp(),
    };
    if (scheduledFor) {
      payload.scheduledFor = clampStr(scheduledFor, 64);
    }
    await updateDoc(blogRef, payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `blogs/${cleanId}`);
  }
}

export async function deleteBlogArticleFromFirestore(blogId: string): Promise<void> {
  const cleanId = sanitizeBlogId(blogId);
  try {
    await deleteDoc(doc(db, 'blogs', cleanId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `blogs/${cleanId}`);
  }
  try {
    await deleteDoc(doc(db, 'blogAnalytics', cleanId));
  } catch {
    // Ignore missing analytics doc
  }
}

export async function seedBlogArticlesToFirestore(
  articles: BlogArticle[],
  adminUid: string
): Promise<void> {
  try {
    const batch = writeBatch(db);
    for (const article of articles) {
      const { blogId, postFields, analyticsFields } = sanitizeArticlePayload(article, adminUid);
      batch.set(doc(db, 'blogs', blogId), {
        ...postFields,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      batch.set(doc(db, 'blogAnalytics', blogId), {
        ...analyticsFields,
        updatedAt: serverTimestamp(),
      });
    }
    batch.set(doc(db, 'siteMeta', 'blogCms'), {
      seeded: true,
      updatedBy: adminUid,
      updatedAt: serverTimestamp(),
    });
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'blogs');
  }
}

export async function fetchAnalyticsForAdmin(blogIds: string[]): Promise<Record<string, BlogAnalytics>> {
  const map: Record<string, BlogAnalytics> = {};
  await Promise.all(
    blogIds.map(async (id) => {
      const cleanId = sanitizeBlogId(id);
      try {
        const snap = await getDoc(doc(db, 'blogAnalytics', cleanId));
        if (snap.exists()) {
          const data = snap.data();
          map[cleanId] = sanitizeAnalytics(data as Partial<BlogAnalytics>);
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.GET, `blogAnalytics/${cleanId}`);
      }
    })
  );
  return map;
}

export interface AdminUserRecord {
  uid: string;
  email: string;
  displayName: string;
  addedBy: string;
}

export async function fetchAdminUsers(): Promise<AdminUserRecord[]> {
  try {
    const snap = await getDocs(collection(db, 'admins'));
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        uid: String(data.uid || d.id),
        email: String(data.email || ''),
        displayName: String(data.displayName || ''),
        addedBy: String(data.addedBy || ''),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'admins');
  }
}

export async function addAdminUserRecord(
  uid: string,
  email: string,
  displayName: string,
  addedByUid: string
): Promise<void> {
  const cleanUid = sanitizeBlogId(uid);
  try {
    await setDoc(doc(db, 'admins', cleanUid), {
      uid: cleanUid,
      email: clampStr(email, 254),
      displayName: clampStr(displayName, 120, email) || email,
      addedBy: addedByUid,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `admins/${cleanUid}`);
  }
}

export async function removeAdminUserRecord(uid: string): Promise<void> {
  const cleanUid = sanitizeBlogId(uid);
  try {
    await deleteDoc(doc(db, 'admins', cleanUid));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `admins/${cleanUid}`);
  }
}
