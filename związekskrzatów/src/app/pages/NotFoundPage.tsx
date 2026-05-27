import { Link } from "react-router";
import { Home, Search } from "lucide-react";
import { Button } from "../components/ui/button";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function NotFoundPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-100 via-green-50 to-emerald-50 flex items-center justify-center px-4">
      <div className="text-center max-w-2xl">
        <div className="mb-8 inline-block">
          <div className="size-48 rounded-full overflow-hidden border-8 border-emerald-300 shadow-2xl">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1587256961522-9baaa5a730da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnbm9tZSUyMGdhcmRlbiUyMGVsZnxlbnwxfHx8fDE3Nzk4OTIxMzl8MA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Zagubiony skrzat"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <h1 className="text-6xl font-bold text-emerald-900 mb-4">404</h1>
        <h2 className="text-3xl font-semibold text-emerald-800 mb-6">
          Ups! Ta skarpetka zaginęła
        </h2>
        <p className="text-lg text-emerald-700 mb-8">
          Strona, której szukasz, nie została odnaleziona. Prawdopodobnie ukryła się w pralce
          razem z twoimi ulubionymi skarpetkami.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg" className="bg-emerald-700 hover:bg-emerald-800 text-white shadow-lg">
            <Link to="/">
              <Home className="mr-2 size-4" />
              Wróć na stronę główną
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-2 border-emerald-600 text-emerald-700 hover:bg-emerald-50">
            <Link to="/aktualnosci">
              <Search className="mr-2 size-4" />
              Przejdź do aktualności
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
