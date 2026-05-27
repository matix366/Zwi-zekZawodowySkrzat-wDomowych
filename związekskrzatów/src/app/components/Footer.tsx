import { Link } from "react-router";
import { Mail, Phone, MapPin } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import logoImage from "../../imports/ChatGPT_Image_28_kwi_2026__17_26_28.png";

export function Footer() {
  return (
    <footer className="bg-emerald-900 text-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <ImageWithFallback
                src={logoImage}
                alt="Logo ZZSD"
                className="h-12 w-auto"
              />
              <div>
                <div className="font-bold text-sm text-white leading-tight">Związek Zawodowy</div>
                <div className="text-xs text-emerald-300">Skrzatów Domowych</div>
              </div>
            </div>
            <p className="text-sm text-neutral-300 leading-relaxed">
              Walczymy o godne warunki pracy dla wszystkich magicznych stworzeń domowych.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">Szybkie linki</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/o-nas" className="text-neutral-300 hover:text-emerald-300 transition-colors">
                  O nas
                </Link>
              </li>
              <li>
                <Link
                  to="/postulaty"
                  className="text-neutral-300 hover:text-emerald-300 transition-colors"
                >
                  Postulaty
                </Link>
              </li>
              <li>
                <Link
                  to="/aktualnosci"
                  className="text-neutral-300 hover:text-emerald-300 transition-colors"
                >
                  Aktualności
                </Link>
              </li>
              <li>
                <Link to="/dolacz" className="text-neutral-300 hover:text-emerald-300 transition-colors">
                  Dołącz do związku
                </Link>
              </li>
              <li>
                <Link to="/kontakt" className="text-neutral-300 hover:text-emerald-300 transition-colors">
                  Kontakt
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-white mb-4">Kontakt</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2 text-neutral-300">
                <MapPin className="size-4 mt-0.5 shrink-0 text-emerald-400" />
                <span>ul. Skarpetowa 13, 00-001 Magiczny Las</span>
              </li>
              <li className="flex items-center gap-2 text-neutral-300">
                <Mail className="size-4 shrink-0 text-emerald-400" />
                <span>kontakt@zzsd.mag</span>
              </li>
              <li className="flex items-center gap-2 text-neutral-300">
                <Phone className="size-4 shrink-0 text-emerald-400" />
                <span>+48 123 456 789</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-semibold text-white mb-4">Newsletter</h3>
            <p className="text-sm text-neutral-300 mb-4">
              Otrzymuj najnowsze informacje ze świata skrzatów domowych
            </p>
            <form className="space-y-2" onSubmit={(e) => e.preventDefault()}>
              <Input
                type="email"
                placeholder="Twój email"
                className="bg-emerald-800 border-emerald-700 text-white placeholder:text-neutral-400"
              />
              <Button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white"
              >
                Zapisz się
              </Button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-emerald-800">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-neutral-300">
            <p>&copy; 2026 Związek Zawodowy Skrzatów Domowych. Wszelkie prawa zastrzeżone.</p>
            <div className="flex gap-4">
              <Link to="/polityka-prywatnosci" className="hover:text-emerald-300 transition-colors">
                Polityka prywatności
              </Link>
              <Link to="/regulamin" className="hover:text-emerald-300 transition-colors">
                Regulamin
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
