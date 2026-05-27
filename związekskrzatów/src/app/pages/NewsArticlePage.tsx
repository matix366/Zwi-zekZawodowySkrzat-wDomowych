import { Link, useParams } from "react-router";
import { Calendar, Clock, ArrowLeft, Share2 } from "lucide-react";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Separator } from "../components/ui/separator";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function NewsArticlePage() {
  const { slug } = useParams();

  // Mock article data - in a real app, this would come from an API or CMS
  const article = {
    title: "Protest pod Pralnią Centralną zakończony sukcesem",
    category: "Protesty",
    date: "15 maja 2026",
    author: "Redakcja ZZSD",
    readTime: "5 min",
    image: "https://images.unsplash.com/photo-1775664595114-bdd3a867179f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw5fHxnbm9tZSUyMGdhcmRlbiUyMGVsZnxlbnwxfHx8fDE3Nzk4OTIxMzl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    content: `
      <h2>Historyczne osiągnięcie dla ruchu skrzatów</h2>
      <p>We wtorek, 14 maja, ponad 500 skrzatów domowych zgromadziło się przed główną Pralnią Centralną miasta, domagając się lepszych warunków pracy. Protest trwał 6 godzin i zakończył się sukcesem - właściciele pralni zgodzili się na wszystkie nasze postulaty.</p>

      <h2>Główne żądania protestujących</h2>
      <p>Skrzaty domagały się:</p>
      <ul>
        <li>Skrócenia czasu pracy do 8 godzin dziennie</li>
        <li>Wprowadzenia płatnych nadgodzin</li>
        <li>Dostępu do przerw na posiłek</li>
        <li>Poprawy warunków sanitarnych</li>
        <li>Zakończenia praktyk przemocy słownej</li>
      </ul>

      <h2>Osiągnięte porozumienie</h2>
      <p>Po intensywnych negocjacjach, zarząd pralni zgodził się na:</p>
      <ul>
        <li>Ograniczenie czasu pracy do maksymalnie 10 godzin dziennie (krok w dobrym kierunku)</li>
        <li>50% dodatek za nadgodziny</li>
        <li>Dwie 15-minutowe przerwy dziennie</li>
        <li>Remont i modernizację pomieszczeń socjalnych</li>
        <li>Przeprowadzenie szkoleń antyprzemocowych dla kadry zarządzającej</li>
      </ul>

      <blockquote>"To dopiero początek. Pokazaliśmy, że razem jesteśmy silni i możemy wywalczyć zmianę." - Skrzyp Bystry, Przewodniczący ZZSD</blockquote>

      <h2>Co dalej?</h2>
      <p>To pierwsze tak duże osiągnięcie ZZSD w negocjacjach z pracodawcami. Planujemy teraz wykorzystać ten sukces jako precedens w rozmowach z innymi zakładami pracy.</p>
      <p>W czerwcu planujemy serię protestów przed największymi pracodawcami w kraju. Jeśli chcesz się zaangażować, skontaktuj się z lokalnym oddziałem ZZSD.</p>
    `,
  };

  const relatedArticles = [
    {
      slug: "strajk-generalny",
      title: "Zapowiedź strajku generalnego na czerwiec",
      category: "Protesty",
      image: "https://images.unsplash.com/photo-1762282680375-991ccf1af10c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxnbm9tZSUyMGdhcmRlbiUyMGVsZnxlbnwxfHx8fDE3Nzk4OTIxMzl8MA&ixlib=rb-4.1.0&q=80&w=400",
    },
    {
      slug: "negocjacje-z-czarodziejami",
      title: "Negocjacje z Ministerstwem Magii przynoszą efekty",
      category: "Polityka",
      image: "https://images.unsplash.com/photo-1575167730400-dad23e0a30a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxMHx8Z25vbWUlMjBnYXJkZW4lMjBlbGZ8ZW58MXx8fHwxNzc5ODkyMTM5fDA&ixlib=rb-4.1.0&q=80&w=400",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Back Button */}
      <div className="border-b border-emerald-200 bg-emerald-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Button asChild variant="ghost" size="sm" className="text-emerald-700 hover:bg-emerald-100">
            <Link to="/aktualnosci">
              <ArrowLeft className="mr-2 size-4" />
              Wróć do aktualności
            </Link>
          </Button>
        </div>
      </div>

      {/* Article Header */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="aspect-video rounded-2xl overflow-hidden mb-8 border-4 border-emerald-200 shadow-xl">
          <ImageWithFallback
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="space-y-6">
          <div className="flex items-center gap-2 flex-wrap">
            <Badge className="bg-emerald-600 text-white">{article.category}</Badge>
            <div className="flex items-center gap-1 text-sm text-emerald-700">
              <Calendar className="size-4" />
              <span>{article.date}</span>
            </div>
            <div className="flex items-center gap-1 text-sm text-emerald-700">
              <Clock className="size-4" />
              <span>{article.readTime}</span>
            </div>
            <span className="text-sm text-emerald-700">Autor: {article.author}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-bold text-emerald-900 leading-tight">
            {article.title}
          </h1>

          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="border-2 border-emerald-600 text-emerald-700 hover:bg-emerald-50">
              <Share2 className="mr-2 size-4" />
              Udostępnij
            </Button>
          </div>

          <Separator />

          {/* Article Content */}
          <div
            className="prose prose-lg prose-emerald max-w-none"
            dangerouslySetInnerHTML={{ __html: article.content }}
            style={{
              lineHeight: "1.8",
            }}
          />

          <Separator className="my-12" />

          {/* Related Articles */}
          <div>
            <h2 className="text-2xl font-bold text-emerald-900 mb-6">Powiązane artykuły</h2>
            <div className="grid sm:grid-cols-2 gap-6">
              {relatedArticles.map((related, index) => (
                <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-2 border-emerald-200 hover:border-emerald-400 overflow-hidden">
                  <div className="aspect-video overflow-hidden">
                    <ImageWithFallback
                      src={related.image}
                      alt={related.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <CardHeader>
                    <Badge className="w-fit mb-2 bg-emerald-600 text-white">
                      {related.category}
                    </Badge>
                    <CardTitle className="text-lg text-emerald-900">
                      <Link
                        to={`/aktualnosci/${related.slug}`}
                        className="hover:text-emerald-700 transition-colors"
                      >
                        {related.title}
                      </Link>
                    </CardTitle>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
