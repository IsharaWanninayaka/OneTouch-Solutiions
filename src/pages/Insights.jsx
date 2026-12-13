import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { PageHero, NotchedPanel, BlueNotchCard } from "../components/PageShell";
import { INSIGHT_CATEGORIES, INSIGHTS_ARTICLES } from "../data/insightsData";

const CATEGORY_ICONS = {
  All: "fa-layer-group",
  "AI & ML": "fa-brain",
  "Software Engineering": "fa-code",
  IoT: "fa-microchip",
  "Emerging Technologies": "fa-atom",
  "Digital Transformation": "fa-rocket",
};

function Insights() {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const featuredArticles = useMemo(
    () => INSIGHTS_ARTICLES.filter((article) => article.featured),
    []
  );

  const filteredArticles = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return INSIGHTS_ARTICLES.filter((article) => {
      const matchesCategory =
        selectedCategory === "All" || article.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!query) return true;
      return (
        article.title.toLowerCase().includes(query) ||
        article.excerpt.toLowerCase().includes(query) ||
        article.category.toLowerCase().includes(query) ||
        article.tags.some((tag) => tag.toLowerCase().includes(query))
      );
    });
  }, [selectedCategory, searchQuery]);

  const openArticle = (slug) => {
    navigate(`/insights/${slug}`);
  };

  return (
    <div className="bg-white text-slate-900">
      {/* ───────────── Professional Hero Section ───────────── */}
      <PageHero
        breadcrumb="Insights"
        title="Engineering "
        highlight="Insights"
        subtitle="Deep dives, architectural patterns, and field notes from our teams building AI, custom software, and connected IoT systems."
        scrollTarget="#page-content"
        scrollLabel="Explore Insights"
        rightSlot={
          <div className="glass-card-dark rounded-[24px] p-5 sm:p-6 max-w-xs w-full text-left border border-white/15">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-blue-500/20 border border-blue-400/30 flex items-center justify-center text-sky-300">
                <i className="fas fa-newspaper text-sm" />
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-sky-300">
                  Knowledge Hub
                </div>
                <div className="text-sm font-semibold text-white">
                  {INSIGHTS_ARTICLES.length} Technical Articles
                </div>
              </div>
            </div>
            <p className="text-xs text-slate-300/90 leading-relaxed">
              Practical perspectives across AI &amp; ML, Software Engineering, IoT, Emerging Tech, and Digital Transformation.
            </p>
          </div>
        }
      />

      <main className="py-10 md:py-14 space-y-14">
        {/* ───────────── Featured Articles ───────────── */}
        <section className="px-3 sm:px-4">
          <div className="max-w-7xl mx-auto">
            <NotchedPanel tabLabel="Featured Insights">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
                <div>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-slate-900">
                    Featured <span className="text-blue-600">Articles</span>
                  </h2>
                  <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
                    Highlighted engineering guides and architecture breakdowns from recent production systems.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
                {featuredArticles.map((article) => (
                  <article
                    key={article.slug}
                    onClick={() => openArticle(article.slug)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        openArticle(article.slug);
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    aria-label={`Read article: ${article.title}`}
                    className="gradient-border-card rounded-[28px] overflow-hidden bg-white flex flex-col group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  >
                    <div className="relative h-56 sm:h-64 overflow-hidden bg-slate-900">
                      <img
                        src={article.image}
                        alt={article.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/15 to-transparent" />
                      <div className="absolute top-4 left-4 flex items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-600 text-white shadow-md">
                          <i className="fas fa-star text-[10px]" />
                          Featured
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/95 text-slate-900 backdrop-blur-sm">
                          {article.category}
                        </span>
                      </div>
                    </div>

                    <div className="p-6 sm:p-8 flex flex-col flex-1">
                      <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 mb-3">
                        <span className="inline-flex items-center gap-1.5">
                          <i className="far fa-calendar-alt text-blue-600" />
                          <time dateTime={article.isoDate}>{article.publishedAt}</time>
                        </span>
                        <span aria-hidden="true">•</span>
                        <span className="inline-flex items-center gap-1.5">
                          <i className="far fa-clock text-blue-600" />
                          {article.readTime}
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3 leading-snug group-hover:text-blue-600 transition-colors">
                        {article.title}
                      </h3>

                      <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6 flex-1">
                        {article.excerpt}
                      </p>

                      <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                        <div className="flex flex-wrap gap-1.5">
                          {article.tags.slice(0, 3).map((tag) => (
                            <span
                              key={tag}
                              className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-blue-50 text-blue-700"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-blue-600 shrink-0 group-hover:gap-3 transition-all">
                          <span>Read More</span>
                          <i className="fas fa-arrow-right text-[11px]" />
                        </span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </NotchedPanel>
          </div>
        </section>

        {/* ───────────── Categories & Latest Insights ───────────── */}
        <section id="page-content" className="px-3 sm:px-4">
          <div className="max-w-7xl mx-auto">
            <NotchedPanel tabLabel="Latest Insights">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
                <div>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-slate-900">
                    Explore by <span className="text-blue-600">Technology</span>
                  </h2>
                  <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
                    Filter articles by domain or search for specific architectures, tools, and engineering practices.
                  </p>
                </div>

                {/* Search Input */}
                <div className="relative w-full lg:w-80 shrink-0">
                  <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-xs" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search articles, topics, tags..."
                    aria-label="Search insights"
                    className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 transition-all"
                  />
                </div>
              </div>

              {/* Technology Category Pills */}
              <div
                role="tablist"
                aria-label="Technology categories"
                className="flex items-center gap-2 sm:gap-2.5 mb-8 sm:mb-10 overflow-x-auto sm:overflow-visible sm:flex-wrap pb-2 sm:pb-0 -mx-1 px-1 no-scrollbar"
              >
                {INSIGHT_CATEGORIES.map((category) => {
                  const isActive = selectedCategory === category;
                  const iconClass = CATEGORY_ICONS[category] || "fa-tag";
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedCategory(category)}
                      className={`shrink-0 inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 active:scale-95 ${
                        isActive
                          ? "bg-blue-600 text-white shadow-md shadow-blue-600/25"
                          : "bg-white text-slate-700 border border-slate-200 hover:border-blue-600/40 hover:text-blue-600"
                      }`}
                    >
                      <i className={`fas ${iconClass} text-[11px]`} />
                      <span>{category}</span>
                    </button>
                  );
                })}
              </div>

              {/* Articles Grid */}
              {filteredArticles.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredArticles.map((article) => (
                    <article
                      key={article.slug}
                      onClick={() => openArticle(article.slug)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          openArticle(article.slug);
                        }
                      }}
                      tabIndex={0}
                      role="button"
                      aria-label={`Read article: ${article.title}`}
                      className="gradient-border-card rounded-[28px] overflow-hidden bg-white flex flex-col group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                    >
                      <div className="relative h-48 overflow-hidden bg-slate-900">
                        <img
                          src={article.image}
                          alt={article.title}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent" />
                        <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-white/95 text-slate-900 shadow-sm">
                          <i
                            className={`fas ${
                              CATEGORY_ICONS[article.category] || "fa-tag"
                            } text-blue-600 text-[10px]`}
                          />
                          {article.category}
                        </span>
                      </div>

                      <div className="p-6 flex flex-col flex-1">
                        <div className="flex items-center gap-2.5 text-xs text-slate-500 mb-3">
                          <span className="inline-flex items-center gap-1.5">
                            <i className="far fa-calendar-alt text-blue-600" />
                            <time dateTime={article.isoDate}>{article.publishedAt}</time>
                          </span>
                          <span aria-hidden="true">•</span>
                          <span>{article.readTime}</span>
                        </div>

                        <h3 className="text-lg font-bold text-slate-900 mb-2.5 leading-snug group-hover:text-blue-600 transition-colors">
                          {article.title}
                        </h3>

                        <p className="text-sm text-slate-600 leading-relaxed mb-5 flex-1">
                          {article.excerpt}
                        </p>

                        <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                          <span className="text-xs font-medium text-slate-500">
                            {article.author.name}
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-blue-600 group-hover:gap-2.5 transition-all">
                            <span>Read More</span>
                            <i className="fas fa-arrow-right text-[11px]" />
                          </span>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="rounded-[24px] bg-white border border-slate-200 p-10 text-center">
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-4">
                    <i className="fas fa-search" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-1">
                    No matching articles found
                  </h3>
                  <p className="text-sm text-slate-600 mb-5">
                    Try another keyword or clear your active technology category filter.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory("All");
                      setSearchQuery("");
                    }}
                    className="px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-all active:scale-95"
                  >
                    Reset Filters
                  </button>
                </div>
              )}
            </NotchedPanel>
          </div>
        </section>

        {/* ───────────── CTA Section ───────────── */}
        <section className="container px-4 mx-auto sm:px-6 lg:px-8 max-w-7xl pb-2">
          <BlueNotchCard notchLabel="Work With Us">
            <div className="pt-2 sm:pt-3 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="max-w-xl">
                <h2 className="mb-2 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                  Have a technical challenge in mind?
                </h2>
                <p className="text-sm sm:text-base text-slate-600">
                  Talk with our engineering team to turn these architectures into production-ready software or IoT products.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => navigate("/start-project")}
                  className="px-7 py-3 rounded-full text-xs sm:text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 shadow-md shadow-blue-600/20 transition-all active:scale-95"
                >
                  Start a Project
                </button>
                <button
                  type="button"
                  onClick={() => navigate("/get-quote")}
                  className="px-7 py-3 rounded-full text-xs sm:text-sm font-semibold text-slate-900 bg-white border border-blue-600/40 hover:bg-blue-50 hover:border-blue-600 transition-all active:scale-95"
                >
                  Get a Quote
                </button>
              </div>
            </div>
          </BlueNotchCard>
        </section>
      </main>
    </div>
  );
}

export default Insights;
