import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import SEO from "../components/SEO";
import { NotchedPanel, BlueNotchCard } from "../components/PageShell";
import { getArticleBySlug, getRelatedArticles } from "../data/insightsData";

function InsightDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const article = getArticleBySlug(slug);

  if (!article) {
    return (
      <div className="bg-white text-slate-900 pt-28 pb-20 px-4">
        <SEO
          title="Article Not Found | OneTouch Solutions"
          description="The requested engineering insight article could not be found."
          path={`/insights/${slug || ""}`}
        />
        <div className="max-w-3xl mx-auto">
          <NotchedPanel tabLabel="Not Found">
            <div className="text-center py-6">
              <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-5">
                <i className="fas fa-file-circle-question text-xl" />
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
                Insight Article Not Found
              </h1>
              <p className="text-sm sm:text-base text-slate-600 mb-7 max-w-md mx-auto">
                The article you are looking for may have been moved or renamed. Browse our latest engineering insights below.
              </p>
              <button
                type="button"
                onClick={() => navigate("/insights")}
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full text-xs sm:text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 shadow-md shadow-blue-600/20 transition-all active:scale-95"
              >
                <i className="fas fa-arrow-left text-[11px]" />
                <span>Back to Insights</span>
              </button>
            </div>
          </NotchedPanel>
        </div>
      </div>
    );
  }

  const relatedArticles = getRelatedArticles(article.slug, article.category, 3);

  return (
    <div className="bg-white text-slate-900">
      <SEO
        title={`${article.title} | OneTouch Insights`}
        description={article.excerpt}
        path={`/insights/${article.slug}`}
      />

      {/* ───────────── Framed Dark Article Hero ───────────── */}
      <div className="w-full relative bg-white pl-2.5 sm:pl-6 md:pl-8 lg:pl-10 pt-2.5 sm:pt-4 md:pt-4 pb-2.5 sm:pb-4 md:pb-6">
        <section className="relative pt-24 pb-14 sm:pt-28 sm:pb-16 md:pt-32 md:pb-20 bg-slate-950 text-white overflow-hidden rounded-tl-[26px] sm:rounded-tl-[40px] md:rounded-tl-[48px] rounded-bl-[26px] sm:rounded-bl-[40px] md:rounded-bl-[48px]">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-55 pointer-events-none"
            style={{ backgroundImage: "url('/images/hero-wave-bg.png')" }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/70 via-slate-950/45 to-slate-950 pointer-events-none" />
          <div className="glow-orb w-[520px] h-[520px] bg-blue-600/15 top-0 left-1/4 -translate-x-1/2" />
          <div className="glow-orb w-[420px] h-[420px] bg-indigo-600/15 bottom-0 right-10" />

          <div className="container px-4 sm:px-6 md:px-10 lg:px-12 mx-auto relative z-10 max-w-5xl">
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="inline-flex flex-wrap items-center gap-2 text-xs font-medium text-slate-300/85 mb-5 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/15 backdrop-blur-md"
            >
              <button
                type="button"
                onClick={() => navigate("/")}
                className="hover:text-white transition-colors"
              >
                Home
              </button>
              <span className="text-slate-500">/</span>
              <button
                type="button"
                onClick={() => navigate("/insights")}
                className="hover:text-white transition-colors"
              >
                Insights
              </button>
              <span className="text-slate-500">/</span>
              <span className="text-sky-300 font-semibold">{article.category}</span>
            </nav>

            <h1 className="text-2xl sm:text-4xl md:text-[42px] font-semibold tracking-[-0.025em] leading-[1.18] mb-5 text-white">
              {article.title}
            </h1>

            <p className="text-base sm:text-lg text-slate-200/90 leading-relaxed max-w-3xl mb-7">
              {article.excerpt}
            </p>

            {/* Article Meta Strip */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-xs sm:text-sm text-slate-300 pt-5 border-t border-white/10">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-blue-600/30 border border-blue-400/40 flex items-center justify-center text-sky-300">
                  <i className="fas fa-user-astronaut text-xs" />
                </div>
                <div>
                  <div className="font-semibold text-white">{article.author.name}</div>
                  <div className="text-[11px] text-slate-400">{article.author.role}</div>
                </div>
              </div>

              <span className="hidden sm:inline text-slate-600">|</span>

              <div className="inline-flex items-center gap-1.5">
                <i className="far fa-calendar-alt text-sky-400" />
                <time dateTime={article.isoDate}>{article.publishedAt}</time>
              </div>

              <div className="inline-flex items-center gap-1.5">
                <i className="far fa-clock text-sky-400" />
                <span>{article.readTime}</span>
              </div>
            </div>
          </div>

          {/* Bottom-Right White Notch */}
          <div className="absolute -bottom-[1px] -right-[1px] z-20 pointer-events-auto">
            <button
              type="button"
              onClick={() => navigate("/insights")}
              className="relative bg-white transition-colors duration-200 w-40 sm:w-48 h-10 sm:h-11 md:h-12 rounded-tl-[20px] md:rounded-tl-[24px] flex items-center justify-center cursor-pointer group select-none focus:outline-none"
            >
              <svg
                className="absolute bottom-0 -left-[20px] w-[21px] h-[21px] pointer-events-none block"
                viewBox="0 0 21 21"
                fill="none"
                aria-hidden="true"
              >
                <path d="M 21,0 L 20,0 A 20,20 0 0 1 0,20 L 0,21 L 21,21 Z" fill="#ffffff" />
              </svg>
              <svg
                className="absolute -top-[20px] right-0 w-[21px] h-[21px] pointer-events-none block"
                viewBox="0 0 21 21"
                fill="none"
                aria-hidden="true"
              >
                <path d="M 21,0 L 20,0 A 20,20 0 0 1 0,20 L 0,21 L 21,21 Z" fill="#ffffff" />
              </svg>
              <div className="flex items-center gap-2 text-blue-600 font-semibold text-xs sm:text-sm tracking-wide group-hover:text-blue-700 transition-colors">
                <i className="fas fa-arrow-left text-[10px] sm:text-xs transition-transform duration-200 group-hover:-translate-x-0.5" />
                <span>All Insights</span>
              </div>
            </button>
          </div>
        </section>
      </div>

      {/* ───────────── Article Body ───────────── */}
      <main className="py-10 md:py-14 space-y-14">
        <article className="container px-4 mx-auto sm:px-6 lg:px-8 max-w-4xl space-y-10">
          {/* Cover Image */}
          <div className="rounded-[24px] sm:rounded-[28px] overflow-hidden shadow-xl border border-slate-200/80 bg-slate-900">
            <img
              src={article.image}
              alt={article.title}
              className="w-full h-52 sm:h-80 md:h-[420px] object-cover"
            />
          </div>

          {/* Key Takeaways */}
          <BlueNotchCard notchLabel="Key Takeaways">
            <ul className="space-y-3">
              {article.keyTakeaways.map((point, index) => (
                <li key={index} className="flex items-start gap-3 text-sm sm:text-base text-slate-700">
                  <span className="mt-1 w-5 h-5 rounded-full bg-blue-600 text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                    <i className="fas fa-check" />
                  </span>
                  <span className="leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>
          </BlueNotchCard>

          {/* Sections */}
          <div className="space-y-9">
            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-slate-900">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-base sm:text-[17px] text-slate-700 leading-[1.8]"
                  >
                    {paragraph}
                  </p>
                ))}
                {section.quote && (
                  <blockquote className="my-6 pl-5 sm:pl-6 py-3 border-l-4 border-blue-600 bg-[#f2f6ff] rounded-r-2xl pr-5 text-slate-800 italic text-base sm:text-lg leading-relaxed">
                    “{section.quote}”
                  </blockquote>
                )}
              </section>
            ))}
          </div>

          {/* Tags & Back Action */}
          <div className="pt-8 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-100"
                >
                  #{tag}
                </span>
              ))}
            </div>

            <button
              type="button"
              onClick={() => navigate("/insights")}
              className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-slate-900 bg-white border border-blue-600/40 hover:bg-blue-50 hover:border-blue-600 transition-all active:scale-95 shrink-0"
            >
              <i className="fas fa-arrow-left text-[11px]" />
              <span>Back to All Insights</span>
            </button>
          </div>
        </article>

        {/* ───────────── Related Articles ───────────── */}
        <section className="px-3 sm:px-4 pb-2">
          <div className="max-w-7xl mx-auto">
            <NotchedPanel tabLabel="Keep Reading">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                    Related <span className="text-blue-600">Insights</span>
                  </h2>
                  <p className="mt-1.5 text-sm sm:text-base text-slate-600">
                    More engineering guides and perspectives from OneTouch Solutions.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate("/insights")}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors"
                >
                  <span>View all articles</span>
                  <i className="fas fa-arrow-right text-[11px]" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedArticles.map((related) => (
                  <article
                    key={related.slug}
                    onClick={() => navigate(`/insights/${related.slug}`)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        navigate(`/insights/${related.slug}`);
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    aria-label={`Read article: ${related.title}`}
                    className="gradient-border-card rounded-[28px] overflow-hidden bg-white flex flex-col group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  >
                    <div className="relative h-44 overflow-hidden bg-slate-900">
                      <img
                        src={related.image}
                        alt={related.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-[11px] font-semibold bg-white/95 text-slate-900">
                        {related.category}
                      </span>
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                      <div className="text-xs text-slate-500 mb-2">
                        <time dateTime={related.isoDate}>{related.publishedAt}</time> • {related.readTime}
                      </div>
                      <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-3 leading-snug group-hover:text-blue-600 transition-colors flex-1">
                        {related.title}
                      </h3>
                      <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-blue-600 group-hover:gap-2.5 transition-all">
                        <span>Read More</span>
                        <i className="fas fa-arrow-right text-[11px]" />
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            </NotchedPanel>
          </div>
        </section>
      </main>
    </div>
  );
}

export default InsightDetail;
