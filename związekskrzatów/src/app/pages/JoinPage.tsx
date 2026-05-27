import { useForm } from "react-hook-form";
import { Shield, Users, BookOpen, CreditCard, Heart, Star, ExternalLink } from "lucide-react";
import { Link } from "react-router";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Checkbox } from "../components/ui/checkbox";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { toast } from "sonner";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { api } from "../../utils/api";
import { useState } from "react";

type FormData = {
  name: string;
  email: string;
  housing: string;
  socks: string;
  experience: string;
  specialization: string;
  terms: boolean;
};

export function JoinPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    reset,
  } = useForm<FormData>();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    try {
      await api.applications.create(data);

      toast.success(
        "Zgłoszenie zostało wysłane pomyślnie! Skontaktujemy się z Tobą w ciągu 2-3 dni roboczych.",
        {
          duration: 6000,
          description: "Możesz sprawdzić status zgłoszenia w Panelu Członka",
          action: {
            label: "Zobacz panel",
            onClick: () => window.location.href = "/panel",
          },
        }
      );

      reset();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      console.error("Błąd podczas wysyłania zgłoszenia:", error);
      toast.error(
        "Wystąpił błąd podczas wysyłania zgłoszenia. Spróbuj ponownie.",
        {
          duration: 5000,
          description: error instanceof Error ? error.message : "Nieznany błąd",
        }
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-br from-emerald-100 via-green-50 to-emerald-50 py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <Badge className="bg-emerald-600 text-white hover:bg-emerald-700 mb-4">
                Dołącz do nas
              </Badge>
              <h1 className="text-4xl sm:text-5xl font-bold text-emerald-900 mb-6">
                Zostań członkiem Związku Zawodowego Skrzatów Domowych
              </h1>
              <p className="text-xl text-emerald-800 leading-relaxed">
                Wypełnij formularz i dołącz do największej społeczności skrzatów domowych walczących o
                swoje prawa
              </p>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-3xl overflow-hidden border-4 border-emerald-300 shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1509409836982-c0d71b087fd4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxnbm9tZSUyMGdhcmRlbiUyMGVsZnxlbnwxfHx8fDE3Nzk4OTIxMzl8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Dołącz do związku"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Formularz rekrutacyjny</CardTitle>
                <p className="text-sm text-neutral-600 mt-2">
                  Wypełnij wszystkie wymagane pola (*). Skontaktujemy się z Tobą w ciągu 2-3 dni
                  roboczych.
                </p>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Imię skrzata *</Label>
                    <Input
                      id="name"
                      {...register("name", { required: "Pole wymagane" })}
                      placeholder="np. Skrzyp Bystry"
                    />
                    {errors.name && (
                      <p className="text-sm text-red-600">{errors.name.message}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email kontaktowy *</Label>
                    <Input
                      id="email"
                      type="email"
                      {...register("email", {
                        required: "Pole wymagane",
                        pattern: {
                          value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                          message: "Nieprawidłowy adres email",
                        },
                      })}
                      placeholder="skrzat@przyklad.mag"
                    />
                    {errors.email && (
                      <p className="text-sm text-red-600">{errors.email.message}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="housing">Typ zamieszkania *</Label>
                    <Select
                      onValueChange={(value) => setValue("housing", value, { shouldValidate: true })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Wybierz typ zamieszkania" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="house">Dom jednorodzinny</SelectItem>
                        <SelectItem value="apartment">Mieszkanie</SelectItem>
                        <SelectItem value="manor">Dworek magiczny</SelectItem>
                        <SelectItem value="castle">Zamek</SelectItem>
                        <SelectItem value="cottage">Chatka</SelectItem>
                      </SelectContent>
                    </Select>
                    <input
                      type="hidden"
                      {...register("housing", { required: "Pole wymagane" })}
                    />
                    {errors.housing && (
                      <p className="text-sm text-red-600">{errors.housing.message}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="socks">Liczba odzyskanych skarpet (ostatni rok)</Label>
                    <Input
                      id="socks"
                      type="number"
                      {...register("socks")}
                      placeholder="0"
                      min="0"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="experience">Doświadczenie domowe (w latach)</Label>
                    <Input
                      id="experience"
                      type="number"
                      {...register("experience")}
                      placeholder="0"
                      min="0"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="specialization">Specjalizacja *</Label>
                    <Select
                      onValueChange={(value) =>
                        setValue("specialization", value, { shouldValidate: true })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Wybierz specjalizację" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="laundry">Pralnictwo</SelectItem>
                        <SelectItem value="cooking">Gotowanie</SelectItem>
                        <SelectItem value="cleaning">Sprzątanie</SelectItem>
                        <SelectItem value="gardening">Ogrodnictwo</SelectItem>
                        <SelectItem value="childcare">Opieka nad dziećmi</SelectItem>
                        <SelectItem value="general">Ogólne obowiązki</SelectItem>
                      </SelectContent>
                    </Select>
                    <input
                      type="hidden"
                      {...register("specialization", { required: "Pole wymagane" })}
                    />
                    {errors.specialization && (
                      <p className="text-sm text-red-600">{errors.specialization.message}</p>
                    )}
                  </div>

                  <div className="space-y-2 pt-4">
                    <div className="flex items-start gap-2">
                      <Checkbox
                        id="terms"
                        onCheckedChange={(checked) =>
                          setValue("terms", checked === true, { shouldValidate: true })
                        }
                      />
                      <Label htmlFor="terms" className="text-sm leading-relaxed cursor-pointer">
                        Akceptuję regulamin ZZSD i wyrażam zgodę na przetwarzanie moich danych
                        osobowych w celach rekrutacyjnych *
                      </Label>
                    </div>
                    <input type="hidden" {...register("terms", { required: "Musisz zaakceptować regulamin" })} />
                    {errors.terms && (
                      <p className="text-sm text-red-600">{errors.terms.message}</p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-emerald-700 hover:bg-emerald-800"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Wysyłanie..." : "Wyślij zgłoszenie"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Benefits */}
          <div className="space-y-6">
            {/* Gnome Image */}
            <div className="rounded-2xl overflow-hidden border-4 border-emerald-200 shadow-xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1563115843-274560e241c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxnbm9tZSUyMGdhcmRlbiUyMGVsZnxlbnwxfHx8fDE3Nzk4OTIxMzl8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Skrzat domowy"
                className="w-full aspect-square object-cover"
              />
            </div>

            <Card className="border-emerald-200">
              <CardHeader>
                <CardTitle className="text-xl">Korzyści członkowskie</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  {
                    icon: <Shield className="size-5" />,
                    title: "Ochrona prawna",
                    description: "Bezpłatne wsparcie prawne w sporach pracowniczych",
                  },
                  {
                    icon: <Users className="size-5" />,
                    title: "Społeczność",
                    description: "Dostęp do sieci wsparcia i grup lokalnych",
                  },
                  {
                    icon: <BookOpen className="size-5" />,
                    title: "Szkolenia",
                    description: "Bezpłatne kursy z odzyskiwania skarpet i BHP",
                  },
                  {
                    icon: <CreditCard className="size-5" />,
                    title: "Karta członkowska",
                    description: "Oficjalny dokument potwierdzający członkostwo",
                  },
                  {
                    icon: <Heart className="size-5" />,
                    title: "Pomoc socjalna",
                    description: "Wsparcie w trudnych sytuacjach życiowych",
                  },
                ].map((benefit, index) => (
                  <div key={index} className="flex gap-3">
                    <div className="size-10 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                      {benefit.icon}
                    </div>
                    <div>
                      <div className="font-semibold text-emerald-950">{benefit.title}</div>
                      <p className="text-sm text-neutral-600">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Testimonials */}
        <section className="mt-20">
          <h2 className="text-3xl font-bold text-emerald-950 mb-8 text-center">
            Co mówią nasi członkowie?
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Miłka Ciepła",
                role: "Członek od 2 lat",
                text: "Dzięki ZZSD w końcu mam prawdziwy urlop. Po 15 latach pracy pierwszy raz pojechałam nad morze!",
                rating: 5,
                image: "https://images.unsplash.com/photo-1716148780072-a1480e80d6d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw3fHxnbm9tZSUyMGdhcmRlbiUyMGVsZnxlbnwxfHx8fDE3Nzk4OTIxMzl8MA&ixlib=rb-4.1.0&q=80&w=400",
              },
              {
                name: "Zgrzyt Odważny",
                role: "Członek od 3 lat",
                text: "Gdy właściciel rzucił w mnie kapciem, związek pomógł mi w sprawie sądowej. Teraz mam godne warunki pracy.",
                rating: 5,
                image: "https://images.unsplash.com/photo-1763363838771-04d5927b3fbf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxmYW50YXN5JTIwZHdhcmYlMjBjaGFyYWN0ZXJ8ZW58MXx8fHwxNzc5ODkyMTQwfDA&ixlib=rb-4.1.0&q=80&w=400",
              },
              {
                name: "Szuwarek Zwinny",
                role: "Członek od 1 roku",
                text: "Kursy z odzyskiwania skarpet zmieniły moje podejście do pracy. Teraz jestem prawdziwym profesjonalistą!",
                rating: 5,
                image: "https://images.unsplash.com/photo-1587256961522-9baaa5a730da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnbm9tZSUyMGdhcmRlbiUyMGVsZnxlbnwxfHx8fDE3Nzk4OTIxMzl8MA&ixlib=rb-4.1.0&q=80&w=400",
              },
            ].map((testimonial, index) => (
              <Card key={index} className="hover:shadow-xl transition-all duration-300 border-2 border-emerald-200">
                <CardHeader>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="size-16 rounded-full overflow-hidden border-3 border-emerald-300 shadow-md">
                      <ImageWithFallback
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <CardTitle className="text-lg text-emerald-900">{testimonial.name}</CardTitle>
                      <p className="text-sm text-emerald-700">{testimonial.role}</p>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="size-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-emerald-800 italic">"{testimonial.text}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
