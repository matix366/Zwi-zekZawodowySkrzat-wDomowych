import { useForm } from "react-hook-form";
import { MapPin, Mail, Phone, Clock } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { toast } from "sonner";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { api } from "../../utils/api";
import { useState } from "react";

type ContactFormData = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export function ContactPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    try {
      await api.messages.create(data);

      toast.success(
        "Wiadomość została wysłana pomyślnie! Odpowiemy na podany adres email w ciągu 24 godzin.",
        {
          duration: 6000,
          description: "Historia wiadomości dostępna w Panelu Członka",
          action: {
            label: "Zobacz panel",
            onClick: () => window.location.href = "/panel",
          },
        }
      );

      reset();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      console.error("Błąd podczas wysyłania wiadomości:", error);
      toast.error(
        "Wystąpił błąd podczas wysyłania wiadomości. Spróbuj ponownie.",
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
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Badge className="bg-emerald-600 text-white hover:bg-emerald-700 mb-4">
            Kontakt
          </Badge>
          <h1 className="text-4xl sm:text-5xl font-bold text-emerald-900 mb-6">
            Skontaktuj się z nami
          </h1>
          <p className="text-xl text-emerald-800 leading-relaxed">
            Masz pytania? Potrzebujesz pomocy? Jesteśmy tutaj dla Ciebie
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Formularz kontaktowy</CardTitle>
                <p className="text-sm text-neutral-600 mt-2">
                  Pola oznaczone * są wymagane. Odpowiemy w ciągu 24 godzin.
                </p>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Imię i nazwisko *</Label>
                    <Input
                      id="name"
                      {...register("name", { required: "Pole wymagane" })}
                      placeholder="Jan Kowalski"
                    />
                    {errors.name && (
                      <p className="text-sm text-red-600">{errors.name.message}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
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
                      placeholder="jan@przyklad.pl"
                    />
                    {errors.email && (
                      <p className="text-sm text-red-600">{errors.email.message}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject">Temat *</Label>
                    <Input
                      id="subject"
                      {...register("subject", { required: "Pole wymagane" })}
                      placeholder="W jakiej sprawie się kontaktujesz?"
                    />
                    {errors.subject && (
                      <p className="text-sm text-red-600">{errors.subject.message}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Wiadomość *</Label>
                    <Textarea
                      id="message"
                      {...register("message", { required: "Pole wymagane" })}
                      placeholder="Opisz swoją sprawę..."
                      rows={6}
                    />
                    {errors.message && (
                      <p className="text-sm text-red-600">{errors.message.message}</p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-emerald-700 hover:bg-emerald-800 text-white shadow-lg"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Wysyłanie..." : "Wyślij wiadomość"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <Card className="border-2 border-emerald-200">
              <CardHeader>
                <CardTitle className="text-xl">Dane kontaktowe</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex gap-4">
                  <div className="size-12 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                    <MapPin className="size-5" />
                  </div>
                  <div>
                    <div className="font-semibold text-emerald-950 mb-1">Adres</div>
                    <p className="text-sm text-neutral-600">
                      ul. Skarpetowa 13
                      <br />
                      00-001 Magiczny Las
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="size-12 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                    <Mail className="size-5" />
                  </div>
                  <div>
                    <div className="font-semibold text-emerald-950 mb-1">Email</div>
                    <a
                      href="mailto:kontakt@zzsd.mag"
                      className="text-sm text-emerald-600 hover:text-emerald-700"
                    >
                      kontakt@zzsd.mag
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="size-12 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                    <Phone className="size-5" />
                  </div>
                  <div>
                    <div className="font-semibold text-emerald-950 mb-1">Telefon</div>
                    <a
                      href="tel:+48123456789"
                      className="text-sm text-emerald-600 hover:text-emerald-700"
                    >
                      +48 123 456 789
                    </a>
                    <p className="text-xs text-neutral-500 mt-1">Infolinia całodobowa</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="size-12 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                    <Clock className="size-5" />
                  </div>
                  <div>
                    <div className="font-semibold text-emerald-950 mb-1">Godziny działania</div>
                    <p className="text-sm text-neutral-600">
                      Pon - Pt: 8:00 - 18:00
                      <br />
                      Sob: 10:00 - 14:00
                      <br />
                      Niedz: Zamknięte
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-emerald-100 to-green-100 border-2 border-emerald-400">
              <CardHeader>
                <CardTitle className="text-lg text-emerald-900">Pilna pomoc?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-emerald-800 mb-4">
                  Jeśli doświadczasz przemocy lub potrzebujesz natychmiastowej pomocy prawnej,
                  zadzwoń na naszą całodobową infolinię.
                </p>
                <Button className="w-full bg-red-600 hover:bg-red-700 text-white shadow-lg">
                  <Phone className="mr-2 size-4" />
                  Zadzwoń teraz
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Fantasy Map */}
        <section className="mt-20">
          <Card className="border-2 border-emerald-200">
            <CardHeader>
              <CardTitle className="text-2xl text-emerald-900">Siedziba główna Związku Zawodowego Skrzatów Domowych</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="aspect-video bg-gradient-to-br from-emerald-100 via-green-50 to-emerald-200 rounded-lg flex items-center justify-center relative overflow-hidden border-4 border-emerald-300">
                <div className="absolute inset-0">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1716148780072-a1480e80d6d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw3fHxnbm9tZSUyMGdhcmRlbiUyMGVsZnxlbnwxfHx8fDE3Nzk4OTIxMzl8MA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Siedziba ZZSD"
                    className="w-full h-full object-cover opacity-30"
                  />
                </div>
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-t from-emerald-900/40 to-transparent">
                  <div className="text-center space-y-4 relative z-10">
                    <div className="text-5xl font-bold text-white drop-shadow-2xl">Magiczny Las</div>
                    <div className="text-xl text-emerald-100 drop-shadow-lg">ul. Skarpetowa 13</div>
                    <div className="text-sm text-emerald-200">00-001 Kraina Skrzatów</div>
                  </div>
                </div>
              </div>
              <p className="text-sm text-emerald-700 mt-4 text-center">
                Mapka stylizowana - nasza siedziba znajduje się w sercu Magicznego Lasu, łatwo
                dostępna portalem z głównych miast.
              </p>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}
