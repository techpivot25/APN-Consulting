import React from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  FileEdit,
} from 'lucide-react';
import { BlogArticle, PageRoute } from '../types/apn';
import { ENTERPRISE_EASE, FadeInSection, StaggerContainer, StaggerItem } from './MotionPrimitives';
import { SafeImage } from './SafeImage';

interface BlogArticlePageProps {
  article: BlogArticle;
  relatedArticles: BlogArticle[];
  isAdmin?: boolean;
  onSelectArticle: (article: BlogArticle) => void;
  onNavigate: (route: PageRoute) => void;
  onOpenConsultation: (topic?: string) => void;
}

export const BlogArticlePage: React.FC<BlogArticlePageProps> = ({
  article,
  relatedArticles,
  isAdmin = false,
  onSelectArticle,
  onNavigate,
  onOpenConsultation,
}) => {
  const otherArticles = relatedArticles.filter((item) => item.id !== article.id).slice(0, 3);

  return (
    <div className="bg-white">
      {article.status !== 'published' && (
        <div className="bg-amber-50 border-b border-amber-200 px-4 py-2.5">
          <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs font-medium text-amber-900">
            <span className="inline-flex items-center gap-1.5">
              <FileEdit className="w-3.5 h-3.5" />
              <span>
                CMS Preview Mode — Status: <strong className="capitalize">{article.status}</strong>
                {article.status === 'scheduled' && article.scheduledFor
                  ? ` (Scheduled for ${new Date(article.scheduledFor).toLocaleString()})`
                  : ''}
              </span>
            </span>
            {isAdmin && (
              <button
                type="button"
                onClick={() => onNavigate('admin-blogs')}
                className="font-semibold text-amber-950 underline underline-offset-2"
              >
                Return to Blog CMS Admin
              </button>
            )}
          </div>
        </div>
      )}

      {/* Article Header */}
      <header className="bg-slate-950 text-white py-14 lg:py-20 border-b border-slate-800">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: ENTERPRISE_EASE }}
          className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="flex flex-wrap items-center gap-6 mb-6">
            <button
              type="button"
              onClick={() => onNavigate('resources-blog')}
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-teal-300 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-200" />
              <span>All Blog Articles</span>
            </button>
            {isAdmin && (
              <button
                type="button"
                onClick={() => onNavigate('admin-blogs')}
                className="relative pb-0.5 text-sm font-medium text-slate-400 hover:text-white transition-colors after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-teal-400 hover:after:w-full after:transition-all after:duration-300"
              >
                Manage in CMS
              </button>
            )}
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="relative pb-0.5 text-sm font-medium text-slate-400 hover:text-white transition-colors after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-teal-400 hover:after:w-full after:transition-all after:duration-300"
            >
              Home
            </button>
          </div>

          <div className="text-xs sm:text-sm text-slate-400 mb-3">
            <span className="font-semibold text-teal-300">{article.category}</span>
            <span aria-hidden="true"> · </span>
            <span>{article.date}</span>
            <span aria-hidden="true"> · </span>
            <span>{article.readTime}</span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight leading-[1.12] mb-6">
            {article.title}
          </h1>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-slate-800">
            <div className="text-sm text-slate-300">
              By <strong className="text-white">{article.author}</strong>
              <span aria-hidden="true"> · </span>
              <span className="text-slate-400">{article.authorRole}</span>
            </div>
            {article.sourceUrl && (
              <a
                href={article.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 text-xs font-semibold text-teal-300 hover:text-white transition-colors"
              >
                <span>Original Source on apnconsultinginc.com</span>
                <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
              </a>
            )}
          </div>
        </motion.div>
      </header>

      {/* Main Article Body */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {article.image && (
          <FadeInSection className="group aspect-[16/9] w-full rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 mb-10">
            <SafeImage
              src={article.image}
              alt={article.imageAlt || article.title}
              className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              fallbackTitle={article.category}
              fallbackSubtitle={article.title}
            />
          </FadeInSection>
        )}

        {/* Intro Paragraphs */}
        <FadeInSection className="space-y-5 text-base sm:text-lg text-slate-700 leading-relaxed mb-10 pb-8 border-b border-slate-200">
          {article.introParagraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </FadeInSection>

        {/* Complete Article Sections */}
        <div className="space-y-10">
          {article.sections.map((section) => (
            <FadeInSection key={section.heading} className="space-y-4">
              <section className="space-y-4">
                <h2 className="font-display text-2xl font-bold text-slate-950 tracking-tight">
                  {section.heading}
                </h2>

                {section.paragraphs.map((paragraph, pIdx) => (
                  <p key={pIdx} className="text-base text-slate-700 leading-relaxed">
                    {paragraph}
                  </p>
                ))}

                {section.bullets && section.bullets.length > 0 && (
                  <ul className="space-y-2.5 pt-2 pl-1">
                    {section.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 text-base text-slate-700 leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0 mt-1" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            </FadeInSection>
          ))}
        </div>

        {/* Bottom Advisory Callout */}
        <FadeInSection className="mt-14 p-6 sm:p-8 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <p className="text-xs font-semibold text-teal-800 mb-1">APN Consulting Advisory</p>
            <h3 className="font-display text-xl font-bold text-slate-950 mb-1">
              Ready to put these strategies into practice?
            </h3>
            <p className="text-sm text-slate-600">
              Connect with our Monmouth Junction ServiceNow and Enterprise Staffing architects.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.18, ease: ENTERPRISE_EASE }}
              onClick={() => onOpenConsultation(`Article Inquiry: ${article.title}`)}
              className="group inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap"
            >
              <span>Free Consultation</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
            </motion.button>
          </div>
        </FadeInSection>
      </article>

      {/* Related Articles */}
      <section className="py-14 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection className="flex items-center justify-between gap-4 mb-8">
            <h2 className="font-display text-2xl font-bold text-slate-950">
              More from the APN Blog
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('resources-blog')}
              className="group relative pb-0.5 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-800 hover:text-teal-950 transition-colors after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-teal-700 hover:after:w-full after:transition-all after:duration-300"
            >
              <span>Browse All Articles</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
            </button>
          </FadeInSection>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {otherArticles.map((post) => (
              <StaggerItem key={post.id} className="flex">
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.25, ease: ENTERPRISE_EASE }}
                  className="group w-full p-6 rounded-2xl bg-white border border-slate-200 flex flex-col justify-between hover:border-teal-700/40 hover:shadow-lg hover:shadow-slate-900/5 transition-[box-shadow,border-color] duration-300"
                >
                  <div>
                    <div className="text-xs text-slate-500 mb-2">
                      <span className="font-medium text-teal-800">{post.category}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{post.date}</span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-slate-950 mb-2 leading-snug group-hover:text-teal-900 transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-4">{post.excerpt}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectArticle(post)}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-teal-800 hover:text-teal-950 pt-3 border-t border-slate-100"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
                  </button>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </div>
  );
};
