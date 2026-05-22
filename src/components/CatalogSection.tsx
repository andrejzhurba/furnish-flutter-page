import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useI18n } from "@/lib/i18n";
import { allProducts, formatPrice } from "@/data/products";

const CatalogSection = () => {
  const { lang, t } = useI18n();
  const featured = allProducts.slice(0, 6);

  return (
    <section id="catalog" className="py-24 lg:py-32 bg-dark-surface">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16">
          <div>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-cream mb-4">{t("catalog.title")}</h2>
            <p className="text-muted-foreground max-w-xl">{t("catalog.text")}</p>
          </div>
          <Link
            to="/catalog"
            className="mt-6 md:mt-0 inline-flex items-center gap-2 text-sm tracking-wider uppercase text-gold hover:text-gold-light transition-colors group"
          >
            {t("catalog.link")}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {featured.map((product) => (
            <Link key={product.id} to={`/catalog/${product.id}`} className="group block">
              <div className="overflow-hidden mb-4 bg-secondary">
                <img src={product.image} alt={lang === "uk" ? product.nameUk : product.nameRu} className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" width={800} height={800} decoding="async" />
              </div>
              <div className="flex items-start justify-between">
                <h3 className="text-foreground font-body text-sm tracking-wider uppercase group-hover:text-gold transition-colors">
                  {lang === "uk" ? product.nameUk : product.nameRu}
                </h3>
                <span className="text-gold text-sm font-body whitespace-nowrap">
                  {t("catalog.from")} {formatPrice(product.price)} {t("catalog.currency")}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CatalogSection;
