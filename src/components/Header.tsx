import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { useI18n, Lang } from "@/lib/i18n";
import { Link, useLocation } from "react-router-dom";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { lang, setLang, t } = useI18n();
  const location = useLocation();
  const isHome = location.pathname === "/";

  const navItems = [
    { label: t("nav.catalog"), href: "/catalog" },
    { label: t("nav.about"), href: isHome ? "#about" : "/#about" },
    { label: t("nav.production"), href: isHome ? "#features" : "/#features" },
    { label: t("nav.news"), href: isHome ? "#news" : "/#news" },
    { label: t("nav.contacts"), href: isHome ? "#contacts" : "/#contacts" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          <Link 
            to="/" 
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="font-heading text-2xl tracking-[0.2em] text-gold"
          >
            МЕБЛІ
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) =>
              item.href.startsWith("/") && !item.href.startsWith("/#") ? (
                <Link
                  key={item.href}
                  to={item.href}
                  className="text-sm tracking-wider text-muted-foreground hover:text-gold transition-colors duration-300 uppercase"
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm tracking-wider text-muted-foreground hover:text-gold transition-colors duration-300 uppercase"
                >
                  {item.label}
                </a>
              )
            )}
          </nav>

          <div className="hidden lg:flex items-center gap-6">
            {/* Language switcher */}
            <div className="flex items-center gap-1 text-sm">
              {(["uk", "ru"] as Lang[]).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={`px-2 py-1 uppercase tracking-wider transition-colors ${
                    lang === l ? "text-gold" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>

            <a href="tel:+380441234567" className="flex items-center gap-2 text-sm text-foreground hover:text-gold transition-colors">
              <Phone className="w-4 h-4" />
              +380 44 123 45 67
            </a>
            <a
              href={isHome ? "#contacts" : "/#contacts"}
              className="text-sm tracking-wider uppercase border border-gold text-gold px-6 py-2.5 hover:bg-gold hover:text-primary-foreground transition-all duration-300"
            >
              {t("nav.callback")}
            </a>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-foreground hover:text-gold transition-colors"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="lg:hidden bg-background border-t border-border">
          <nav className="container mx-auto px-6 py-6 flex flex-col gap-4">
            {navItems.map((item) =>
              item.href.startsWith("/") && !item.href.startsWith("/#") ? (
                <Link
                  key={item.href}
                  to={item.href}
                  onClick={() => setIsOpen(false)}
                  className="text-sm tracking-wider text-muted-foreground hover:text-gold transition-colors uppercase py-2"
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="text-sm tracking-wider text-muted-foreground hover:text-gold transition-colors uppercase py-2"
                >
                  {item.label}
                </a>
              )
            )}
            <div className="flex items-center gap-2 pt-4 border-t border-border">
              {(["uk", "ru"] as Lang[]).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={`px-3 py-1 uppercase text-sm tracking-wider ${
                    lang === l ? "text-gold" : "text-muted-foreground"
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
            <a href="tel:+380441234567" className="flex items-center gap-2 text-sm text-foreground pt-2">
              <Phone className="w-4 h-4" />
              +380 44 123 45 67
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
