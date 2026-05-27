import { useState } from "react";
import { Link, useLocation } from "react-router";
import { Menu, X } from "lucide-react";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import logoImage from "../../imports/ChatGPT_Image_28_kwi_2026__17_26_28.png";

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { path: "/", label: "Strona główna" },
    { path: "/o-nas", label: "O nas" },
    { path: "/postulaty", label: "Postulaty" },
    { path: "/aktualnosci", label: "Aktualności" },
    { path: "/dolacz", label: "Dołącz" },
    { path: "/kontakt", label: "Kontakt" },
  ];

  const isActive = (path: string) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  return (
    <nav className="sticky top-0 z-50 bg-emerald-900 border-b border-emerald-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <ImageWithFallback
              src={logoImage}
              alt="Logo ZZSD"
              className="h-16 w-auto"
            />
            <div className="hidden sm:block">
              <div className="text-sm font-bold text-white leading-tight">
                Związek Zawodowy
              </div>
              <div className="text-xs text-emerald-300">Skrzatów Domowych</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive(link.path)
                    ? "bg-emerald-800 text-white"
                    : "text-emerald-100 hover:bg-emerald-800 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Button asChild className="bg-emerald-600 hover:bg-emerald-700 text-white">
              <Link to="/dolacz">Dołącz teraz</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-md text-emerald-100 hover:bg-emerald-800"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-20 bg-emerald-900 z-40 overflow-y-auto border-t border-emerald-800">
          <div className="px-4 py-6 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`block px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                  isActive(link.path)
                    ? "bg-emerald-800 text-white"
                    : "text-emerald-100 hover:bg-emerald-800 hover:text-white"
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-4">
              <Button asChild className="w-full bg-emerald-600 hover:bg-emerald-700 text-white">
                <Link to="/dolacz" onClick={() => setMobileMenuOpen(false)}>
                  Dołącz teraz
                </Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
