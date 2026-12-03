import React, { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  BarChart3,
  CalendarClock,
  CheckCircle2,
  Clock,
  Eye,
  FileEdit,
  FileText,
  Layers,
  LogOut,
  Plus,
  RotateCcw,
  Save,
  Search,
  Send,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { BlogArticle, BlogSection, BlogStatus, PageRoute } from '../types/apn';
import { SafeImage } from './SafeImage';

interface BlogAdminPanelProps {
  articles: BlogArticle[];
  adminEmail?: string | null;
  onSaveArticle: (article: BlogArticle) => void | Promise<void>;
  onDeleteArticle: (id: string) => void | Promise<void>;
  onUpdateStatus: (id: string, status: BlogStatus, scheduledFor?: string) => void | Promise<void>;
  onPreviewArticle: (article: BlogArticle) => void;
  onResetDefaults: () => void | Promise<void>;
  onSignOut?: () => void | Promise<void>;
  onNavigate: (route: PageRoute) => void;
}

type AdminTab = 'analytics' | 'all' | 'draft' | 'scheduled' | 'editor';

const IMAGE_PRESETS = [
  {
    label: 'ServiceNow Enterprise Architecture',
    url: '/src/assets/images/hero_servicenow_enterprise_1796224021306.jpg',
  },
  {
    label: 'Cloud & ITOM Infrastructure',
    url: '/src/assets/images/project_cloud_engineering_1796224023596.jpg',
  },
  {
    label: 'Talent & Engineering Collaboration',
    url: '/src/assets/images/hero_talent_collaboration_1796224024011.jpg',
  },
  {
    label: 'Healthcare GRC & Compliance',
    url: '/src/assets/images/blog_healthcare_grc_1796224024055.jpg',
  },
  {
    label: 'APN Princeton Corporate Office',
    url: '/src/assets/images/about_princeton_office_1796224023241.jpg',
  },
];

const CATEGORY_SUGGESTIONS = [
  'ServiceNow ITOM',
  'Platform Strategy',
  'Talent & AI',
  'Insurance CSM',
  'Healthcare GRC & HIPAA',
  'Testing CoE',
  'ServiceNow AI & NowEdge',
];

const DAY_LABELS = ['6d ago', '5d ago', '4d ago', '3d ago', '2d ago', 'Yesterday', 'Today'];

const slugify = (value: string) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'untitled-article';

const formatDuration = (seconds: number) => {
  if (!seconds || seconds <= 0) return '0m 00s';
  const mins = Math.floor(seconds / 60);
  const secs = Math.round(seconds % 60);
  return `${mins}m ${secs.toString().padStart(2, '0')}s`;
};

const formatDisplayDate = (isoOrText?: string) => {
  if (!isoOrText) return 'Unscheduled';
  const parsed = new Date(isoOrText);
  if (Number.isNaN(parsed.getTime())) return isoOrText;
  return parsed.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
};

const toDefaultScheduleInput = (daysAhead = 3) => {
  const target = new Date();
  target.setDate(target.getDate() + daysAhead);
  target.setHours(9, 0, 0, 0);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${target.getFullYear()}-${pad(target.getMonth() + 1)}-${pad(target.getDate())}T${pad(
    target.getHours()
  )}:${pad(target.getMinutes())}`;
};

const createBlankArticle = (): BlogArticle => ({
  id: `blog-${Date.now()}`,
  slug: '',
  sourceUrl: '',
  category: 'ServiceNow ITOM',
  date: new Date().toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }),
  readTime: '4 min read',
  title: '',
  excerpt: '',
  author: 'APN Consulting Editorial',
  authorRole: 'ServiceNow Advisory Practice',
  image: IMAGE_PRESETS[0].url,
  imageAlt: '',
  introParagraphs: [''],
  sections: [
    {
      heading: 'Key Architecture & Operational Takeaways',
      paragraphs: [''],
      bullets: [],
    },
  ],
  status: 'draft',
  scheduledFor: toDefaultScheduleInput(3),
  updatedAt: new Date().toISOString().slice(0, 16),
  analytics: {
    views: 0,
    portalReads: 0,
    avgReadSeconds: 0,
    shares: 0,
    dailyViews: [0, 0, 0, 0, 0, 0, 0],
  },
});

const renderStatusIndicator = (status: BlogStatus) => {
  if (status === 'published') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 whitespace-nowrap">
        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
        <span>Published</span>
      </span>
    );
  }
  if (status === 'scheduled') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 whitespace-nowrap">
        <Clock className="w-3.5 h-3.5 shrink-0" />
        <span>Scheduled</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 whitespace-nowrap">
      <FileEdit className="w-3.5 h-3.5 shrink-0" />
      <span>Draft</span>
    </span>
  );
};

export const BlogAdminPanel: React.FC<BlogAdminPanelProps> = ({
  articles,
  adminEmail,
  onSaveArticle,
  onDeleteArticle,
  onUpdateStatus,
  onPreviewArticle,
  onResetDefaults,
  onSignOut,
  onNavigate,
}) => {
  const [activeTab, setActiveTab] = useState<AdminTab>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState<'all' | BlogStatus>('all');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Editor state
  const [draftArticle, setDraftArticle] = useState<BlogArticle>(() => createBlankArticle());
  const [isNewArticle, setIsNewArticle] = useState(false);
  const [slugEditedManually, setSlugEditedManually] = useState(false);
  const [editorError, setEditorError] = useState('');

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3500);
  };

  const counts = useMemo(() => {
    const published = articles.filter((a) => a.status === 'published').length;
    const draft = articles.filter((a) => a.status === 'draft').length;
    const scheduled = articles.filter((a) => a.status === 'scheduled').length;
    return { total: articles.length, published, draft, scheduled };
  }, [articles]);

  const analyticsSummary = useMemo(() => {
    const totalViews = articles.reduce((acc, a) => acc + (a.analytics?.views || 0), 0);
    const totalPortalReads = articles.reduce((acc, a) => acc + (a.analytics?.portalReads || 0), 0);
    const totalShares = articles.reduce((acc, a) => acc + (a.analytics?.shares || 0), 0);
    const readArticles = articles.filter((a) => (a.analytics?.avgReadSeconds || 0) > 0);
    const avgReadSeconds =
      readArticles.length > 0
        ? Math.round(
            readArticles.reduce((acc, a) => acc + a.analytics.avgReadSeconds, 0) /
              readArticles.length
          )
        : 0;

    const dailyTotals = [0, 0, 0, 0, 0, 0, 0];
    articles.forEach((a) => {
      (a.analytics?.dailyViews || []).forEach((v, i) => {
        if (i < 7) dailyTotals[i] += v;
      });
    });

    const categoryMap = new Map<string, { views: number; count: number }>();
    articles.forEach((a) => {
      const prev = categoryMap.get(a.category) || { views: 0, count: 0 };
      categoryMap.set(a.category, {
        views: prev.views + (a.analytics?.views || 0),
        count: prev.count + 1,
      });
    });

    const categories = Array.from(categoryMap.entries())
      .map(([name, data]) => ({ name, ...data }))
      .sort((a, b) => b.views - a.views);

    const topArticles = [...articles].sort(
      (a, b) => (b.analytics?.views || 0) - (a.analytics?.views || 0)
    );

    return {
      totalViews,
      totalPortalReads,
      totalShares,
      avgReadSeconds,
      dailyTotals,
      categories,
      topArticles,
    };
  }, [articles]);

  const availableCategories = useMemo(
    () => ['All', ...Array.from(new Set(articles.map((a) => a.category)))],
    [articles]
  );

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return articles.filter((item) => {
      if (activeTab === 'draft' && item.status !== 'draft') return false;
      if (activeTab === 'scheduled' && item.status !== 'scheduled') return false;
      if (activeTab === 'all' && statusFilter !== 'all' && item.status !== statusFilter) {
        return false;
      }
      if (categoryFilter !== 'All' && item.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.author.toLowerCase().includes(q)
      );
    });
  }, [articles, activeTab, statusFilter, categoryFilter, searchQuery]);

  const startCreateNew = () => {
    setDraftArticle(createBlankArticle());
    setIsNewArticle(true);
    setSlugEditedManually(false);
    setEditorError('');
    setActiveTab('editor');
  };

  const startEditArticle = (article: BlogArticle) => {
    setDraftArticle({
      ...article,
      introParagraphs:
        article.introParagraphs.length > 0 ? [...article.introParagraphs] : [''],
      sections: article.sections.map((s) => ({
        heading: s.heading,
        paragraphs: [...s.paragraphs],
        bullets: s.bullets ? [...s.bullets] : [],
      })),
      scheduledFor: article.scheduledFor || toDefaultScheduleInput(3),
    });
    setIsNewArticle(false);
    setSlugEditedManually(true);
    setEditorError('');
    setActiveTab('editor');
  };

  const estimateReadTime = (art: BlogArticle) => {
    const words = [
      art.title,
      art.excerpt,
      ...art.introParagraphs,
      ...art.sections.flatMap((s) => [s.heading, ...s.paragraphs, ...(s.bullets || [])]),
    ]
      .join(' ')
      .trim()
      .split(/\s+/)
      .filter(Boolean).length;
    const mins = Math.max(1, Math.ceil(words / 200));
    return `${mins} min read`;
  };

  const handleSave = (targetStatus?: BlogStatus) => {
    setEditorError('');
    if (!draftArticle.title.trim()) {
      setEditorError('Please enter an article title before saving.');
      return;
    }
    if (!draftArticle.excerpt.trim()) {
      setEditorError('Please provide a short excerpt or summary.');
      return;
    }

    const finalStatus = targetStatus || draftArticle.status;
    if (finalStatus === 'scheduled' && !draftArticle.scheduledFor) {
      setEditorError('Please pick a date and time for scheduled publication.');
      return;
    }

    const cleanedSlug = slugify(draftArticle.slug || draftArticle.title);
    const cleanedIntro = draftArticle.introParagraphs
      .map((p) => p.trim())
      .filter(Boolean);
    const cleanedSections: BlogSection[] = draftArticle.sections
      .filter((s) => s.heading.trim() || s.paragraphs.some((p) => p.trim()))
      .map((s) => ({
        heading: s.heading.trim() || 'Overview',
        paragraphs: s.paragraphs.map((p) => p.trim()).filter(Boolean),
        bullets: (s.bullets || []).map((b) => b.trim()).filter(Boolean),
      }));

    let displayDate = draftArticle.date;
    if (finalStatus === 'published' && (displayDate === 'Draft' || !displayDate)) {
      displayDate = new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      });
    } else if (finalStatus === 'scheduled' && draftArticle.scheduledFor) {
      const sched = new Date(draftArticle.scheduledFor);
      if (!Number.isNaN(sched.getTime())) {
        displayDate = sched.toLocaleDateString('en-US', {
          month: 'long',
          day: 'numeric',
          year: 'numeric',
        });
      }
    } else if (finalStatus === 'draft') {
      displayDate = 'Draft';
    }

    const prepared: BlogArticle = {
      ...draftArticle,
      slug: cleanedSlug,
      status: finalStatus,
      date: displayDate,
      readTime: draftArticle.readTime.trim() || estimateReadTime(draftArticle),
      introParagraphs: cleanedIntro.length > 0 ? cleanedIntro : [draftArticle.excerpt.trim()],
      sections: cleanedSections,
      updatedAt: new Date().toISOString().slice(0, 16),
    };

    onSaveArticle(prepared);
    setIsNewArticle(false);
    setActiveTab(finalStatus === 'draft' ? 'draft' : finalStatus === 'scheduled' ? 'scheduled' : 'all');
    showToast(
      finalStatus === 'published'
        ? `Published "${prepared.title}" to the live blog.`
        : finalStatus === 'scheduled'
          ? `Scheduled "${prepared.title}" for ${formatDisplayDate(prepared.scheduledFor)}.`
          : `Saved "${prepared.title}" as a draft.`
    );
  };

  const updateSection = (idx: number, updater: (prev: BlogSection) => BlogSection) => {
    setDraftArticle((prev) => ({
      ...prev,
      sections: prev.sections.map((sec, i) => (i === idx ? updater(sec) : sec)),
    }));
  };

  const moveSection = (idx: number, dir: -1 | 1) => {
    setDraftArticle((prev) => {
      const target = idx + dir;
      if (target < 0 || target >= prev.sections.length) return prev;
      const copy = [...prev.sections];
      const [item] = copy.splice(idx, 1);
      copy.splice(target, 0, item);
      return { ...prev, sections: copy };
    });
  };

  return (
    <div className="bg-slate-50 min-h-[calc(100vh-4rem)]">
      {/* Top Admin Workspace Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="hover:text-slate-900 transition-colors"
              >
                APN Portal
              </button>
              <span aria-hidden="true">/</span>
              <button
                type="button"
                onClick={() => onNavigate('resources-blog')}
                className="hover:text-slate-900 transition-colors"
              >
                Blog
              </button>
              <span aria-hidden="true">/</span>
              <span className="font-semibold text-teal-800">CMS Admin Console</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
              Blog CMS &amp; Editorial Analytics
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {adminEmail && (
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-200 text-xs font-medium text-slate-700">
                <ShieldCheck className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                <span className="max-w-[200px] truncate">{adminEmail}</span>
              </div>
            )}
            <button
              type="button"
              onClick={() => onNavigate('resources-blog')}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>View Public Blog</span>
            </button>
            <button
              type="button"
              onClick={startCreateNew}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              <span>New Article</span>
            </button>
            {onSignOut && (
              <button
                type="button"
                onClick={() => void onSignOut()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Confirmation Toast Banner */}
      {toastMessage && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
          <div className="px-4 py-3 rounded-xl bg-teal-50 border border-teal-300 text-sm font-medium text-teal-900 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0" />
              <span>{toastMessage}</span>
            </div>
            <button
              type="button"
              onClick={() => setToastMessage(null)}
              className="text-xs font-semibold text-teal-800 hover:underline"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

      {/* Workspace Shell: Left Rail + Main Viewport */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Navigation Rail */}
          <aside className="lg:col-span-3 space-y-4">
            <nav
              aria-label="Blog CMS Sections"
              className="bg-white border border-slate-200 rounded-xl p-2 space-y-1"
            >
              <button
                type="button"
                onClick={() => setActiveTab('all')}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                  activeTab === 'all'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span className="inline-flex items-center gap-2.5">
                  <Layers className="w-4 h-4" />
                  <span>All Posts</span>
                </span>
                <span className="font-mono text-xs tabular-nums opacity-80">{counts.total}</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('draft')}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                  activeTab === 'draft'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span className="inline-flex items-center gap-2.5">
                  <FileEdit className="w-4 h-4" />
                  <span>Drafts</span>
                </span>
                <span className="font-mono text-xs tabular-nums opacity-80">{counts.draft}</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('scheduled')}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                  activeTab === 'scheduled'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span className="inline-flex items-center gap-2.5">
                  <CalendarClock className="w-4 h-4" />
                  <span>Scheduled</span>
                </span>
                <span className="font-mono text-xs tabular-nums opacity-80">
                  {counts.scheduled}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('analytics')}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                  activeTab === 'analytics'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span className="inline-flex items-center gap-2.5">
                  <BarChart3 className="w-4 h-4" />
                  <span>Analytics</span>
                </span>
                <span className="font-mono text-xs tabular-nums opacity-80">
                  {analyticsSummary.totalViews.toLocaleString()}
                </span>
              </button>

              {activeTab === 'editor' && (
                <div className="pt-2 mt-2 border-t border-slate-100">
                  <div className="px-3.5 py-2 rounded-lg bg-teal-50 text-teal-900 text-xs font-semibold flex items-center gap-2">
                    <FileText className="w-4 h-4 text-teal-700" />
                    <span className="truncate">
                      {isNewArticle ? 'New Article Draft' : 'Editing Article'}
                    </span>
                  </div>
                </div>
              )}
            </nav>

            {/* Pipeline Summary & Reset Utility */}
            <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
              <div className="text-xs font-semibold text-slate-900">Editorial Pipeline</div>
              <div className="space-y-2 text-xs text-slate-600">
                <div className="flex items-center justify-between">
                  <span>Published Live</span>
                  <span className="font-mono font-semibold text-slate-950 tabular-nums">
                    {counts.published}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span>In-Progress Drafts</span>
                  <span className="font-mono font-semibold text-slate-950 tabular-nums">
                    {counts.draft}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Scheduled Queue</span>
                  <span className="font-mono font-semibold text-slate-950 tabular-nums">
                    {counts.scheduled}
                  </span>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100">
                {confirmReset ? (
                  <div className="space-y-2">
                    <p className="text-xs text-slate-600">
                      Restore original 5 live posts, draft, and scheduled queue?
                    </p>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          onResetDefaults();
                          setConfirmReset(false);
                          setActiveTab('all');
                          showToast('Restored default APN Consulting blog library.');
                        }}
                        className="flex-1 py-1.5 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-md"
                      >
                        Confirm
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmReset(false)}
                        className="flex-1 py-1.5 text-xs font-semibold text-slate-700 border border-slate-200 rounded-md"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 text-xs font-semibold text-slate-600 hover:text-slate-900 border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset Seed Library</span>
                  </button>
                )}
              </div>
            </div>
          </aside>

          {/* Main Admin Viewport */}
          <div className="lg:col-span-9 space-y-6">
            {/* ---------------- ANALYTICS VIEW ---------------- */}
            {activeTab === 'analytics' && (
              <div className="space-y-6">
                {/* 4-Column KPI Strip */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-white border border-slate-200 rounded-xl p-5">
                    <div className="text-xs font-medium text-slate-500 mb-1">
                      Total Article Views
                    </div>
                    <div className="font-mono text-2xl font-bold text-slate-950 tabular-nums">
                      {analyticsSummary.totalViews.toLocaleString()}
                    </div>
                    <div className="text-xs text-teal-800 mt-1">
                      Across {counts.published} published posts
                    </div>
                  </div>

                  <div className="bg-white border border-slate-200 rounded-xl p-5">
                    <div className="text-xs font-medium text-slate-500 mb-1">
                      In-Portal Full Reads
                    </div>
                    <div className="font-mono text-2xl font-bold text-slate-950 tabular-nums">
                      {analyticsSummary.totalPortalReads.toLocaleString()}
                    </div>
                    <div className="text-xs text-slate-600 mt-1 tabular-nums">
                      {analyticsSummary.totalViews > 0
                        ? `${Math.round(
                            (analyticsSummary.totalPortalReads / analyticsSummary.totalViews) * 100
                          )}% completion rate`
                        : 'No traffic yet'}
                    </div>
                  </div>

                  <div className="bg-white border border-slate-200 rounded-xl p-5">
                    <div className="text-xs font-medium text-slate-500 mb-1">
                      Avg. Time on Article
                    </div>
                    <div className="font-mono text-2xl font-bold text-slate-950 tabular-nums">
                      {formatDuration(analyticsSummary.avgReadSeconds)}
                    </div>
                    <div className="text-xs text-slate-600 mt-1">Measured reader engagement</div>
                  </div>

                  <div className="bg-white border border-slate-200 rounded-xl p-5">
                    <div className="text-xs font-medium text-slate-500 mb-1">
                      Shares &amp; Citations
                    </div>
                    <div className="font-mono text-2xl font-bold text-slate-950 tabular-nums">
                      {analyticsSummary.totalShares.toLocaleString()}
                    </div>
                    <div className="text-xs text-slate-600 mt-1">
                      {counts.draft} drafts · {counts.scheduled} scheduled
                    </div>
                  </div>
                </div>

                {/* 7-Day Traffic & Category Split */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <h2 className="font-display text-base font-bold text-slate-950">
                          7-Day Reader Traffic
                        </h2>
                        <p className="text-xs text-slate-500 mt-0.5">
                          Updates live whenever visitors open articles in the portal
                        </p>
                      </div>
                      <span className="font-mono text-xs font-semibold text-teal-800 tabular-nums">
                        {analyticsSummary.dailyTotals.reduce((a, b) => a + b, 0).toLocaleString()}{' '}
                        views / 7d
                      </span>
                    </div>

                    {(() => {
                      const maxVal = Math.max(10, ...analyticsSummary.dailyTotals);
                      return (
                        <div className="grid grid-cols-7 gap-3 items-end h-44 pt-4 border-b border-slate-200 pb-3">
                          {analyticsSummary.dailyTotals.map((val, idx) => {
                            const pct = Math.max(6, Math.round((val / maxVal) * 100));
                            const isToday = idx === 6;
                            return (
                              <div key={DAY_LABELS[idx]} className="flex flex-col items-center h-full justify-end gap-2">
                                <span className="font-mono text-[11px] font-semibold text-slate-700 tabular-nums">
                                  {val}
                                </span>
                                <div className="w-full max-w-[36px] bg-slate-100 rounded-t-md h-28 flex items-end overflow-hidden">
                                  <div
                                    style={{ height: `${pct}%` }}
                                    className={`w-full rounded-t-md transition-all ${
                                      isToday ? 'bg-teal-700' : 'bg-slate-800'
                                    }`}
                                  />
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      );
                    })()}
                    <div className="grid grid-cols-7 gap-3 pt-2 text-center">
                      {DAY_LABELS.map((label) => (
                        <span key={label} className="text-[11px] text-slate-500">
                          {label}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Category Share */}
                  <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6">
                    <h2 className="font-display text-base font-bold text-slate-950 mb-1">
                      Performance by Practice Area
                    </h2>
                    <p className="text-xs text-slate-500 mb-5">
                      Share of total blog views per category
                    </p>
                    <div className="space-y-4">
                      {analyticsSummary.categories.map((cat) => {
                        const share =
                          analyticsSummary.totalViews > 0
                            ? Math.round((cat.views / analyticsSummary.totalViews) * 100)
                            : 0;
                        return (
                          <div key={cat.name} className="space-y-1.5">
                            <div className="flex items-center justify-between text-xs">
                              <span className="font-medium text-slate-900 truncate pr-2">
                                {cat.name}
                              </span>
                              <span className="font-mono text-slate-600 tabular-nums shrink-0">
                                {cat.views.toLocaleString()} ({share}%)
                              </span>
                            </div>
                            <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                              <div
                                style={{ width: `${Math.max(share, cat.views > 0 ? 4 : 0)}%` }}
                                className="h-full bg-teal-700 rounded-full"
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Article Engagement Breakdown Table */}
                <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                  <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
                    <h2 className="font-display text-base font-bold text-slate-950">
                      Article Engagement Breakdown
                    </h2>
                    <span className="text-xs text-slate-500">Sorted by total views</span>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                          <th className="py-3 px-6">Article</th>
                          <th className="py-3 px-4">Status</th>
                          <th className="py-3 px-4 text-right">Views</th>
                          <th className="py-3 px-4 text-right">Full Reads</th>
                          <th className="py-3 px-4 text-right">Avg. Read</th>
                          <th className="py-3 px-6 text-right">Shares</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-sm">
                        {analyticsSummary.topArticles.map((art) => (
                          <tr key={art.id} className="hover:bg-slate-50/80 transition-colors">
                            <td className="py-3.5 px-6">
                              <button
                                type="button"
                                onClick={() => startEditArticle(art)}
                                className="font-semibold text-slate-950 hover:text-teal-800 text-left line-clamp-1"
                              >
                                {art.title}
                              </button>
                              <div className="text-xs text-slate-500 mt-0.5">{art.category}</div>
                            </td>
                            <td className="py-3.5 px-4">{renderStatusIndicator(art.status)}</td>
                            <td className="py-3.5 px-4 text-right font-mono tabular-nums text-slate-900">
                              {art.analytics.views.toLocaleString()}
                            </td>
                            <td className="py-3.5 px-4 text-right font-mono tabular-nums text-slate-700">
                              {art.analytics.portalReads.toLocaleString()}
                            </td>
                            <td className="py-3.5 px-4 text-right font-mono tabular-nums text-slate-700">
                              {formatDuration(art.analytics.avgReadSeconds)}
                            </td>
                            <td className="py-3.5 px-6 text-right font-mono tabular-nums text-slate-700">
                              {art.analytics.shares.toLocaleString()}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* ---------------- CONTENT LIBRARY / DRAFTS / SCHEDULED TABLE ---------------- */}
            {(activeTab === 'all' || activeTab === 'draft' || activeTab === 'scheduled') && (
              <div className="space-y-5">
                {/* Filter Toolbar */}
                <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="relative flex-1 max-w-md">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search by title, category, or author..."
                      className="w-full pl-10 pr-4 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    {activeTab === 'all' && (
                      <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                        {(['all', 'published', 'draft', 'scheduled'] as const).map((st) => (
                          <button
                            key={st}
                            type="button"
                            onClick={() => setStatusFilter(st)}
                            className={`px-3 py-1 text-xs font-semibold rounded-md capitalize transition-colors whitespace-nowrap ${
                              statusFilter === st
                                ? 'bg-white text-slate-950 shadow-sm'
                                : 'text-slate-600 hover:text-slate-900'
                            }`}
                          >
                            {st}
                          </button>
                        ))}
                      </div>
                    )}

                    <select
                      aria-label="Filter by category"
                      value={categoryFilter}
                      onChange={(e) => setCategoryFilter(e.target.value)}
                      className="px-3 py-2 text-xs font-medium border border-slate-300 rounded-lg bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-700"
                    >
                      {availableCategories.map((c) => (
                        <option key={c} value={c}>
                          {c === 'All' ? 'All Categories' : c}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Scheduled Notice Banner on Scheduled Tab */}
                {activeTab === 'scheduled' && (
                  <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h2 className="font-display text-base font-bold text-slate-950">
                        Scheduled Publishing Queue
                      </h2>
                      <p className="text-xs text-slate-600 mt-0.5">
                        Scheduled articles remain hidden from visitors until their scheduled
                        publish date arrives, or until you click Publish Now.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        const blank = createBlankArticle();
                        blank.status = 'scheduled';
                        blank.scheduledFor = toDefaultScheduleInput(2);
                        setDraftArticle(blank);
                        setIsNewArticle(true);
                        setSlugEditedManually(false);
                        setActiveTab('editor');
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-teal-800 bg-teal-50 border border-teal-200 hover:bg-teal-100 rounded-lg whitespace-nowrap shrink-0"
                    >
                      <CalendarClock className="w-4 h-4" />
                      <span>Schedule New Post</span>
                    </button>
                  </div>
                )}

                {/* Posts Data Table */}
                <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                  {filteredArticles.length === 0 ? (
                    <div className="p-12 text-center">
                      <FileText className="w-8 h-8 text-slate-400 mx-auto mb-3" />
                      <h3 className="font-display text-lg font-bold text-slate-950 mb-1">
                        No matching articles in this view
                      </h3>
                      <p className="text-sm text-slate-600 mb-5">
                        Adjust your search or create a new article in the CMS editor.
                      </p>
                      <button
                        type="button"
                        onClick={startCreateNew}
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Create New Article</span>
                      </button>
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                            <th className="py-3 px-6">Article &amp; Category</th>
                            <th className="py-3 px-4">Status</th>
                            <th className="py-3 px-4">
                              {activeTab === 'scheduled' ? 'Publish Schedule' : 'Date / Updated'}
                            </th>
                            <th className="py-3 px-4 text-right">Views</th>
                            <th className="py-3 px-6 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 text-sm">
                          {filteredArticles.map((art) => (
                            <tr key={art.id} className="hover:bg-slate-50/70 transition-colors">
                              <td className="py-4 px-6 max-w-md">
                                <button
                                  type="button"
                                  onClick={() => startEditArticle(art)}
                                  className="font-display font-bold text-slate-950 hover:text-teal-800 text-left leading-snug"
                                >
                                  {art.title}
                                </button>
                                <div className="text-xs text-slate-500 mt-1">
                                  <span className="font-medium text-teal-800">{art.category}</span>
                                  <span aria-hidden="true"> · </span>
                                  <span>{art.author}</span>
                                  <span aria-hidden="true"> · </span>
                                  <span>{art.readTime}</span>
                                </div>
                              </td>

                              <td className="py-4 px-4 align-top">
                                {renderStatusIndicator(art.status)}
                              </td>

                              <td className="py-4 px-4 align-top text-xs text-slate-600 whitespace-nowrap tabular-nums">
                                {art.status === 'scheduled' && art.scheduledFor ? (
                                  <div>
                                    <div className="font-semibold text-amber-800">
                                      {formatDisplayDate(art.scheduledFor)}
                                    </div>
                                    <div className="text-slate-400 mt-0.5">Auto-publish queued</div>
                                  </div>
                                ) : (
                                  <div>
                                    <div className="font-medium text-slate-800">{art.date}</div>
                                    <div className="text-slate-400 mt-0.5">
                                      Edited {formatDisplayDate(art.updatedAt)}
                                    </div>
                                  </div>
                                )}
                              </td>

                              <td className="py-4 px-4 align-top text-right font-mono text-sm font-semibold text-slate-900 tabular-nums">
                                {art.analytics.views.toLocaleString()}
                              </td>

                              <td className="py-4 px-6 align-top text-right">
                                <div className="inline-flex items-center justify-end gap-2">
                                  <button
                                    type="button"
                                    onClick={() => onPreviewArticle(art)}
                                    title="Preview full article in portal"
                                    className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-slate-700 border border-slate-200 hover:bg-slate-100 rounded-md whitespace-nowrap"
                                  >
                                    <Eye className="w-3.5 h-3.5" />
                                    <span>Preview</span>
                                  </button>

                                  <button
                                    type="button"
                                    onClick={() => startEditArticle(art)}
                                    className="px-2.5 py-1.5 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-md whitespace-nowrap"
                                  >
                                    Edit
                                  </button>

                                  {art.status !== 'published' ? (
                                    <button
                                      type="button"
                                      onClick={() => {
                                        onUpdateStatus(art.id, 'published');
                                        showToast(`Published "${art.title}" live.`);
                                      }}
                                      className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-md whitespace-nowrap"
                                    >
                                      <Send className="w-3 h-3" />
                                      <span>Publish Now</span>
                                    </button>
                                  ) : (
                                    <button
                                      type="button"
                                      onClick={() => {
                                        onUpdateStatus(art.id, 'draft');
                                        showToast(`Moved "${art.title}" to drafts.`);
                                      }}
                                      className="px-2.5 py-1.5 text-xs font-semibold text-slate-600 border border-slate-200 hover:bg-slate-100 rounded-md whitespace-nowrap"
                                    >
                                      Unpublish
                                    </button>
                                  )}

                                  {confirmDeleteId === art.id ? (
                                    <div className="inline-flex items-center gap-1">
                                      <button
                                        type="button"
                                        onClick={() => {
                                          onDeleteArticle(art.id);
                                          setConfirmDeleteId(null);
                                          showToast(`Deleted "${art.title}".`);
                                        }}
                                        className="px-2 py-1.5 text-xs font-semibold text-white bg-red-600 hover:bg-red-700 rounded-md"
                                      >
                                        Confirm
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => setConfirmDeleteId(null)}
                                        className="px-2 py-1.5 text-xs font-semibold text-slate-600 border border-slate-200 rounded-md"
                                      >
                                        Cancel
                                      </button>
                                    </div>
                                  ) : (
                                    <button
                                      type="button"
                                      aria-label={`Delete ${art.title}`}
                                      onClick={() => setConfirmDeleteId(art.id)}
                                      className="p-1.5 text-slate-400 hover:text-red-700 rounded-md transition-colors"
                                    >
                                      <Trash2 className="w-4 h-4" />
                                    </button>
                                  )}
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* ---------------- RICH CMS EDITOR & SCHEDULER ---------------- */}
            {activeTab === 'editor' && (
              <div className="space-y-6">
                <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveTab('all')}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-950"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Back to Library</span>
                    </button>
                    <span className="text-slate-300">|</span>
                    {renderStatusIndicator(draftArticle.status)}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => onPreviewArticle(draftArticle)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-800 border border-slate-300 hover:bg-slate-50 rounded-lg"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Preview in Portal</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSave('draft')}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg"
                    >
                      <Save className="w-3.5 h-3.5" />
                      <span>Save Draft</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSave('scheduled')}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-amber-900 bg-amber-100 hover:bg-amber-200 rounded-lg"
                    >
                      <CalendarClock className="w-3.5 h-3.5" />
                      <span>Schedule</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSave('published')}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Publish Live</span>
                    </button>
                  </div>
                </div>

                {editorError && (
                  <div
                    role="alert"
                    className="p-4 rounded-xl bg-red-50 border border-red-200 text-sm font-medium text-red-800"
                  >
                    {editorError}
                  </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  {/* Left 8 Columns: Story Content & Sections */}
                  <div className="lg:col-span-8 space-y-6">
                    <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
                      <div>
                        <label
                          htmlFor="cms-title"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          Article Headline *
                        </label>
                        <input
                          id="cms-title"
                          type="text"
                          value={draftArticle.title}
                          onChange={(e) => {
                            const val = e.target.value;
                            setDraftArticle((prev) => ({
                              ...prev,
                              title: val,
                              slug: slugEditedManually ? prev.slug : slugify(val),
                            }));
                          }}
                          placeholder="e.g. Unifying ServiceNow CSDM 4.0 and Automated Testing CoE"
                          className="w-full px-3.5 py-2.5 text-base font-semibold border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="cms-slug"
                            className="block text-xs font-semibold text-slate-700 mb-1.5"
                          >
                            URL Slug
                          </label>
                          <input
                            id="cms-slug"
                            type="text"
                            value={draftArticle.slug}
                            onChange={(e) => {
                              setSlugEditedManually(true);
                              setDraftArticle((prev) => ({ ...prev, slug: e.target.value }));
                            }}
                            placeholder="servicenow-csdm-testing-coe"
                            className="w-full px-3 py-2 text-xs font-mono border border-slate-300 rounded-lg bg-slate-50 focus:outline-none focus:ring-2 focus:ring-teal-700"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="cms-source-url"
                            className="block text-xs font-semibold text-slate-700 mb-1.5"
                          >
                            Canonical Source URL (Optional)
                          </label>
                          <input
                            id="cms-source-url"
                            type="url"
                            value={draftArticle.sourceUrl || ''}
                            onChange={(e) =>
                              setDraftArticle((prev) => ({ ...prev, sourceUrl: e.target.value }))
                            }
                            placeholder="https://apnconsultinginc.com/..."
                            className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="cms-excerpt"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          Card Summary / Excerpt *
                        </label>
                        <textarea
                          id="cms-excerpt"
                          rows={2}
                          value={draftArticle.excerpt}
                          onChange={(e) =>
                            setDraftArticle((prev) => ({ ...prev, excerpt: e.target.value }))
                          }
                          placeholder="Concise summary displayed on the Home and Blog listing cards..."
                          className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="cms-intro"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          Introduction Paragraphs (separate paragraphs with a blank line)
                        </label>
                        <textarea
                          id="cms-intro"
                          rows={4}
                          value={draftArticle.introParagraphs.join('\n\n')}
                          onChange={(e) =>
                            setDraftArticle((prev) => ({
                              ...prev,
                              introParagraphs: e.target.value.split(/\n\s*\n/),
                            }))
                          }
                          placeholder="Opening narrative setting context for enterprise leaders..."
                          className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700 leading-relaxed"
                        />
                      </div>
                    </div>

                    {/* Structured Section Builder */}
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h2 className="font-display text-base font-bold text-slate-950">
                          Article Sections ({draftArticle.sections.length})
                        </h2>
                        <button
                          type="button"
                          onClick={() =>
                            setDraftArticle((prev) => ({
                              ...prev,
                              sections: [
                                ...prev.sections,
                                { heading: '', paragraphs: [''], bullets: [] },
                              ],
                            }))
                          }
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-teal-800 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Add Section</span>
                        </button>
                      </div>

                      {draftArticle.sections.map((section, idx) => (
                        <div
                          key={idx}
                          className="bg-white border border-slate-200 rounded-xl p-5 space-y-4"
                        >
                          <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
                            <span className="font-mono text-xs font-semibold text-teal-800 tabular-nums">
                              Section {String(idx + 1).padStart(2, '0')}
                            </span>
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                disabled={idx === 0}
                                onClick={() => moveSection(idx, -1)}
                                aria-label="Move section up"
                                className="p-1 text-slate-500 hover:text-slate-900 disabled:opacity-30"
                              >
                                <ArrowUp className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                disabled={idx === draftArticle.sections.length - 1}
                                onClick={() => moveSection(idx, 1)}
                                aria-label="Move section down"
                                className="p-1 text-slate-500 hover:text-slate-900 disabled:opacity-30"
                              >
                                <ArrowDown className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  setDraftArticle((prev) => ({
                                    ...prev,
                                    sections: prev.sections.filter((_, sIdx) => sIdx !== idx),
                                  }))
                                }
                                aria-label="Delete section"
                                className="p-1 text-slate-400 hover:text-red-700"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>

                          <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1">
                              Section Heading
                            </label>
                            <input
                              type="text"
                              value={section.heading}
                              onChange={(e) =>
                                updateSection(idx, (prev) => ({
                                  ...prev,
                                  heading: e.target.value,
                                }))
                              }
                              placeholder="e.g. 1. Aligning CSDM Ownership"
                              className="w-full px-3 py-2 text-sm font-semibold border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1">
                              Body Paragraphs (blank line between paragraphs)
                            </label>
                            <textarea
                              rows={3}
                              value={section.paragraphs.join('\n\n')}
                              onChange={(e) =>
                                updateSection(idx, (prev) => ({
                                  ...prev,
                                  paragraphs: e.target.value.split(/\n\s*\n/),
                                }))
                              }
                              placeholder="Write the detailed analysis for this section..."
                              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1">
                              Bullet Takeaways (optional, one per line)
                            </label>
                            <textarea
                              rows={2}
                              value={(section.bullets || []).join('\n')}
                              onChange={(e) =>
                                updateSection(idx, (prev) => ({
                                  ...prev,
                                  bullets: e.target.value.split('\n'),
                                }))
                              }
                              placeholder="Key takeaway 1&#10;Key takeaway 2"
                              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right 4 Columns: Workflow Status, Schedule & Media Inspector */}
                  <div className="lg:col-span-4 space-y-6">
                    {/* Publishing & Scheduling Inspector */}
                    <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
                      <h3 className="font-display text-sm font-bold text-slate-950">
                        Publishing &amp; Schedule
                      </h3>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Workflow Status
                        </label>
                        <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-lg">
                          {(['draft', 'scheduled', 'published'] as BlogStatus[]).map((st) => (
                            <button
                              key={st}
                              type="button"
                              onClick={() =>
                                setDraftArticle((prev) => ({
                                  ...prev,
                                  status: st,
                                  scheduledFor:
                                    st === 'scheduled' && !prev.scheduledFor
                                      ? toDefaultScheduleInput(3)
                                      : prev.scheduledFor,
                                }))
                              }
                              className={`py-1.5 text-xs font-semibold rounded-md capitalize transition-colors ${
                                draftArticle.status === st
                                  ? 'bg-white text-slate-950 shadow-sm'
                                  : 'text-slate-600 hover:text-slate-900'
                              }`}
                            >
                              {st}
                            </button>
                          ))}
                        </div>
                      </div>

                      {draftArticle.status === 'scheduled' && (
                        <div className="p-3.5 rounded-lg bg-amber-50/80 border border-amber-200 space-y-2.5">
                          <label
                            htmlFor="cms-schedule-dt"
                            className="block text-xs font-semibold text-amber-900"
                          >
                            Scheduled Publish Date &amp; Time
                          </label>
                          <input
                            id="cms-schedule-dt"
                            type="datetime-local"
                            value={draftArticle.scheduledFor || ''}
                            onChange={(e) =>
                              setDraftArticle((prev) => ({
                                ...prev,
                                scheduledFor: e.target.value,
                              }))
                            }
                            className="w-full px-3 py-2 text-xs font-mono border border-amber-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-amber-600"
                          />
                          <div className="flex flex-wrap gap-1.5">
                            <button
                              type="button"
                              onClick={() =>
                                setDraftArticle((prev) => ({
                                  ...prev,
                                  scheduledFor: toDefaultScheduleInput(1),
                                }))
                              }
                              className="px-2 py-1 text-[11px] font-semibold text-amber-900 bg-white border border-amber-200 hover:bg-amber-100 rounded"
                            >
                              Tomorrow 9 AM
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setDraftArticle((prev) => ({
                                  ...prev,
                                  scheduledFor: toDefaultScheduleInput(7),
                                }))
                              }
                              className="px-2 py-1 text-[11px] font-semibold text-amber-900 bg-white border border-amber-200 hover:bg-amber-100 rounded"
                            >
                              +7 Days 9 AM
                            </button>
                          </div>
                        </div>
                      )}

                      <div>
                        <label
                          htmlFor="cms-category"
                          className="block text-xs font-semibold text-slate-700 mb-1"
                        >
                          Practice Category
                        </label>
                        <input
                          id="cms-category"
                          list="cms-category-list"
                          value={draftArticle.category}
                          onChange={(e) =>
                            setDraftArticle((prev) => ({ ...prev, category: e.target.value }))
                          }
                          className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700"
                        />
                        <datalist id="cms-category-list">
                          {CATEGORY_SUGGESTIONS.map((cat) => (
                            <option key={cat} value={cat} />
                          ))}
                        </datalist>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                        <div>
                          <label
                            htmlFor="cms-author"
                            className="block text-xs font-semibold text-slate-700 mb-1"
                          >
                            Author Name
                          </label>
                          <input
                            id="cms-author"
                            type="text"
                            value={draftArticle.author}
                            onChange={(e) =>
                              setDraftArticle((prev) => ({ ...prev, author: e.target.value }))
                            }
                            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="cms-author-role"
                            className="block text-xs font-semibold text-slate-700 mb-1"
                          >
                            Author Role / Practice
                          </label>
                          <input
                            id="cms-author-role"
                            type="text"
                            value={draftArticle.authorRole}
                            onChange={(e) =>
                              setDraftArticle((prev) => ({ ...prev, authorRole: e.target.value }))
                            }
                            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700"
                          />
                        </div>
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <label
                            htmlFor="cms-readtime"
                            className="block text-xs font-semibold text-slate-700"
                          >
                            Estimated Read Time
                          </label>
                          <button
                            type="button"
                            onClick={() =>
                              setDraftArticle((prev) => ({
                                ...prev,
                                readTime: estimateReadTime(prev),
                              }))
                            }
                            className="text-[11px] font-semibold text-teal-800 hover:underline"
                          >
                            Auto-Calculate
                          </button>
                        </div>
                        <input
                          id="cms-readtime"
                          type="text"
                          value={draftArticle.readTime}
                          onChange={(e) =>
                            setDraftArticle((prev) => ({ ...prev, readTime: e.target.value }))
                          }
                          className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700"
                        />
                      </div>
                    </div>

                    {/* Featured Banner Image Inspector */}
                    <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
                      <h3 className="font-display text-sm font-bold text-slate-950">
                        Featured Cover Image
                      </h3>
                      <div className="aspect-[16/9] w-full rounded-lg overflow-hidden border border-slate-200 bg-slate-900">
                        <SafeImage
                          src={draftArticle.image}
                          alt={draftArticle.imageAlt || draftArticle.title || 'Article preview'}
                          className="w-full h-full object-cover"
                          fallbackTitle={draftArticle.category || 'APN Blog'}
                          fallbackSubtitle={draftArticle.title || 'Cover Banner Preview'}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Select Preset Asset
                        </label>
                        <select
                          value={
                            IMAGE_PRESETS.some((p) => p.url === draftArticle.image)
                              ? draftArticle.image
                              : ''
                          }
                          onChange={(e) => {
                            if (e.target.value) {
                              setDraftArticle((prev) => ({ ...prev, image: e.target.value }));
                            }
                          }}
                          className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-teal-700"
                        >
                          <option value="">Custom Image URL</option>
                          {IMAGE_PRESETS.map((preset) => (
                            <option key={preset.url} value={preset.url}>
                              {preset.label}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label
                          htmlFor="cms-img-url"
                          className="block text-xs font-semibold text-slate-700 mb-1"
                        >
                          Image URL
                        </label>
                        <input
                          id="cms-img-url"
                          type="text"
                          value={draftArticle.image || ''}
                          onChange={(e) =>
                            setDraftArticle((prev) => ({ ...prev, image: e.target.value }))
                          }
                          placeholder="/src/assets/images/..."
                          className="w-full px-3 py-2 text-xs font-mono border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
