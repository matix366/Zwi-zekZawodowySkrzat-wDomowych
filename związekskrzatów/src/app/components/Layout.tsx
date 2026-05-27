import { Outlet } from "react-router";
import { Navigation } from "./Navigation";
import { Footer } from "./Footer";
import { Toaster } from "./ui/sonner";
import { SockEasterEgg } from "./SockEasterEgg";

export function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <Toaster />
      <SockEasterEgg />
    </div>
  );
}
