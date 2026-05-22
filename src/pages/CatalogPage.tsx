import { useState, useMemo } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useI18n } from "@/lib/i18n";
import { allProducts, categoryKeys, categoryTranslationKey, formatPrice, type Category } from "@/data/products";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const ITEMS_PER_PAGE = 9;

const CatalogPage = () => {
  const { lang, t } = useI18n();
  const [activeCategory, setActiveCategory] = useState<Category>("all");
  const [currentPage, setCurrentPage] = useState(1);

  const filtered = useMemo(() => {
    if (activeCategory === "all") return allProducts;
    return allProducts.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  const handleCategoryChange = (cat: Category) => {
    setActiveCategory(cat);
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen">
      <Header />

      <section className="pt-32 pb-12">
        <div className="container mx-auto px-6 lg:px-12">
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-cream mb-4">
            {t("catalog.page.title")}
          </h1>
          <p className="text-muted-foreground text-lg">{t("catalog.page.subtitle")}</p>
        </div>
      </section>

      {/* Filters */}
      <section className="pb-8">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex flex-wrap gap-3">
            {categoryKeys.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                className={`px-6 py-2.5 text-sm tracking-wider uppercase border transition-all duration-300 ${
                  activeCategory === cat
                    ? "border-gold bg-gold text-primary-foreground"
                    : "border-border text-muted-foreground hover:border-gold hover:text-gold"
                }`}
              >
                {t(categoryTranslationKey[cat])}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="pb-16">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-12">
            {paginated.map((product) => (
              <Link key={product.id} to={`/catalog/${product.id}`} className="group block">
                <div className="overflow-hidden mb-4 bg-secondary">
                  <img
                    src={product.image}
                    alt={lang === "uk" ? product.nameUk : product.nameRu}
                    className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                    width={800}
                    height={800}
                    decoding="async"
                  />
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

          {/* Pagination */}
          <div className="flex items-center justify-between">
            <p className="text-muted-foreground text-sm">
              {t("catalog.showing")} {(currentPage - 1) * ITEMS_PER_PAGE + 1}–{Math.min(currentPage * ITEMS_PER_PAGE, filtered.length)} {t("catalog.of")} {filtered.length} {t("catalog.products")}
            </p>

            {totalPages > 1 && (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="w-10 h-10 flex items-center justify-center border border-border text-muted-foreground hover:border-gold hover:text-gold transition-colors disabled:opacity-30 disabled:pointer-events-none"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`w-10 h-10 flex items-center justify-center text-sm border transition-colors ${
                      currentPage === page
                        ? "border-gold bg-gold text-primary-foreground"
                        : "border-border text-muted-foreground hover:border-gold hover:text-gold"
                    }`}
                  >
                    {page}
                  </button>
                ))}

                <button
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="w-10 h-10 flex items-center justify-center border border-border text-muted-foreground hover:border-gold hover:text-gold transition-colors disabled:opacity-30 disabled:pointer-events-none"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CatalogPage;
