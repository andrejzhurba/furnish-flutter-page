import detailsCraft from "@/assets/details-craft.jpg";
import ecoMaterials from "@/assets/eco-materials.jpg";
import { useI18n } from "@/lib/i18n";

const FeaturesSection = () => {
  const { t } = useI18n();

  return (
    <section id="features" className="py-24 lg:py-32">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-24 lg:mb-32">
          <div className="overflow-hidden">
            <img src={detailsCraft} alt={t("features.detail.title")} className="w-full h-[400px] lg:h-[500px] object-cover hover:scale-105 transition-transform duration-700" loading="lazy" width={1200} height={800} decoding="async" />
          </div>
          <div>
            <h2 className="font-heading text-3xl md:text-4xl text-cream mb-6">{t("features.detail.title")}</h2>
            <p className="text-muted-foreground leading-relaxed mb-8">{t("features.detail.text")}</p>
            <a href="#features" className="inline-block text-sm tracking-wider uppercase text-gold border-b border-gold pb-1 hover:text-gold-light hover:border-gold-light transition-colors">{t("features.link")}</a>
          </div>
        </div>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="lg:order-2 overflow-hidden">
            <img src={ecoMaterials} alt={t("features.eco.title")} className="w-full h-[400px] lg:h-[500px] object-cover hover:scale-105 transition-transform duration-700" loading="lazy" width={1200} height={800} decoding="async" />
          </div>
          <div className="lg:order-1">
            <h2 className="font-heading text-3xl md:text-4xl text-cream mb-6">{t("features.eco.title")}</h2>
            <p className="text-muted-foreground leading-relaxed mb-8">{t("features.eco.text")}</p>
            <a href="#features" className="inline-block text-sm tracking-wider uppercase text-gold border-b border-gold pb-1 hover:text-gold-light hover:border-gold-light transition-colors">{t("features.link")}</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
