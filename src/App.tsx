/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import { collection, doc, getDoc, onSnapshot, query, where } from 'firebase/firestore';
import { AboutServicesMetricsSection } from './components/AboutServicesMetricsSection';
import { BlogArticlePage } from './components/BlogArticlePage';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import {
  ArticleModal,
  ConsultationModal,
  PrivacyModal,
  ProjectModal,
} from './components/Modals';
import { Navbar } from './components/Navbar';
import { ProcessProjectsPricingSection } from './components/ProcessProjectsPricingSection';
import { SubPages } from './components/SubPages';
import { TestimonialsBlogConnectSection } from './components/TestimonialsBlogConnectSection';
import { BLOG_ARTICLES, WEBINARS } from './data/apnData';
import {
  deleteBlogArticleFromFirestore,
  fetchAnalyticsForAdmin,
  sanitizeAnalytics,
  saveBlogArticleToFirestore,
  seedBlogArticlesToFirestore,
  timestampToIsoMinute,
  updateBlogStatusInFirestore,
} from './lib/blogFirestore';
import {
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
  PRIMARY_ADMIN_EMAIL,
} from './lib/firebase';
import {
  BlogAnalytics,
  BlogArticle,
  BlogSection,
  BlogStatus,
  PageRoute,
  PricingTier,
  ProjectCase,
  ServiceNowSubSection,
  WebinarRegistration,
} from './types/apn';

const WEBINAR_STORAGE_KEY = 'apn_webinar_registrations_v1';
const LOCAL_VIEW_BOOST_KEY = 'apn_blog_local_views_v1';

const ROUTE_TO_PATH: Record<PageRoute, string> = {
  home: '/',
  'about-why': '/about',
  'about-diversity': '/about/diversity',
  'about-sustainability': '/about/csr',
  'services-servicenow': '/services/servicenow',
  'services-staffing': '/services/staffing',
  'services-gcc': '/services/global-capability-center',
  'services-country-enablement': '/services/country-enablement',
  'resources-jobs': '/jobs',
  'resources-webinars': '/webinars',
  'apn-portal': '/apn-portal',
  'resources-blog': '/blog',
  'admin-blogs': '/admin/login',
  pricing: '/pricing',
  contact: '/contact',
};

