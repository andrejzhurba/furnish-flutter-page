import { useParams, Link } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { allNews } from "@/data/news";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import NotFound from "./NotFound";

const NewsDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const { lang, t } = useI18n();

  const article = allNews.find((n) => n.id === Number(id));

  if (!article) {
    return <NotFound />;
  }

  const title = lang === "uk" ? article.titleUk : article.titleRu;
  const category = lang === "uk" ? article.categoryUk : article.categoryRu;
  const content = lang === "uk" ? article.contentUk : article.contentRu;

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-32 pb-16">
        <div className="container mx-auto px-6 lg:px-12 max-w-4xl">
          <Link
            to="/#news"
            className="inline-flex items-center text-muted-foreground hover:text-gold transition-colors mb-8 group"
          >
            <ChevronLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
            {t("nav.news")}
          </Link>

          <article>
            <div className="mb-8">
              <span className="text-gold text-sm tracking-[0.2em] uppercase mb-4 block">
                {category}
              </span>
              <h1 className="font-heading text-4xl md:text-5xl text-cream mb-6 leading-tight">
                {title}
              </h1>
              <time className="text-muted-foreground text-sm">
                {new Date(article.date).toLocaleDateString(lang === "uk" ? "uk-UA" : "ru-RU", {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </time>
            </div>

            <div className="mb-12 overflow-hidden rounded-sm">
              <img
                src={article.image}
                alt={title}
                className="w-full h-auto object-cover max-h-[500px]"
                loading="eager"
                fetchPriority="high"
                decoding="async"
              />
            </div>

            <div className="prose prose-invert prose-gold max-w-none">
              {content.split('\n\n').map((paragraph, index) => (
                <p key={index} className="text-muted-foreground text-lg leading-relaxed mb-6">
                  {paragraph}
                </p>
              ))}
            </div>
          </article>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default NewsDetailPage;
