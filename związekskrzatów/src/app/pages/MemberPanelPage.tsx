import { useState, useEffect } from "react";
import { Link } from "react-router";
import {
  User,
  Award,
  FileText,
  Settings,
  BarChart3,
  Download,
  AlertCircle,
  CheckCircle,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Progress } from "../components/ui/progress";
import { Separator } from "../components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { api } from "../../utils/api";
import { toast } from "sonner";

export function MemberPanelPage() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [applications, setApplications] = useState<any[]>([]);
  const [messages, setMessages] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Mock member data
  const memberData = {
    name: "Skrzyp Bystry",
    id: "ZZSD-2024-001234",
    joinDate: "15 stycznia 2024",
    status: "Aktywny",
    socksRecovered: 387,
    trainingsCompleted: 5,
    violationsReported: 2,
  };

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const [appsResponse, msgsResponse] = await Promise.all([
        api.applications.getAll(),
        api.messages.getAll(),
      ]);
      setApplications(appsResponse.applications || []);
      setMessages(msgsResponse.messages || []);
    } catch (error) {
      console.error("Błąd podczas ładowania danych:", error);
      toast.error("Nie udało się załadować danych");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const clearAllData = async () => {
    if (!confirm("Czy na pewno chcesz usunąć wszystkie zgłoszenia i wiadomości?")) {
      return;
    }

    try {
      const deletePromises = [
        ...applications.map(app => api.applications.delete(app.id)),
        ...messages.map(msg => api.messages.delete(msg.id)),
      ];
      await Promise.all(deletePromises);
      toast.success("Wszystkie dane zostały usunięte");
      await fetchData();
    } catch (error) {
      console.error("Błąd podczas usuwania danych:", error);
      toast.error("Nie udało się usunąć wszystkich danych");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white">
      {/* Header */}
      <div className="bg-gradient-to-br from-emerald-700 via-emerald-800 to-green-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <h1 className="text-3xl font-bold mb-2">Panel Członka</h1>
              <p className="text-emerald-100">Witaj, {memberData.name}!</p>
            </div>
            <div className="flex items-center gap-4">
              <Badge className="bg-white text-emerald-800 hover:bg-white">
                {memberData.status}
              </Badge>
              <div className="text-right text-sm">
                <div className="text-emerald-100">Nr członkowski</div>
                <div className="font-mono font-semibold">{memberData.id}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-8">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="profile">Profil</TabsTrigger>
            <TabsTrigger value="trainings">Szkolenia</TabsTrigger>
            <TabsTrigger value="documents">Dokumenty</TabsTrigger>
            <TabsTrigger value="reports">Zgłoszenia</TabsTrigger>
            <TabsTrigger value="applications">Moje wnioski</TabsTrigger>
          </TabsList>

          {/* Dashboard */}
          <TabsContent value="dashboard" className="space-y-8">
            {/* Stats */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-neutral-600">
                    Odzyskane skarpety
                  </CardTitle>
                  <Award className="size-4 text-amber-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-emerald-900">
                    {memberData.socksRecovered}
                  </div>
                  <p className="text-xs text-neutral-500 mt-1">Od dołączenia do związku</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-neutral-600">
                    Ukończone szkolenia
                  </CardTitle>
                  <BarChart3 className="size-4 text-emerald-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-emerald-900">
                    {memberData.trainingsCompleted}
                  </div>
                  <p className="text-xs text-neutral-500 mt-1">2 kolejne zaplanowane</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-neutral-600">
                    Zgłoszenia
                  </CardTitle>
                  <AlertCircle className="size-4 text-red-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-emerald-900">
                    {memberData.violationsReported}
                  </div>
                  <p className="text-xs text-neutral-500 mt-1">Wszystkie rozpatrzone</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-neutral-600">
                    Członkostwo
                  </CardTitle>
                  <CheckCircle className="size-4 text-emerald-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-emerald-900">Aktywne</div>
                  <p className="text-xs text-neutral-500 mt-1">Od {memberData.joinDate}</p>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <Card className="border-2 border-emerald-200">
              <CardHeader>
                <CardTitle className="text-emerald-900">Szybkie akcje</CardTitle>
              </CardHeader>
              <CardContent className="grid sm:grid-cols-2 gap-4">
                <Button className="bg-emerald-700 hover:bg-emerald-800 text-white shadow-md">
                  <AlertCircle className="mr-2 size-4" />
                  Zgłoś naruszenie praw
                </Button>
                <Button variant="outline" className="border-2 border-emerald-600 text-emerald-700 hover:bg-emerald-50">
                  <Download className="mr-2 size-4" />
                  Pobierz legitymację
                </Button>
                <Button variant="outline" className="border-2 border-emerald-600 text-emerald-700 hover:bg-emerald-50">
                  <FileText className="mr-2 size-4" />
                  Certyfikaty szkoleń
                </Button>
                <Button variant="outline" className="border-2 border-emerald-600 text-emerald-700 hover:bg-emerald-50">
                  <BarChart3 className="mr-2 size-4" />
                  Raporty miesięczne
                </Button>
              </CardContent>
            </Card>

            {/* Upcoming Trainings */}
            <Card>
              <CardHeader>
                <CardTitle>Nadchodzące szkolenia</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-start p-4 bg-emerald-50 rounded-lg">
                  <div>
                    <div className="font-semibold text-emerald-950">
                      Zaawansowane techniki odzyskiwania skarpet
                    </div>
                    <p className="text-sm text-neutral-600 mt-1">1 czerwca 2026, 10:00-14:00</p>
                    <Badge variant="secondary" className="mt-2">
                      Miejsca dostępne
                    </Badge>
                  </div>
                  <Button size="sm">Zapisz się</Button>
                </div>

                <div className="flex justify-between items-start p-4 bg-neutral-50 rounded-lg">
                  <div>
                    <div className="font-semibold text-emerald-950">
                      Prawo pracy dla skrzatów - podstawy
                    </div>
                    <p className="text-sm text-neutral-600 mt-1">8 czerwca 2026, 14:00-16:00</p>
                    <Badge variant="secondary" className="mt-2">
                      Online
                    </Badge>
                  </div>
                  <Button size="sm">Zapisz się</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Profile */}
          <TabsContent value="profile">
            <Card>
              <CardHeader>
                <CardTitle>Dane profilu</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center gap-6">
                  <div className="size-24 rounded-full overflow-hidden border-4 border-emerald-300 shadow-lg">
                    <ImageWithFallback
                      src="https://images.unsplash.com/photo-1762282680375-991ccf1af10c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxnbm9tZSUyMGdhcmRlbiUyMGVsZnxlbnwxfHx8fDE3Nzk4OTIxMzl8MA&ixlib=rb-4.1.0&q=80&w=400"
                      alt={memberData.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-emerald-950">{memberData.name}</h3>
                    <p className="text-neutral-600">{memberData.id}</p>
                    <Badge className="mt-2 bg-emerald-100 text-emerald-800">
                      Członek od {memberData.joinDate}
                    </Badge>
                  </div>
                </div>

                <Separator />

                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <div className="text-sm font-medium text-neutral-600 mb-1">
                      Specjalizacja
                    </div>
                    <div className="text-emerald-950">Pralnictwo i odzyskiwanie skarpet</div>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-neutral-600 mb-1">
                      Typ zamieszkania
                    </div>
                    <div className="text-emerald-950">Dom jednorodzinny</div>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-neutral-600 mb-1">
                      Doświadczenie
                    </div>
                    <div className="text-emerald-950">12 lat</div>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-neutral-600 mb-1">
                      Email
                    </div>
                    <div className="text-emerald-950">skrzyp.bystry@przyklad.mag</div>
                  </div>
                </div>

                <Button variant="outline">
                  <Settings className="mr-2 size-4" />
                  Edytuj profil
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Trainings */}
          <TabsContent value="trainings">
            <Card>
              <CardHeader>
                <CardTitle>Historia szkoleń</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  {
                    title: "Podstawy odzyskiwania skarpet",
                    date: "15 marca 2024",
                    status: "Ukończone",
                  },
                  {
                    title: "BHP w środowisku domowym",
                    date: "22 marca 2024",
                    status: "Ukończone",
                  },
                  {
                    title: "Prawa pracownicze - wprowadzenie",
                    date: "5 kwietnia 2024",
                    status: "Ukończone",
                  },
                  {
                    title: "Komunikacja z pracodawcą",
                    date: "20 kwietnia 2024",
                    status: "Ukończone",
                  },
                  {
                    title: "Pierwsza pomoc dla skrzatów",
                    date: "10 maja 2024",
                    status: "Ukończone",
                  },
                ].map((training, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center p-4 bg-neutral-50 rounded-lg"
                  >
                    <div>
                      <div className="font-semibold text-emerald-950">{training.title}</div>
                      <p className="text-sm text-neutral-600 mt-1">{training.date}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge className="bg-emerald-100 text-emerald-800">
                        {training.status}
                      </Badge>
                      <Button size="sm" variant="outline">
                        <Download className="size-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Documents */}
          <TabsContent value="documents">
            <Card>
              <CardHeader>
                <CardTitle>Dokumenty do pobrania</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  "Legitymacja członkowska ZZSD",
                  "Regulamin związku",
                  "Certyfikaty ukończonych szkoleń",
                  "Raport praw pracowniczych 2026",
                  "Wzór umowy o pracę",
                  "Historia składek",
                ].map((doc, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center p-4 bg-neutral-50 rounded-lg hover:bg-neutral-100 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <FileText className="size-5 text-emerald-600" />
                      <span className="font-medium text-emerald-950">{doc}</span>
                    </div>
                    <Button size="sm" variant="outline">
                      <Download className="mr-2 size-4" />
                      Pobierz
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Reports */}
          <TabsContent value="reports">
            <Card>
              <CardHeader>
                <CardTitle>Twoje zgłoszenia</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-emerald-50 border-l-4 border-emerald-500 rounded-r-lg">
                  <div className="flex justify-between items-start mb-2">
                    <div className="font-semibold text-emerald-950">
                      Naruszenie czasu pracy
                    </div>
                    <Badge className="bg-emerald-600 text-white">Rozwiązane</Badge>
                  </div>
                  <p className="text-sm text-neutral-600 mb-2">
                    Praca powyżej 12 godzin dziennie bez przerw i dodatkowego wynagrodzenia
                  </p>
                  <p className="text-xs text-neutral-500">Zgłoszono: 10 kwietnia 2024</p>
                </div>

                <div className="p-4 bg-emerald-50 border-l-4 border-emerald-500 rounded-r-lg">
                  <div className="flex justify-between items-start mb-2">
                    <div className="font-semibold text-emerald-950">
                      Brak dostępu do posiłków
                    </div>
                    <Badge className="bg-emerald-600 text-white">Rozwiązane</Badge>
                  </div>
                  <p className="text-sm text-neutral-600 mb-2">
                    Odmowa dostępu do kuchni i podstawowych produktów żywnościowych
                  </p>
                  <p className="text-xs text-neutral-500">Zgłoszono: 25 marca 2024</p>
                </div>

                <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
                  <AlertCircle className="mr-2 size-4" />
                  Zgłoś nowe naruszenie
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Applications */}
          <TabsContent value="applications">
            <div className="space-y-6">
              {!isLoading && (applications.length > 0 || messages.length > 0) && (
                <div className="flex justify-end">
                  <Button
                    onClick={clearAllData}
                    variant="outline"
                    size="sm"
                    className="border-red-300 text-red-700 hover:bg-red-50"
                  >
                    Wyczyść wszystkie dane
                  </Button>
                </div>
              )}

              <Card>
                <CardHeader>
                  <CardTitle>Wnioski rekrutacyjne</CardTitle>
                </CardHeader>
                <CardContent>
                  {isLoading ? (
                    <div className="text-center py-8">
                      <p className="text-neutral-600">Ładowanie...</p>
                    </div>
                  ) : applications.length === 0 ? (
                    <div className="text-center py-8 space-y-4">
                      <p className="text-neutral-600">
                        Nie masz jeszcze żadnych wniosków rekrutacyjnych.
                      </p>
                      <Button asChild className="bg-emerald-700 hover:bg-emerald-800">
                        <Link to="/dolacz">Wypełnij formularz rekrutacyjny</Link>
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {applications.map((app: any) => (
                        <div
                          key={app.id}
                          className="p-4 bg-emerald-50 border-l-4 border-emerald-500 rounded-r-lg"
                        >
                          <div className="flex justify-between items-start mb-3">
                            <div>
                              <div className="font-semibold text-emerald-950 mb-1">
                                {app.name}
                              </div>
                              <div className="text-sm text-emerald-700">{app.email}</div>
                            </div>
                            <Badge className="bg-amber-500 text-white">
                              {app.status === "pending" ? "Oczekujące" : "Zatwierdzone"}
                            </Badge>
                          </div>
                          <div className="grid grid-cols-2 gap-2 text-sm text-neutral-700 mb-2">
                            <div>
                              <span className="font-medium">Typ zamieszkania:</span> {app.housing}
                            </div>
                            <div>
                              <span className="font-medium">Specjalizacja:</span>{" "}
                              {app.specialization}
                            </div>
                            <div>
                              <span className="font-medium">Doświadczenie:</span> {app.experience}{" "}
                              lat
                            </div>
                            <div>
                              <span className="font-medium">Odzyskane skarpety:</span> {app.socks}
                            </div>
                          </div>
                          <p className="text-xs text-neutral-500">
                            Data zgłoszenia: {new Date(app.date).toLocaleString("pl-PL")}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Wiadomości kontaktowe</CardTitle>
                </CardHeader>
                <CardContent>
                  {isLoading ? (
                    <div className="text-center py-8">
                      <p className="text-neutral-600">Ładowanie...</p>
                    </div>
                  ) : messages.length === 0 ? (
                    <div className="text-center py-8 space-y-4">
                      <p className="text-neutral-600">
                        Nie wysłałeś jeszcze żadnych wiadomości.
                      </p>
                      <Button asChild variant="outline" className="border-2 border-emerald-600 text-emerald-700 hover:bg-emerald-50">
                        <Link to="/kontakt">Wyślij wiadomość</Link>
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {messages.map((msg: any) => (
                        <div
                          key={msg.id}
                          className="p-4 bg-neutral-50 border-l-4 border-neutral-400 rounded-r-lg"
                        >
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <div className="font-semibold text-emerald-950">{msg.subject}</div>
                              <div className="text-sm text-neutral-600">{msg.name}</div>
                            </div>
                            <Badge variant="outline">
                              {msg.status === "unread" ? "Nieprzeczytane" : "Przeczytane"}
                            </Badge>
                          </div>
                          <p className="text-sm text-neutral-700 mb-2 line-clamp-2">
                            {msg.message}
                          </p>
                          <p className="text-xs text-neutral-500">
                            Data wysłania: {new Date(msg.date).toLocaleString("pl-PL")}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
