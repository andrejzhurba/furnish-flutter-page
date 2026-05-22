import { useParams, Link } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { allProducts, formatPrice } from "@/data/products";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import NotFound from "./NotFound";

const ProductDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const { lang, t } = useI18n();

  const product = allProducts.find((p) => p.id === Number(id));

  if (!product) {
    return <NotFound />;
  }

  const name = lang === "uk" ? product.nameUk : product.nameRu;
  const description = lang === "uk" ? product.descriptionUk : product.descriptionRu;

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-32 pb-16">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Image Section */}
            <div className="bg-secondary overflow-hidden">
              <img
                src={product.image}
                alt={name}
                className="w-full aspect-square object-cover"
                loading="eager"
                fetchPriority="high"
                decoding="async"
              />
            </div>

            {/* Info Section */}
            <div className="flex flex-col">
              <div className="mb-8">
                <span className="text-gold text-sm tracking-[0.2em] uppercase mb-4 block">
                  {t(`catalog.${product.category}`)}
                </span>
                <h1 className="font-heading text-4xl md:text-5xl text-cream mb-4">
                  {name}
                </h1>
                <p className="text-2xl text-gold font-body">
                  {t("catalog.from")} {formatPrice(product.price)} {t("catalog.currency")}
                </p>
              </div>

              <div className="space-y-6 mb-12">
                <p className="text-muted-foreground leading-relaxed text-lg">
                  {description}
                </p>
              </div>

              <button className="w-full md:w-auto px-12 py-4 bg-gold text-primary-foreground text-sm tracking-widest uppercase hover:bg-gold/90 transition-colors">
                {t("nav.callback")}
              </button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ProductDetailPage;
