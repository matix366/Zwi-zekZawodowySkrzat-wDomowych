import { Link } from "react-router";
import {
  Clock,
  Shield,
  Coffee,
  Moon,
  Bed,
  Heart,
  ArrowRight,
  TrendingUp,
  Users,
  Calendar,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../components/ui/accordion";
import { Badge } from "../components/ui/badge";
import { DocumentHead } from "../components/DocumentHead";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function HomePage() {
  return (
    <div className="min-h-screen">
      <DocumentHead
        title="ZZSD - Związek Zawodowy Skrzatów Domowych"
        description="Skrzaty domowe też mają prawa. Dołącz do pierwszego związku zawodowego skrzatów domowych i walcz o godne warunki pracy."
      />
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-emerald-50 via-emerald-100/30 to-green-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <Badge className="bg-emerald-600 text-white hover:bg-emerald-700">
                Razem jesteśmy silniejsi
              </Badge>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-emerald-900 leading-tight">
                Skrzaty domowe też mają prawa
              </h1>
              <p className="text-lg text-emerald-800 leading-relaxed">
                Dołącz do pierwszego związku zawodowego skrzatów domowych i walcz o godne warunki
                pracy.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="bg-emerald-700 hover:bg-emerald-800 text-white">
                  <Link to="/dolacz">
                    Dołącz do związku
                    <ArrowRight className="ml-2 size-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-emerald-600 text-emerald-700 hover:bg-emerald-50">
                  <Link to="/postulaty">Poznaj postulaty</Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1509409836982-c0d71b087fd4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxnbm9tZSUyMGdhcmRlbiUyMGVsZnxlbnwxfHx8fDE3Nzk4OTIxMzl8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Skrzat domowy z transparentem"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Union Exists */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="aspect-square rounded-3xl overflow-hidden shadow-xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1517968999727-292e5049d12a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxnbm9tZSUyMGdhcmRlbiUyMGVsZnxlbnwxfHx8fDE3Nzk4OTIxMzl8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Zmęczony skrzat domowy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl sm:text-4xl font-bold text-emerald-900">
                Dlaczego powstał związek?
              </h2>
              <div className="space-y-4 text-emerald-800">
                <p className="leading-relaxed">
                  Przez wieki skrzaty domowe pracowały w cieniu, bez wynagrodzenia, bez urlopów, bez
                  podstawowych praw pracowniczych. Nadszedł czas, aby to zmienić.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <div className="size-6 rounded-full bg-emerald-200 flex items-center justify-center shrink-0 mt-0.5">
                      <div className="size-2 rounded-full bg-emerald-700" />
                    </div>
                    <span>Brak wynagrodzeń i podstawowych świadczeń</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="size-6 rounded-full bg-emerald-200 flex items-center justify-center shrink-0 mt-0.5">
                      <div className="size-2 rounded-full bg-emerald-700" />
                    </div>
                    <span>Praca nocna bez odpoczynku i dni wolnych</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="size-6 rounded-full bg-emerald-200 flex items-center justify-center shrink-0 mt-0.5">
                      <div className="size-2 rounded-full bg-emerald-700" />
                    </div>
                    <span>Dyskryminacja magicznych stworzeń w społeczeństwie</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="size-6 rounded-full bg-emerald-200 flex items-center justify-center shrink-0 mt-0.5">
                      <div className="size-2 rounded-full bg-emerald-700" />
                    </div>
                    <span>Problem nadmiaru prania i chronicznego znikania skarpet</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Statistics */}
          <div className="grid sm:grid-cols-3 gap-6 mt-16">
            <Card className="border-2 border-emerald-200 bg-emerald-50">
              <CardHeader>
                <CardTitle className="text-4xl font-bold text-emerald-800">98%</CardTitle>
                <CardDescription className="text-emerald-700">skrzatów pracuje bez umowy</CardDescription>
              </CardHeader>
            </Card>
            <Card className="border-2 border-green-200 bg-green-50">
              <CardHeader>
                <CardTitle className="text-4xl font-bold text-green-800">12 000</CardTitle>
                <CardDescription className="text-green-700">odzyskanych skarpet rocznie</CardDescription>
              </CardHeader>
            </Card>
            <Card className="border-2 border-emerald-300 bg-emerald-50">
              <CardHeader>
                <CardTitle className="text-4xl font-bold text-emerald-900">0 dni</CardTitle>
                <CardDescription className="text-emerald-700">ustawowego urlopu</CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Demands */}
      <section className="py-20 bg-gradient-to-b from-emerald-50 to-green-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-emerald-900 mb-4">
              Nasze postulaty
            </h2>
            <p className="text-lg text-emerald-800 max-w-2xl mx-auto">
              Walczymy o podstawowe prawa, które powinny przysługiwać każdemu pracownikowi
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: <Clock className="size-6" />,
                title: "Płatne nadgodziny",
                description:
                  "Każda godzina pracy ponad normę powinna być odpowiednio wynagradzana",
              },
              {
                icon: <Moon className="size-6" />,
                title: "Zakaz pracy po północy",
                description:
                  "Skrzaty potrzebują odpoczynku nocnego tak samo jak wszyscy inni pracownicy",
              },
              {
                icon: <Calendar className="size-6" />,
                title: "Urlop świąteczny",
                description:
                  "Prawo do 26 dni urlopu wypoczynkowego rocznie oraz dni wolnych w święta",
              },
              {
                icon: <Bed className="size-6" />,
                title: "Prawo do własnej poduszki",
                description: "Godne warunki bytowe, w tym własne miejsce do spania",
              },
              {
                icon: <Shield className="size-6" />,
                title: "Ochrona przed rzucaniem kapciami",
                description: "Zero tolerancji dla przemocy fizycznej i psychicznej w miejscu pracy",
              },
              {
                icon: <Coffee className="size-6" />,
                title: "Dostęp do herbaty i ciastek",
                description: "Podstawowe świadczenia socjalne i przerwy kawowe",
              },
            ].map((demand, index) => (
              <Card
                key={index}
                className="group hover:shadow-xl hover:border-emerald-400 transition-all duration-300 bg-white border-2 border-emerald-200"
              >
                <CardHeader>
                  <div className="size-12 rounded-xl bg-emerald-200 text-emerald-800 flex items-center justify-center mb-4 group-hover:bg-emerald-300 transition-colors">
                    {demand.icon}
                  </div>
                  <CardTitle className="text-xl text-emerald-900">{demand.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-emerald-700">{demand.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg" variant="outline" className="border-2 border-emerald-700 text-emerald-800 hover:bg-emerald-100">
              <Link to="/postulaty">
                Zobacz pełną listę postulatów
                <ArrowRight className="ml-2 size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* How to Join */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-emerald-900 mb-4">
              Jak dołączyć?
            </h2>
            <p className="text-lg text-emerald-800 max-w-2xl mx-auto">
              Proces rekrutacji jest prosty i szybki
            </p>
          </div>

          {/* Decorative gnome image */}
          <div className="flex justify-center mb-12">
            <div className="size-32 rounded-full overflow-hidden border-4 border-emerald-300 shadow-xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1587256961522-9baaa5a730da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnbm9tZSUyMGdhcmRlbiUyMGVsZnxlbnwxfHx8fDE3Nzk4OTIxMzl8MA&ixlib=rb-4.1.0&q=80&w=400"
                alt="Skrzat"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                step: "01",
                title: "Wypełnij formularz",
                description:
                  "Podaj podstawowe informacje o sobie i swoim doświadczeniu domowym",
              },
              {
                step: "02",
                title: "Odbierz magiczną legitymację",
                description: "Otrzymasz oficjalną kartę członkowską ZZSD z unikalnymi uprawnieniami",
              },
              {
                step: "03",
                title: "Walcz o prawa skrzatów",
                description: "Dołącz do społeczności i wspólnie budujmy lepszą przyszłość",
              },
            ].map((step, index) => (
              <div key={index} className="relative">
                <div className="text-center">
                  <div className="size-16 rounded-full bg-gradient-to-br from-emerald-600 to-green-700 text-white font-bold text-2xl flex items-center justify-center mx-auto mb-6 shadow-lg relative z-10">
                    {step.step}
                  </div>
                  <h3 className="text-xl font-semibold text-emerald-900 mb-3">{step.title}</h3>
                  <p className="text-emerald-700">{step.description}</p>
                </div>
                {index < 2 && (
                  <div className="hidden md:block absolute top-8 left-[calc(50%+2rem)] w-[calc(100%-2rem)] h-0.5 bg-gradient-to-r from-emerald-400 to-emerald-300" />
                )}
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg" className="bg-emerald-700 hover:bg-emerald-800 text-white shadow-lg">
              <Link to="/dolacz">Rozpocznij proces dołączenia</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* News */}
      <section className="py-20 bg-gradient-to-b from-emerald-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-emerald-900 mb-4">
                Aktualności
              </h2>
              <p className="text-lg text-emerald-800">
                Najnowsze wydarzenia ze świata skrzatów domowych
              </p>
            </div>
            <Button asChild variant="ghost" className="text-emerald-700 hover:bg-emerald-50">
              <Link to="/aktualnosci">
                Zobacz wszystkie
                <ArrowRight className="ml-2 size-4" />
              </Link>
            </Button>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                slug: "protest-pod-pralnia",
                date: "15 maja 2026",
                title: "Protest pod Pralnią Centralną zakończony sukcesem",
                excerpt:
                  "Ponad 500 skrzatów zgromadziło się przed główną pralnią miasta, domagając się lepszych warunków pracy...",
                category: "Protesty",
                image: "https://images.unsplash.com/photo-1775664595114-bdd3a867179f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw5fHxnbm9tZSUyMGdhcmRlbiUyMGVsZnxlbnwxfHx8fDE3Nzk4OTIxMzl8MA&ixlib=rb-4.1.0&q=80&w=1080",
              },
              {
                slug: "negocjacje-z-czarodziejami",
                date: "10 maja 2026",
                title: "Negocjacje z Ministerstwem Magii przynoszą pierwsze efekty",
                excerpt:
                  "Przedstawiciele ZZSD spotkali się z urzędnikami ministerstwa w sprawie projektu ustawy o prawach skrzatów...",
                category: "Polityka",
                image: "https://images.unsplash.com/photo-1575167730400-dad23e0a30a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxMHx8Z25vbWUlMjBnYXJkZW4lMjBlbGZ8ZW58MXx8fHwxNzc5ODkyMTM5fDA&ixlib=rb-4.1.0&q=80&w=1080",
              },
              {
                slug: "ranking-domow",
                date: "5 maja 2026",
                title: "Ranking najbardziej przyjaznych domów dla skrzatów 2026",
                excerpt:
                  "Opublikowaliśmy coroczny ranking gospodarstw domowych oferujących najlepsze warunki pracy...",
                category: "Raporty",
                image: "https://images.unsplash.com/photo-1563115843-274560e241c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxnbm9tZSUyMGdhcmRlbiUyMGVsZnxlbnwxfHx8fDE3Nzk4OTIxMzl8MA&ixlib=rb-4.1.0&q=80&w=1080",
              },
            ].map((article, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-2 border-emerald-200 hover:border-emerald-400">
                <div className="aspect-video overflow-hidden rounded-t-lg">
                  <ImageWithFallback
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <Badge className="bg-emerald-600 text-white">{article.category}</Badge>
                    <span className="text-sm text-emerald-600">{article.date}</span>
                  </div>
                  <CardTitle className="text-xl text-emerald-900 group-hover:text-emerald-700 transition-colors">
                    {article.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-emerald-800 mb-4">{article.excerpt}</p>
                  <Button asChild variant="ghost" className="p-0 h-auto text-emerald-700 hover:text-emerald-900">
                    <Link to={`/aktualnosci/${article.slug}`}>
                      Czytaj więcej
                      <ArrowRight className="ml-2 size-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-gradient-to-b from-white to-emerald-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-emerald-900 mb-4">
              Najczęściej zadawane pytania
            </h2>
            <p className="text-lg text-emerald-800">Znajdź odpowiedzi na najpopularniejsze pytania</p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            <AccordionItem value="item-1" className="border-2 border-emerald-200 rounded-lg px-6 bg-white">
              <AccordionTrigger className="hover:no-underline text-emerald-900">
                Czy człowiek może dołączyć do związku?
              </AccordionTrigger>
              <AccordionContent className="text-emerald-700">
                Związek jest otwarty przede wszystkim dla skrzatów domowych, ale wspieramy także
                sojuszników z innych gatunków, którzy chcą nam pomóc w walce o nasze prawa. Istnieje
                możliwość członkostwa wspierającego dla ludzi i innych magicznych stworzeń.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2" className="border-2 border-emerald-200 rounded-lg px-6 bg-white">
              <AccordionTrigger className="hover:no-underline text-emerald-900">
                Czy składki są obowiązkowe?
              </AccordionTrigger>
              <AccordionContent className="text-emerald-700">
                Składki członkowskie są dobrowolne i symboliczne - wystarczy jedna skarpeta
                miesięcznie. Rozumiemy, że większość skrzatów nie otrzymuje wynagrodzenia, dlatego
                zapewniamy wsparcie prawne i organizacyjne niezależnie od wpłat.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3" className="border-2 border-emerald-200 rounded-lg px-6 bg-white">
              <AccordionTrigger className="hover:no-underline text-emerald-900">
                Co zrobić, jeśli właściciel rzuca kapciem?
              </AccordionTrigger>
              <AccordionContent className="text-emerald-700">
                Natychmiast skontaktuj się z naszą infolinią pod numerem +48 123 456 789. Oferujemy
                wsparcie prawne, interwencje oraz program ochrony dla skrzatów doświadczających
                przemocy w miejscu pracy. Pamiętaj - masz prawo do bezpiecznego środowiska pracy!
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4" className="border-2 border-emerald-200 rounded-lg px-6 bg-white">
              <AccordionTrigger className="hover:no-underline text-emerald-900">
                Czy związek pomaga odzyskać skarpety?
              </AccordionTrigger>
              <AccordionContent className="text-emerald-700">
                Tak! Mamy specjalny Departament Odzyskiwania Skarpet, który w 2025 roku pomógł
                odzyskać ponad 12 000 zaginionych skarpet. Oferujemy także szkolenia z najnowszych
                technik katalogowania i przechowywania skarpet.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-5" className="border-2 border-emerald-200 rounded-lg px-6 bg-white">
              <AccordionTrigger className="hover:no-underline text-emerald-900">
                Czy skrzaty mają prawo do urlopu?
              </AccordionTrigger>
              <AccordionContent className="text-emerald-700">
                Obecnie walczymy o wprowadzenie ustawowego urlopu dla skrzatów domowych. Nasz
                postulat to minimum 26 dni urlopu wypoczynkowego rocznie oraz prawo do dni wolnych w
                święta. Już teraz pomagamy negocjować indywidualne umowy z pracodawcami.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-br from-emerald-700 via-emerald-800 to-green-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent)]" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <Heart className="size-16 mx-auto mb-6" />
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Dołącz do ruchu i wspólnie zmieńmy świat skrzatów domowych
          </h2>
          <p className="text-xl mb-8 text-emerald-100">
            Razem możemy więcej. Każdy członek to krok bliżej do sprawiedliwości.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-white text-emerald-800 hover:bg-emerald-50 shadow-xl"
            >
              <Link to="/dolacz">Zostań członkiem</Link>
            </Button>
            <Button asChild size="lg" className="bg-emerald-600 text-white border-2 border-white hover:bg-emerald-500 shadow-xl">
              <Link to="/kontakt">Skontaktuj się z nami</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
