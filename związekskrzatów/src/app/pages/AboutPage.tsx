import { Users, Heart, Sparkles, Award } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-br from-emerald-100 via-green-50 to-emerald-50 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Badge className="bg-emerald-600 text-white hover:bg-emerald-700 mb-4">
            O organizacji
          </Badge>
          <h1 className="text-4xl sm:text-5xl font-bold text-emerald-900 mb-6">Kim jesteśmy?</h1>
          <p className="text-xl text-emerald-800 leading-relaxed">
            Związek Zawodowy Skrzatów Domowych to pierwsza w historii organizacja walcząca o prawa i
            godność magicznych pracowników domowych.
          </p>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-emerald-900 mb-12 text-center">
            Historia związku
          </h2>

          <div className="space-y-8">
            {[
              {
                year: "2020",
                title: "Pierwsze protesty",
                description:
                  "Grupa 20 skrzatów zorganizowała pierwszy w historii protest przed Ministerstwem Magii, domagając się podstawowych praw pracowniczych.",
              },
              {
                year: "2021",
                title: "Strajk pralniczy",
                description:
                  "Ogólnokrajowy strajk obejmujący ponad 1000 skrzatów. Pranie zostało wstrzymane na 48 godzin, co zwróciło uwagę mediów magicznych.",
              },
              {
                year: "2023",
                title: "Odzyskanie pierwszych skarpet",
                description:
                  "Utworzenie Departamentu Odzyskiwania Skarpet. W pierwszym roku działalności odzyskano 5000 zaginionych skarpet.",
              },
              {
                year: "2024",
                title: "Legalizacja związku",
                description:
                  "Oficjalna rejestracja ZZSD jako organizacji związkowej. Uzyskanie statusu partnera społecznego w dialogu z władzami magicznymi.",
              },
            ].map((event, index) => (
              <div key={index} className="flex gap-6">
                <div className="flex flex-col items-center">
                  <div className="size-12 rounded-full bg-gradient-to-br from-emerald-700 to-green-800 text-white font-bold flex items-center justify-center shrink-0 shadow-lg">
                    {event.year.slice(-2)}
                  </div>
                  {index < 3 && <div className="w-0.5 flex-1 bg-emerald-300 mt-2" />}
                </div>
                <div className="pb-8">
                  <div className="text-sm text-emerald-700 font-semibold mb-1">{event.year}</div>
                  <h3 className="text-xl font-semibold text-emerald-900 mb-2">{event.title}</h3>
                  <p className="text-emerald-700">{event.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Board Members */}
      <section className="py-20 bg-gradient-to-b from-emerald-50 to-green-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-emerald-900 mb-4 text-center">Zarząd związku</h2>
          <p className="text-lg text-emerald-800 text-center mb-12 max-w-2xl mx-auto">
            Poznaj osoby, które każdego dnia walczą o lepsze jutro dla skrzatów domowych
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                name: "Skrzyp Bystry",
                role: "Przewodniczący ds. Skarpet",
                description:
                  "15 lat doświadczenia w branży pralniczej. Specjalista od odzyskiwania zaginionych skarpet.",
                image: "https://images.unsplash.com/photo-1762282680375-991ccf1af10c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxnbm9tZSUyMGdhcmRlbiUyMGVsZnxlbnwxfHx8fDE3Nzk4OTIxMzl8MA&ixlib=rb-4.1.0&q=80&w=1080",
              },
              {
                name: "Miłka Ciepła",
                role: "Minister Herbaty",
                description:
                  "Ekspertka ds. świadczeń socjalnych. Odpowiedzialna za program dostępu do herbaty i ciastek.",
                image: "https://images.unsplash.com/photo-1716148780072-a1480e80d6d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw3fHxnbm9tZSUyMGdhcmRlbiUyMGVsZnxlbnwxfHx8fDE3Nzk4OTIxMzl8MA&ixlib=rb-4.1.0&q=80&w=1080",
              },
              {
                name: "Zgrzyt Odważny",
                role: "Rzecznik Praw Skrzatów",
                description:
                  "Prawnik specjalizujący się w ochronie praw magicznych stworzeń. Prowadzi interwencje w przypadkach przemocy.",
                image: "https://images.unsplash.com/photo-1763363838771-04d5927b3fbf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxmYW50YXN5JTIwZHdhcmYlMjBjaGFyYWN0ZXJ8ZW58MXx8fHwxNzc5ODkyMTQwfDA&ixlib=rb-4.1.0&q=80&w=1080",
              },
              {
                name: "Szuwarek Zwinny",
                role: "Koordynator Pralni",
                description:
                  "Organizator szkoleń i warsztatów dla skrzatów. Koordynuje działania operacyjne związku.",
                image: "https://images.unsplash.com/photo-1587256961522-9baaa5a730da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnbm9tZSUyMGdhcmRlbiUyMGVsZnxlbnwxfHx8fDE3Nzk4OTIxMzl8MA&ixlib=rb-4.1.0&q=80&w=1080",
              },
            ].map((member, index) => (
              <Card key={index} className="text-center hover:shadow-xl transition-all duration-300 border-2 border-emerald-200">
                <CardHeader>
                  <div className="size-24 rounded-full overflow-hidden mx-auto mb-4 border-4 border-emerald-300 shadow-lg">
                    <ImageWithFallback
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardTitle className="text-xl text-emerald-900">{member.name}</CardTitle>
                  <div className="text-sm text-emerald-700 font-medium">{member.role}</div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-emerald-700">{member.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-emerald-900 mb-12 text-center">
            Wartości organizacji
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Users className="size-8" />,
                title: "Solidarność",
                description:
                  "Razem jesteśmy silniejsi. Wspieramy się nawzajem w trudnych chwilach i świętujemy wspólne sukcesy.",
              },
              {
                icon: <Sparkles className="size-8" />,
                title: "Odpoczynek",
                description:
                  "Każdy zasługuje na chwilę wytchnienia. Walczymy o prawo do regeneracji sił i czasu wolnego.",
              },
              {
                icon: <Award className="size-8" />,
                title: "Godność pracy",
                description:
                  "Praca domowa jest równie wartościowa jak każda inna. Domagamy się szacunku i uznania.",
              },
              {
                icon: <Heart className="size-8" />,
                title: "Magia codzienności",
                description:
                  "Wierzymy, że każdy dzień może być lepszy. Tworzymy pozytywne zmiany krok po kroku.",
              },
            ].map((value, index) => (
              <div key={index} className="text-center space-y-4">
                <div className="size-16 rounded-2xl bg-gradient-to-br from-emerald-600 to-green-700 text-white flex items-center justify-center mx-auto shadow-lg">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-emerald-900">{value.title}</h3>
                <p className="text-emerald-700">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
