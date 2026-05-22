import { ArrowRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { allNews } from "@/data/news";
import { Link } from "react-router-dom";

const NewsSection = () => {
  const { t, lang } = useI18n();

  return (
    <section id="news" className="py-24 lg:py-32">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16">
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-cream">{t("news.title")}</h2>
          <button className="mt-6 md:mt-0 inline-flex items-center gap-2 text-sm tracking-wider uppercase text-gold hover:text-gold-light transition-colors group">
            {t("news.link")}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {allNews.slice(0, 3).map((item) => {
            const title = lang === "uk" ? item.titleUk : item.titleRu;
            const category = lang === "uk" ? item.categoryUk : item.categoryRu;
            
            return (
              <Link key={item.id} to={`/news/${item.id}`} className="group block">
                <div className="overflow-hidden mb-4">
                  <img src={item.image} alt={title} className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" width={600} height={400} decoding="async" />
                </div>
                <span className="text-xs tracking-wider uppercase text-gold mb-2 block">{category}</span>
                <h3 className="text-foreground font-heading text-lg group-hover:text-gold transition-colors leading-snug">{title}</h3>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default NewsSection;
