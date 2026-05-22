import { ChevronDown } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import { useI18n } from "@/lib/i18n";

const HeroSection = () => {
  const { t } = useI18n();

  return (
    <section className="relative h-screen flex items-center justify-start overflow-hidden">
      <div className="absolute inset-0">
        <img 
          src={heroBg} 
          alt="Премиальная мебель" 
          className="w-full h-full object-cover" 
          width={1920} 
          height={1080} 
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
        <div className="absolute inset-0 bg-background/40" />
      </div>
      <div className="relative z-10 container mx-auto px-6 lg:px-12">
        <div className="max-w-2xl">
          <p className="text-gold text-sm tracking-[0.3em] uppercase mb-6 animate-fade-in-up font-body">
            {t("hero.subtitle")}
          </p>
          <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl text-cream leading-[1.1] mb-8 animate-fade-in-up-delay-1">
            {t("hero.title.line1")}
            <br />
            <span className="italic">{t("hero.title.line2")}</span>
          </h1>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground animate-bounce">
        <div className="w-6 h-10 border border-muted-foreground rounded-full flex items-start justify-center p-1">
          <div className="w-1 h-2 bg-muted-foreground rounded-full" />
        </div>
        <ChevronDown className="w-4 h-4" />
      </div>
    </section>
  );
};

export default HeroSection;
