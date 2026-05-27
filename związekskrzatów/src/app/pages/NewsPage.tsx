import { useState } from "react";
import { Link } from "react-router";
import { Search, Filter, ArrowRight, Calendar, Clock } from "lucide-react";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function NewsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [category, setCategory] = useState("all");

  const articles = [
    {
      slug: "protest-pod-pralnia",
      title: "Protest pod Pralnią Centralną zakończony sukcesem",
      excerpt:
        "Ponad 500 skrzatów zgromadziło się przed główną pralnią miasta, domagając się lepszych warunków pracy. Po 6-godzinnych negocjacjach osiągnięto porozumienie.",
      category: "Protesty",
      date: "15 maja 2026",
      readTime: "5 min",
      image: "https://images.unsplash.com/photo-1775664595114-bdd3a867179f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw5fHxnbm9tZSUyMGdhcmRlbiUyMGVsZnxlbnwxfHx8fDE3Nzk4OTIxMzl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      slug: "negocjacje-z-czarodziejami",
      title: "Negocjacje z Ministerstwem Magii przynoszą pierwsze efekty",
      excerpt:
        "Przedstawiciele ZZSD spotkali się z urzędnikami ministerstwa w sprawie projektu ustawy o prawach skrzatów. Minister obiecał wsparcie dla naszych postulatów.",
      category: "Polityka",
      date: "10 maja 2026",
      readTime: "7 min",
      image: "https://images.unsplash.com/photo-1575167730400-dad23e0a30a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxMHx8Z25vbWUlMjBnYXJkZW4lMjBlbGZ8ZW58MXx8fHwxNzc5ODkyMTM5fDA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      slug: "ranking-domow",
      title: "Ranking najbardziej przyjaznych domów dla skrzatów 2026",
      excerpt:
        "Opublikowaliśmy coroczny ranking gospodarstw domowych oferujących najlepsze warunki pracy. Na pierwszym miejscu znalazł się dom rodziny Kowalskich z Krakowa.",
      category: "Raporty",
      date: "5 maja 2026",
      readTime: "10 min",
      image: "https://images.unsplash.com/photo-1563115843-274560e241c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxnbm9tZSUyMGdhcmRlbiUyMGVsZnxlbnwxfHx8fDE3Nzk4OTIxMzl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      slug: "szkolenie-skarpety",
      title: "Rekordowa frekwencja na szkoleniu z odzyskiwania skarpet",
      excerpt:
        "W ostatnim szkoleniu wzięło udział 150 skrzatów z całego kraju. Uczestnicy nauczyli się najnowszych technik katalogowania i przechowywania skarpet.",
      category: "Szkolenia",
      date: "1 maja 2026",
      readTime: "4 min",
      image: "https://images.unsplash.com/photo-1509409836982-c0d71b087fd4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxnbm9tZSUyMGdhcmRlbiUyMGVsZnxlbnwxfHx8fDE3Nzk4OTIxMzl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      slug: "nowa-infolinia",
      title: "Uruchomiliśmy całodobową infolinię dla ofiar przemocy",
      excerpt:
        "Od dziś każdy skrzat może zadzwonić pod numer +48 123 456 789 i uzyskać pomoc w przypadku doświadczania przemocy w miejscu pracy.",
      category: "Ogłoszenia",
      date: "28 kwietnia 2026",
      readTime: "3 min",
      image: "https://images.unsplash.com/photo-1517968999727-292e5049d12a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxnbm9tZSUyMGdhcmRlbiUyMGVsZnxlbnwxfHx8fDE3Nzk4OTIxMzl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      slug: "strajk-generalny",
      title: "Zapowiedź strajku generalnego na czerwiec",
      excerpt:
        "Jeśli Ministerstwo Magii nie podejmie konkretnych działań, ZZSD zapowiada ogólnokrajowy strajk skrzatów domowych na 15 czerwca.",
      category: "Protesty",
      date: "25 kwietnia 2026",
      readTime: "6 min",
      image: "https://images.unsplash.com/photo-1762282680375-991ccf1af10c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxnbm9tZSUyMGdhcmRlbiUyMGVsZnxlbnwxfHx8fDE3Nzk4OTIxMzl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    },
  ];

  const filteredArticles = articles.filter((article) => {
    const matchesSearch =
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = category === "all" || article.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-br from-emerald-100 via-green-50 to-emerald-50 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Badge className="bg-emerald-600 text-white hover:bg-emerald-700 mb-4">
            Aktualności
          </Badge>
          <h1 className="text-4xl sm:text-5xl font-bold text-emerald-900 mb-6">
            Wiadomości Związku Zawodowego Skrzatów Domowych
          </h1>
          <p className="text-xl text-emerald-800 leading-relaxed">
            Bądź na bieżąco z najnowszymi wydarzeniami ze świata skrzatów domowych
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 bg-white border-b border-emerald-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-neutral-400" />
              <Input
                placeholder="Szukaj artykułów..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="size-4 text-neutral-600" />
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Kategoria" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Wszystkie</SelectItem>
                  <SelectItem value="Protesty">Protesty</SelectItem>
                  <SelectItem value="Polityka">Polityka</SelectItem>
                  <SelectItem value="Raporty">Raporty</SelectItem>
                  <SelectItem value="Szkolenia">Szkolenia</SelectItem>
                  <SelectItem value="Ogłoszenia">Ogłoszenia</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </section>

      {/* Articles */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredArticles.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-neutral-600">Nie znaleziono artykułów pasujących do kryteriów.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredArticles.map((article, index) => (
                <Card
                  key={index}
                  className="group hover:shadow-xl transition-all duration-300 flex flex-col border-2 border-emerald-200 hover:border-emerald-400"
                >
                  <div className="aspect-video overflow-hidden rounded-t-lg">
                    <ImageWithFallback
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <CardHeader className="flex-1">
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <Badge className="bg-emerald-600 text-white">{article.category}</Badge>
                      <div className="flex items-center gap-1 text-sm text-emerald-600">
                        <Calendar className="size-3" />
                        <span>{article.date}</span>
                      </div>
                      <div className="flex items-center gap-1 text-sm text-emerald-600">
                        <Clock className="size-3" />
                        <span>{article.readTime}</span>
                      </div>
                    </div>
                    <CardTitle className="text-xl text-emerald-900 group-hover:text-emerald-700 transition-colors">
                      {article.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-emerald-700 mb-4 line-clamp-3">{article.excerpt}</p>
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
          )}

          {/* Pagination placeholder */}
          {filteredArticles.length > 0 && (
            <div className="flex justify-center gap-2 mt-12">
              <Button variant="outline" disabled>
                Poprzednia
              </Button>
              <Button variant="outline" className="bg-emerald-700 text-white hover:bg-emerald-800">
                1
              </Button>
              <Button variant="outline">2</Button>
              <Button variant="outline">3</Button>
              <Button variant="outline">Następna</Button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
