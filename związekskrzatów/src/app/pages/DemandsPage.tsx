import {
  Clock,
  Moon,
  Calendar,
  Bed,
  Shield,
  Coffee,
  Download,
  AlertTriangle,
  TrendingDown,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Separator } from "../components/ui/separator";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function DemandsPage() {
  const demands = [
    {
      icon: <Clock className="size-6" />,
      title: "Płatne nadgodziny",
      problem:
        "Skrzaty regularnie pracują po 12-14 godzin dziennie bez jakiegokolwiek dodatkowego wynagrodzenia. Brak regulacji czasu pracy prowadzi do wypalenia zawodowego.",
      solution:
        "Wprowadzenie 8-godzinnego dnia pracy jako standardu. Każda godzina ponad normę powinna być płatna z 50% dodatkiem. Prowadzenie rejestru czasu pracy.",
      quote: "Pracuję od 6 rano do 11 wieczorem. Nikt nie pyta, czy jestem zmęczony.",
      author: "Skrzyp, skrzat domowy z Warszawy",
      stats: "Średnio 72 godziny tygodniowo",
      image: "https://images.unsplash.com/photo-1517968999727-292e5049d12a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxnbm9tZSUyMGdhcmRlbiUyMGVsZnxlbnwxfHx8fDE3Nzk4OTIxMzl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      icon: <Moon className="size-6" />,
      title: "Zakaz pracy po północy",
      problem:
        "Praca nocna bez odpoczynku niszczy zdrowie skrzatów. Wiele gospodarstw domowych oczekuje, że skrzat będzie dostępny 24/7, co prowadzi do chronicznego niedospania.",
      solution:
        "Zakaz pracy między 22:00 a 6:00 bez dobrowolnej zgody i dodatkowego wynagrodzenia. Minimum 8 godzin nieprzerwanego odpoczynku dobowego.",
      quote: "Nie pamiętam, kiedy ostatnio przespałam całą noc.",
      author: "Miłka, 12 lat w służbie",
      stats: "89% skrzatów pracuje po północy",
      image: "https://images.unsplash.com/photo-1716148780072-a1480e80d6d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw3fHxnbm9tZSUyMGdhcmRlbiUyMGVsZnxlbnwxfHx8fDE3Nzk4OTIxMzl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      icon: <Calendar className="size-6" />,
      title: "Urlop świąteczny",
      problem:
        "Skrzaty nie mają prawa do urlopu wypoczynkowego. Święta i urodziny są często najbardziej intensywnymi okresami pracy, bez możliwości odpoczynku.",
      solution:
        "26 dni urlopu wypoczynkowego rocznie. Dni wolne w święta państwowe i magiczne. Możliwość wykorzystania urlopu bezpłatnego w uzasadnionych przypadkach.",
      quote: "Przez 20 lat nie miałem ani jednego dnia wolnego.",
      author: "Zgrzyt, weteran pracy domowej",
      stats: "0 dni ustawowego urlopu obecnie",
      image: "https://images.unsplash.com/photo-1775664595114-bdd3a867179f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw5fHxnbm9tZSUyMGdhcmRlbiUyMGVsZnxlbnwxfHx8fDE3Nzk4OTIxMzl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      icon: <Bed className="size-6" />,
      title: "Prawo do własnej poduszki",
      problem:
        "Większość skrzatów śpi w piwnicach, na podłodze lub w szafach. Brak godnych warunków bytowych wpływa negatywnie na zdrowie fizyczne i psychiczne.",
      solution:
        "Zagwarantowanie osobnej, czystej przestrzeni do spania. Własne łóżko lub poduszka jako minimum. Dostęp do podstawowych udogodnień sanitarnych.",
      quote: "Moje miejsce to kąt za pralką. To nie jest dom, to przetrwanie.",
      author: "Szuwarek, młody skrzat",
      stats: "76% skrzatów nie ma własnego łóżka",
      image: "https://images.unsplash.com/photo-1509409836982-c0d71b087fd4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxnbm9tZSUyMGdhcmRlbiUyMGVsZnxlbnwxfHx8fDE3Nzk4OTIxMzl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      icon: <Shield className="size-6" />,
      title: "Ochrona przed rzucaniem kapciami",
      problem:
        "Przemoc fizyczna i psychiczna w miejscu pracy jest powszechna. Skrzaty są bite, poniżane i traktowane jak własność, a nie pracownicy.",
      solution:
        "Zero tolerancji dla przemocy. Procedury zgłaszania nadużyć. Prawo do rozwiązania umowy bez konsekwencji w przypadku przemocy. Pomoc psychologiczna dla ofiar.",
      quote: "Codziennie boję się wrócić do pracy. Nigdy nie wiem, co mnie spotka.",
      author: "Anonimowy skrzat",
      stats: "43% doświadczyło przemocy fizycznej",
      image: "https://images.unsplash.com/photo-1762282680375-991ccf1af10c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxnbm9tZSUyMGdhcmRlbiUyMGVsZnxlbnwxfHx8fDE3Nzk4OTIxMzl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      icon: <Coffee className="size-6" />,
      title: "Dostęp do herbaty i ciastek",
      problem:
        "Skrzaty często pracują głodne i spragnione. Brak przerw na posiłek i dostępu do podstawowych produktów żywnościowych.",
      solution:
        "Minimum 2 przerwy po 15 minut dziennie. Dostęp do gorących napojów i podstawowego pożywienia. Możliwość spożywania posiłków w godnych warunkach.",
      quote: "Gotuję dla całej rodziny, ale sama jem resztki przy zlewie.",
      author: "Kicia, skrzat kuchenny",
      stats: "91% nie ma przerwy na posiłek",
      image: "https://images.unsplash.com/photo-1575167730400-dad23e0a30a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxMHx8Z25vbWUlMjBnYXJkZW4lMjBlbGZ8ZW58MXx8fHwxNzc5ODkyMTM5fDA&ixlib=rb-4.1.0&q=80&w=1080",
    },
  ];

  const violations = [
    "Brak jakiejkolwiek umowy o pracę - 98% przypadków",
    "Praca ponad 60 godzin tygodniowo - 84% skrzatów",
    "Brak dostępu do opieki zdrowotnej - 96%",
    "Przemoc słowna lub fizyczna - 67%",
    "Żadnych świadczeń socjalnych - 99%",
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-br from-emerald-100 via-green-50 to-emerald-50 py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <Badge className="bg-emerald-600 text-white hover:bg-emerald-700 mb-4">
                Nasze żądania
              </Badge>
              <h1 className="text-4xl sm:text-5xl font-bold text-emerald-900 mb-6">
                Postulaty Związku Zawodowego Skrzatów Domowych
              </h1>
              <p className="text-xl text-emerald-800 leading-relaxed mb-8">
                Podstawowe prawa, które powinny przysługiwać każdemu pracownikowi - niezależnie od
                gatunku
              </p>
              <Button size="lg" className="bg-emerald-700 hover:bg-emerald-800 text-white shadow-lg">
                <Download className="mr-2 size-4" />
                Pobierz pełny raport (PDF)
              </Button>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-3xl overflow-hidden border-4 border-emerald-300 shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1775664595114-bdd3a867179f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw5fHxnbm9tZSUyMGdhcmRlbiUyMGVsZnxlbnwxfHx8fDE3Nzk4OTIxMzl8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Postulaty"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Demands */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {demands.map((demand, index) => (
            <div key={index} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-8 items-start">
                {/* Text content */}
                <div className="space-y-6 order-2 md:order-1">
                  <div className="flex items-start gap-4">
                    <div className="size-14 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                      {demand.icon}
                    </div>
                    <div className="flex-1">
                      <h2 className="text-2xl font-bold text-emerald-950 mb-2">{demand.title}</h2>
                      <Badge variant="outline" className="border-red-200 text-red-700">
                        <TrendingDown className="mr-1 size-3" />
                        {demand.stats}
                      </Badge>
                    </div>
                  </div>

                  <Card className="border-l-4 border-l-red-500">
                    <CardHeader>
                      <CardTitle className="text-lg text-red-900">Problem</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-neutral-700">{demand.problem}</p>
                    </CardContent>
                  </Card>

                  <Card className="border-l-4 border-l-emerald-500">
                    <CardHeader>
                      <CardTitle className="text-lg text-emerald-900">Nasze rozwiązanie</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-neutral-700">{demand.solution}</p>
                    </CardContent>
                  </Card>

                  <blockquote className="border-l-4 border-amber-400 bg-amber-50 p-6 rounded-r-lg">
                    <p className="text-neutral-800 italic mb-2">"{demand.quote}"</p>
                    <footer className="text-sm text-neutral-600">— {demand.author}</footer>
                  </blockquote>
                </div>

                {/* Image */}
                <div className="order-1 md:order-2">
                  <div className="aspect-square rounded-2xl overflow-hidden border-4 border-emerald-200 shadow-xl sticky top-24">
                    <ImageWithFallback
                      src={demand.image}
                      alt={demand.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>

              {index < demands.length - 1 && <Separator className="my-8" />}
            </div>
          ))}
        </div>
      </section>

      {/* Violations */}
      <section className="py-20 bg-red-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-8">
            <AlertTriangle className="size-8 text-red-600" />
            <h2 className="text-3xl font-bold text-emerald-950">
              Najczęstsze naruszenia praw skrzatów
            </h2>
          </div>

          <Card className="border-red-200">
            <CardContent className="pt-6">
              <ul className="space-y-4">
                {violations.map((violation, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="size-6 rounded-full bg-red-100 flex items-center justify-center shrink-0 mt-0.5">
                      <div className="size-2 rounded-full bg-red-600" />
                    </div>
                    <span className="text-neutral-800 font-medium">{violation}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <div className="mt-8 p-6 bg-white rounded-lg border-2 border-emerald-200">
            <p className="text-neutral-700 font-medium mb-4">
              Jeśli doświadczasz któregokolwiek z powyższych naruszeń, skontaktuj się z nami:
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="bg-emerald-700 hover:bg-emerald-800">
                Zgłoś naruszenie praw
              </Button>
              <Button variant="outline">Infolinia: +48 123 456 789</Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