function getRouteFromLocation(): PageRoute {
  const rawPath = window.location.pathname.replace(/\/+$/, '') || '/';
  const rawHash = window.location.hash.replace(/^#/, '').replace(/\/+$/, '');
  const candidate = rawHash || rawPath;
  if (candidate === '/admin/login' || candidate === '/admin' || candidate === '/admin/blogs') {
    return 'admin-blogs';
  }
  if (candidate.startsWith('/blog')) {
    return 'resources-blog';
  }
  if (candidate === '/about/sustainability' || candidate === '/sustainability-csr') {
    return 'about-sustainability';
  }
  if (candidate === '/global-capability-center') {
    return 'services-gcc';
  }
  if (candidate === '/staffing-servicess' || candidate === '/services/staffing-services') {
    return 'services-staffing';
  }
  if (candidate.startsWith('/services/servicenow') || candidate.startsWith('/services-servicenow')) {
    return 'services-servicenow';
  }
  const matched = (Object.entries(ROUTE_TO_PATH) as [PageRoute, string][]).find(
    ([, path]) => path === candidate
  );
  return matched ? matched[0] : 'home';
}

const DEFAULT_ANALYTICS: BlogAnalytics = {
  views: 0,
  portalReads: 0,
  avgReadSeconds: 180,
  shares: 0,
  dailyViews: [0, 0, 0, 0, 0, 0, 0],
};

function mapFirestoreDocToArticle(
  id: string,
  data: Record<string, unknown>,
  analytics?: BlogAnalytics
): BlogArticle {
  return {
    id: String(data.id || id),
    slug: String(data.slug || id),
    sourceUrl: typeof data.sourceUrl === 'string' ? data.sourceUrl : undefined,
    category: String(data.category || 'ServiceNow ITOM'),
    date: String(data.date || ''),
    readTime: String(data.readTime || '4 min read'),
    title: String(data.title || 'Untitled'),
    excerpt: String(data.excerpt || ''),
    author: String(data.author || 'APN Consulting Editorial'),
    authorRole: String(data.authorRole || 'Advisory Practice'),
    image: typeof data.image === 'string' ? data.image : undefined,
    imageAlt: typeof data.imageAlt === 'string' ? data.imageAlt : undefined,
    introParagraphs: Array.isArray(data.introParagraphs)
      ? data.introParagraphs.map(String)
      : [],
    sections: Array.isArray(data.sections)
      ? (data.sections as BlogSection[])
      : [],
    status:
      data.status === 'published' || data.status === 'draft' || data.status === 'scheduled'
        ? data.status
        : 'draft',
    scheduledFor: typeof data.scheduledFor === 'string' ? data.scheduledFor : undefined,
    updatedAt: timestampToIsoMinute(data.updatedAt),
    analytics: analytics || DEFAULT_ANALYTICS,
  };
}

export default function App() {
  // Firebase Authentication & Admin Authorization State
  const [authReady, setAuthReady] = useState(false);
  const [adminUser, setAdminUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isPrimaryAdmin, setIsPrimaryAdmin] = useState(false);
  const [authError, setAuthError] = useState('');

  // Firestore Blog & Analytics State
  const [cmsSeeded, setCmsSeeded] = useState(false);
  const [metaChecked, setMetaChecked] = useState(false);
  const [firestoreArticles, setFirestoreArticles] = useState<BlogArticle[]>([]);
  const [analyticsMap, setAnalyticsMap] = useState<Record<string, BlogAnalytics>>({});
  const autoSeedTriggeredRef = useRef(false);

  // Local read-view increments (zero unauthenticated Firestore writes)
  const [localViewBoosts, setLocalViewBoosts] = useState<Record<string, number>>(() => {
    try {
      const raw = localStorage.getItem(LOCAL_VIEW_BOOST_KEY);
      return raw ? (JSON.parse(raw) as Record<string, number>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_VIEW_BOOST_KEY, JSON.stringify(localViewBoosts));
    } catch {
      // Ignore storage quota errors
    }
  }, [localViewBoosts]);

  // Monitor Firebase Auth State & Verify Admin Privileges
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setAuthError('');
      setAdminUser(currentUser);

      if (!currentUser || !currentUser.emailVerified) {
        setIsAdmin(false);
        setIsPrimaryAdmin(false);
        setAuthReady(true);
        return;
      }

      if (currentUser.email === PRIMARY_ADMIN_EMAIL) {
        setIsAdmin(true);
        setIsPrimaryAdmin(true);
        setAuthReady(true);
        return;
      }

      try {
        const adminDoc = await getDoc(doc(db, 'admins', currentUser.uid));
        setIsAdmin(adminDoc.exists());
        setIsPrimaryAdmin(false);
      } catch {
        setIsAdmin(false);
        setIsPrimaryAdmin(false);
      } finally {
        setAuthReady(true);
      }
    });

    return () => unsubscribe();
  }, []);

  // Check CMS seed metadata state
  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const snap = await getDoc(doc(db, 'siteMeta', 'blogCms'));
        if (active && snap.exists() && snap.data()?.seeded === true) {
          setCmsSeeded(true);
        }
      } catch {
        // Fallback smoothly if rules or offline
      } finally {
        if (active) setMetaChecked(true);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  // Subscribe to Firestore blogs strictly scoped by authorization tier
  useEffect(() => {
    if (!authReady) return;

    if (isAdmin && adminUser) {
      if (isPrimaryAdmin) {
        // Primary Admin: full real-time sync for published, drafts, and scheduled articles
        const unsubBlogs = onSnapshot(
          collection(db, 'blogs'),
          (snapshot) => {
            const docs = snapshot.docs.map((d) =>
              mapFirestoreDocToArticle(d.id, d.data() as Record<string, unknown>)
            );
            setFirestoreArticles(docs);

            if (docs.length === 0 && metaChecked && !cmsSeeded && !autoSeedTriggeredRef.current) {
              autoSeedTriggeredRef.current = true;
              void seedBlogArticlesToFirestore(BLOG_ARTICLES, adminUser.uid).then(() => {
                setCmsSeeded(true);
              });
            }
          },
          (error) => {
            handleFirestoreError(error, OperationType.LIST, 'blogs');
          }
        );

        const unsubAnalytics = onSnapshot(
          collection(db, 'blogAnalytics'),
          (snapshot) => {
            const nextMap: Record<string, BlogAnalytics> = {};
            snapshot.docs.forEach((d) => {
              nextMap[d.id] = sanitizeAnalytics(d.data() as Partial<BlogAnalytics>);
            });
            setAnalyticsMap(nextMap);
          },
          (error) => {
            handleFirestoreError(error, OperationType.LIST, 'blogAnalytics');
          }
        );

        return () => {
          unsubBlogs();
          unsubAnalytics();
        };
      }

      // Secondary Admin: published blogs + own authored drafts/scheduled
      const pubQuery = query(collection(db, 'blogs'), where('status', '==', 'published'));
      const ownQuery = query(collection(db, 'blogs'), where('authorId', '==', adminUser.uid));

      let pubDocs: BlogArticle[] = [];
      let ownDocs: BlogArticle[] = [];

      const mergeAndSyncAnalytics = () => {
        const mergedMap = new Map<string, BlogArticle>();
        [...pubDocs, ...ownDocs].forEach((art) => mergedMap.set(art.id, art));
        const merged = Array.from(mergedMap.values());
        setFirestoreArticles(merged);
        if (merged.length > 0) {
          void fetchAnalyticsForAdmin(merged.map((a) => a.id)).then(setAnalyticsMap);
        }
      };

      const unsubPub = onSnapshot(
        pubQuery,
        (snapshot) => {
          pubDocs = snapshot.docs.map((d) =>
            mapFirestoreDocToArticle(d.id, d.data() as Record<string, unknown>)
          );
          mergeAndSyncAnalytics();
        },
        (error) => handleFirestoreError(error, OperationType.LIST, 'blogs')
      );

      const unsubOwn = onSnapshot(
        ownQuery,
        (snapshot) => {
          ownDocs = snapshot.docs.map((d) =>
            mapFirestoreDocToArticle(d.id, d.data() as Record<string, unknown>)
          );
          mergeAndSyncAnalytics();
        },
        (error) => handleFirestoreError(error, OperationType.LIST, 'blogs')
      );

      return () => {
        unsubPub();
        unsubOwn();
      };
    }

    // Regular Visitor / Non-Admin: strictly query published blogs only
    setAnalyticsMap({});
    const publicQuery = query(collection(db, 'blogs'), where('status', '==', 'published'));
    const unsubPublic = onSnapshot(
      publicQuery,
      (snapshot) => {
        const docs = snapshot.docs.map((d) =>
          mapFirestoreDocToArticle(d.id, d.data() as Record<string, unknown>)
        );
        setFirestoreArticles(docs);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'blogs');
      }
    );

    return () => {
      unsubPublic();
    };
  }, [authReady, isAdmin, isPrimaryAdmin, adminUser, metaChecked, cmsSeeded]);

  // Merge Firestore articles with admin analytics & local view counts
  const adminBlogArticles = useMemo<BlogArticle[]>(() => {
    if (!isAdmin) return [];
    const baseList = firestoreArticles.length > 0 ? firestoreArticles : BLOG_ARTICLES;
    return baseList.map((article) => {
      const storedAnalytics = analyticsMap[article.id] || article.analytics || DEFAULT_ANALYTICS;
      const boost = localViewBoosts[article.id] || 0;
      const daily = [...(storedAnalytics.dailyViews || [0, 0, 0, 0, 0, 0, 0])];
      daily[6] = (daily[6] || 0) + boost;
      return {
        ...article,
        analytics: {
          ...storedAnalytics,
          views: storedAnalytics.views + boost,
          portalReads: storedAnalytics.portalReads + boost,
          dailyViews: daily,
        },
      };
    });
  }, [isAdmin, firestoreArticles, analyticsMap, localViewBoosts]);

  // Public blog articles: strictly published only; static seed fallback until CMS is first seeded
  const publicBlogArticles = useMemo<BlogArticle[]>(() => {
    if (firestoreArticles.length > 0) {
      return firestoreArticles.filter((a) => a.status === 'published');
    }
    if (cmsSeeded) {
      return [];
    }
    return BLOG_ARTICLES.filter((a) => a.status === 'published');
  }, [firestoreArticles, cmsSeeded]);

  const [activeBlogId, setActiveBlogId] = useState<string | null>(null);
  const [previewArticleOverride, setPreviewArticleOverride] = useState<BlogArticle | null>(null);
  const [route, setRoute] = useState<PageRoute>(() => getRouteFromLocation());
  const [serviceNowSub, setServiceNowSub] =
    useState<ServiceNowSubSection>('servicenow-solutions');

  useEffect(() => {
    const handlePopState = () => {
      setActiveBlogId(null);
      setPreviewArticleOverride(null);
      setRoute(getRouteFromLocation());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // If an unauthorized user loses admin status while previewing an unpublished draft, clear it
  useEffect(() => {
    if (!isAdmin && previewArticleOverride && previewArticleOverride.status !== 'published') {
      setPreviewArticleOverride(null);
    }
  }, [isAdmin, previewArticleOverride]);

  const activeBlogArticle = useMemo(() => {
    if (previewArticleOverride) {
      if (previewArticleOverride.status === 'published' || isAdmin) {
        return previewArticleOverride;
      }
      return null;
    }
    if (!activeBlogId) return null;
    const pool = isAdmin ? adminBlogArticles : publicBlogArticles;
    return pool.find((b) => b.id === activeBlogId) || null;
  }, [previewArticleOverride, activeBlogId, isAdmin, adminBlogArticles, publicBlogArticles]);

  useEffect(() => {
    if (activeBlogArticle) {
      document.title = `${activeBlogArticle.title} | APN Consulting, Inc.`;
    } else if (route === 'admin-blogs') {
      document.title = 'Blog CMS Admin Console | APN Consulting, Inc.';
    } else if (route === 'pricing') {
      document.title = 'Engagement Pricing & Retainers | APN Consulting, Inc.';
    } else if (route === 'services-gcc') {
      document.title = 'Global Capability Center (GCC) | APN Consulting, Inc.';
    } else if (route === 'services-staffing') {
      document.title = 'Staffing Services | APN Consulting, Inc.';
    } else if (route === 'services-servicenow') {
      document.title = 'ServiceNow | APN Consulting, Inc.';
    } else if (route === 'about-sustainability') {
      document.title = 'Sustainability & CSR | APN Consulting, Inc.';
    } else {
      document.title = 'APN Consulting, Inc. | ServiceNow & Enterprise IT Staffing';
    }
  }, [activeBlogArticle, route]);

  const firstUpcomingId =
    WEBINARS.find((w) => w.status === 'Upcoming')?.id || WEBINARS[0]?.id || '';
  const [selectedPortalWebinarId, setSelectedPortalWebinarId] =
    useState<string>(firstUpcomingId);
  const [webinarRegistrations, setWebinarRegistrations] = useState<WebinarRegistration[]>(() => {
    try {
      const raw = localStorage.getItem(WEBINAR_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as WebinarRegistration[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(WEBINAR_STORAGE_KEY, JSON.stringify(webinarRegistrations));
    } catch {
      // Ignore storage quota errors
    }
  }, [webinarRegistrations]);

  // Interactive modal states
  const [consultOpen, setConsultOpen] = useState(false);
  const [consultTopic, setConsultTopic] = useState<string>('Free Consultation');
  const [selectedTier, setSelectedTier] = useState<PricingTier | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectCase | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<BlogArticle | null>(null);
  const [privacyOpen, setPrivacyOpen] = useState(false);

  const handleSignInWithGoogle = async () => {
    setAuthError('');
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const code =
        typeof err === 'object' && err !== null && 'code' in err
          ? String((err as { code?: unknown }).code)
          : '';
      const msg = err instanceof Error ? err.message : 'Unable to complete Google sign-in.';
      if (code === 'auth/popup-closed-by-user' || msg.includes('popup-closed-by-user')) {
        return;
      }
      if (code === 'auth/unauthorized-domain' || msg.includes('unauthorized-domain')) {
        const host = window.location.hostname || 'this domain';
        setAuthError(
          `Domain "${host}" is not authorized for Firebase Google Sign-In. Add "${host}" under Firebase Console -> Authentication -> Settings -> Authorized domains, then retry.`
        );
        return;
      }
      if (code === 'auth/popup-blocked' || msg.includes('popup-blocked')) {
        const host = window.location.hostname || 'this site';
        setAuthError(
          `Browser blocked the Google sign-in popup. Please allow popups for ${host} and try again.`
        );
        return;
      }
      setAuthError(msg);
    }
  };

  const handleSignOut = async () => {
    setAuthError('');
    await signOut(auth);
    setPreviewArticleOverride(null);
    if (route === 'admin-blogs') {
      handleNavigate('resources-blog');
    }
  };

  const handleNavigate = (
    nextRoute: PageRoute,
    sub?: ServiceNowSubSection
  ) => {
    setActiveBlogId(null);
    setPreviewArticleOverride(null);
    setRoute(nextRoute);
    if (sub) {
      setServiceNowSub(sub);
    }
    const nextPath = ROUTE_TO_PATH[nextRoute] || '/';
    if (window.location.pathname !== nextPath) {
      window.history.pushState({ route: nextRoute }, '', nextPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenWebinarPortal = (webinarId?: string) => {
    if (webinarId) {
      setSelectedPortalWebinarId(webinarId);
    }
    handleNavigate('apn-portal');
  };

  const handleRegisterWebinar = (reg: WebinarRegistration) => {
    setWebinarRegistrations((prev) => [
      reg,
      ...prev.filter((existing) => existing.webinarId !== reg.webinarId),
    ]);
  };

  const handleOpenConsultation = (topic?: string) => {
    setSelectedTier(null);
    setConsultTopic(topic || 'Free Consultation');
    setConsultOpen(true);
  };

  const handleSelectPricing = (tier: PricingTier) => {
    setSelectedTier(tier);
    setConsultTopic(`${tier.name} Plan (${tier.price}/mo)`);
    setConsultOpen(true);
  };

  // Opens published article in full in-portal reader & tracks view count locally
  const handleOpenBlogArticle = (article: BlogArticle) => {
    if (article.status !== 'published' && !isAdmin) return;
    setLocalViewBoosts((prev) => ({
      ...prev,
      [article.id]: (prev[article.id] || 0) + 1,
    }));
    setPreviewArticleOverride(null);
    setActiveBlogId(article.id);
    setRoute('resources-blog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePreviewBlogArticle = (article: BlogArticle) => {
    if (!isAdmin) return;
    setActiveBlogId(null);
    setPreviewArticleOverride(article);
    setRoute('resources-blog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveBlogArticle = async (article: BlogArticle) => {
    if (!isAdmin || !adminUser) return;
    await saveBlogArticleToFirestore(article, adminUser.uid);
    setCmsSeeded(true);
  };

  const handleDeleteBlogArticle = async (id: string) => {
    if (!isAdmin || !adminUser) return;
    await deleteBlogArticleFromFirestore(id);
    if (activeBlogId === id) {
      setActiveBlogId(null);
    }
  };

  const handleUpdateBlogStatus = async (
    id: string,
    status: BlogStatus,
    scheduledFor?: string
  ) => {
    if (!isAdmin || !adminUser) return;
    const existing = adminBlogArticles.find((a) => a.id === id);
    const nextDate =
      status === 'published'
        ? existing?.date === 'Draft' || !existing?.date
          ? new Date().toLocaleDateString('en-US', {
              month: 'long',
              day: 'numeric',
              year: 'numeric',
            })
          : existing.date
        : status === 'draft'
          ? 'Draft'
          : existing?.date || 'Scheduled';

    await updateBlogStatusInFirestore(id, status, nextDate, scheduledFor || existing?.scheduledFor);
  };

  const handleResetBlogDefaults = async () => {
    if (!isAdmin || !adminUser) return;
    await seedBlogArticlesToFirestore(BLOG_ARTICLES, adminUser.uid);
    setCmsSeeded(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar
        currentRoute={route}
        isAdmin={isAdmin}
        onNavigate={handleNavigate}
        onOpenConsultation={handleOpenConsultation}
      />

      <main className="flex-1">
        {activeBlogArticle ? (
          <BlogArticlePage
            article={activeBlogArticle}
            relatedArticles={publicBlogArticles}
            isAdmin={isAdmin}
            onSelectArticle={handleOpenBlogArticle}
            onNavigate={handleNavigate}
            onOpenConsultation={handleOpenConsultation}
          />
        ) : route === 'home' ? (
          <>
            <HeroSection
              onNavigate={handleNavigate}
              onOpenConsultation={handleOpenConsultation}
            />
            <AboutServicesMetricsSection
              onNavigate={handleNavigate}
              onOpenConsultation={handleOpenConsultation}
            />
            <ProcessProjectsPricingSection
              onOpenConsultation={handleOpenConsultation}
              onSelectProject={setSelectedProject}
            />
            <TestimonialsBlogConnectSection />
          </>
        ) : (
          <SubPages
            route={route}
            serviceNowSub={serviceNowSub}
            onSelectServiceNowSub={setServiceNowSub}
            onNavigate={handleNavigate}
            onOpenConsultation={handleOpenConsultation}
            onSelectArticle={handleOpenBlogArticle}
            onSelectPricing={handleSelectPricing}
            onOpenPrivacy={() => setPrivacyOpen(true)}
            selectedPortalWebinarId={selectedPortalWebinarId}
            onSelectPortalWebinarId={setSelectedPortalWebinarId}
            webinarRegistrations={webinarRegistrations}
            onRegisterWebinar={handleRegisterWebinar}
            onOpenWebinarPortal={handleOpenWebinarPortal}
            allBlogArticles={adminBlogArticles}
            publicBlogArticles={publicBlogArticles}
            onSaveBlogArticle={handleSaveBlogArticle}
            onDeleteBlogArticle={handleDeleteBlogArticle}
            onUpdateBlogStatus={handleUpdateBlogStatus}
            onPreviewBlogArticle={handlePreviewBlogArticle}
            onResetBlogDefaults={handleResetBlogDefaults}
            authReady={authReady}
            adminUser={adminUser}
            isAdmin={isAdmin}
            authError={authError}
            onSignInWithGoogle={handleSignInWithGoogle}
            onSignOut={handleSignOut}
          />
        )}
      </main>

      <Footer
        isAdmin={isAdmin}
        onNavigate={handleNavigate}
        onOpenPrivacy={() => setPrivacyOpen(true)}
      />

      <ConsultationModal
        isOpen={consultOpen}
        initialTopic={consultTopic}
        selectedTier={selectedTier}
        onClose={() => setConsultOpen(false)}
        onOpenPrivacy={() => {
          setConsultOpen(false);
          setPrivacyOpen(true);
        }}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onOpenConsultation={handleOpenConsultation}
      />

      <ArticleModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
        onOpenConsultation={handleOpenConsultation}
      />

      <PrivacyModal
        isOpen={privacyOpen}
        onClose={() => setPrivacyOpen(false)}
      />
      </div>
    </MotionConfig>
  );
}
