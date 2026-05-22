import { useI18n } from "@/lib/i18n";

const AboutSection = () => {
  const { t } = useI18n();

  const stats = [
    { value: "17", label: t("about.stat1.label"), sublabel: t("about.stat1.sub") },
    { value: "39", label: t("about.stat2.label"), sublabel: t("about.stat2.sub") },
    { value: "10", label: t("about.stat3.label"), sublabel: t("about.stat3.sub") },
    { value: "80", label: t("about.stat4.label"), sublabel: t("about.stat4.sub") },
  ];

  return (
    <section id="about" className="py-24 lg:py-32">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="max-w-4xl mx-auto text-center mb-20">
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-cream mb-8">{t("about.title")}</h2>
          <p className="text-muted-foreground text-lg leading-relaxed max-w-3xl mx-auto">{t("about.text")}</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-5xl lg:text-6xl font-heading text-gold mb-2">{stat.value}</div>
              <div className="text-sm text-muted-foreground tracking-wider uppercase">{stat.label}</div>
              <div className="text-xs text-muted-foreground mt-1">{stat.sublabel}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
