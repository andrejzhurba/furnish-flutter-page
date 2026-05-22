import { Phone, Mail, MapPin } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { Link, useLocation } from "react-router-dom";

const Footer = () => {
  const { t } = useI18n();
  const location = useLocation();
  const isHome = location.pathname === "/";

  const navLinks = [
    { label: t("nav.catalog"), href: "/catalog" },
    { label: t("nav.about"), href: isHome ? "#about" : "/#about" },
    { label: t("nav.production"), href: isHome ? "#features" : "/#features" },
    { label: t("nav.news"), href: isHome ? "#news" : "/#news" },
    { label: t("nav.contacts"), href: isHome ? "#contacts" : "/#contacts" },
  ];

  const categories = [
    t("catalog.sofas"), t("catalog.beds"), t("catalog.chairs"),
    t("catalog.tables"), t("catalog.poufs"), t("catalog.chaises"),
  ];

  const handleLogoClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="contacts" className="bg-dark-surface border-t border-border py-16 lg:py-20">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div>
            <Link 
              to="/" 
              onClick={handleLogoClick}
              className="font-heading text-2xl tracking-[0.2em] text-gold mb-4 block hover:text-gold-light transition-colors"
            >
              МЕБЛІ
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed">{t("footer.desc")}</p>
          </div>
          <div>
            <h4 className="text-foreground text-sm tracking-wider uppercase mb-4">{t("footer.nav")}</h4>
            <ul className="space-y-3">
              {navLinks.map((item) => (
                <li key={item.label}>
                  {item.href.startsWith("/") && !item.href.startsWith("/#") ? (
                    <Link to={item.href} className="text-muted-foreground text-sm hover:text-gold transition-colors">{item.label}</Link>
                  ) : (
                    <a href={item.href} className="text-muted-foreground text-sm hover:text-gold transition-colors">{item.label}</a>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-foreground text-sm tracking-wider uppercase mb-4">{t("footer.categories")}</h4>
            <ul className="space-y-3">
              {categories.map((item) => (
                <li key={item}>
                  <Link to="/catalog" className="text-muted-foreground text-sm hover:text-gold transition-colors">{item}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-foreground text-sm tracking-wider uppercase mb-4">{t("footer.contacts")}</h4>
            <ul className="space-y-4">
              <li>
                <a href="tel:+380441234567" className="flex items-center gap-3 text-muted-foreground text-sm hover:text-gold transition-colors">
                  <Phone className="w-4 h-4 text-gold flex-shrink-0" />+380 44 123 45 67
                </a>
              </li>
              <li>
                <a href="mailto:info@mebli.ua" className="flex items-center gap-3 text-muted-foreground text-sm hover:text-gold transition-colors">
                  <Mail className="w-4 h-4 text-gold flex-shrink-0" />info@mebli.ua
                </a>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground text-sm">
                <MapPin className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />{t("footer.address")}
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-xs">© 2024 МЕБЛІ. {t("footer.rights")}</p>
          <div className="flex gap-6">
            <a href="#" className="text-muted-foreground text-xs hover:text-gold transition-colors">{t("footer.privacy")}</a>
            <a href="#" className="text-muted-foreground text-xs hover:text-gold transition-colors">{t("footer.terms")}</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
