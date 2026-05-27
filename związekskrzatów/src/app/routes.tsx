import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { HomePage } from "./pages/HomePage";
import { AboutPage } from "./pages/AboutPage";
import { DemandsPage } from "./pages/DemandsPage";
import { JoinPage } from "./pages/JoinPage";
import { NewsPage } from "./pages/NewsPage";
import { NewsArticlePage } from "./pages/NewsArticlePage";
import { ContactPage } from "./pages/ContactPage";
import { MemberPanelPage } from "./pages/MemberPanelPage";
import { NotFoundPage } from "./pages/NotFoundPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: HomePage },
      { path: "o-nas", Component: AboutPage },
      { path: "postulaty", Component: DemandsPage },
      { path: "dolacz", Component: JoinPage },
      { path: "aktualnosci", Component: NewsPage },
      { path: "aktualnosci/:slug", Component: NewsArticlePage },
      { path: "kontakt", Component: ContactPage },
      { path: "panel", Component: MemberPanelPage },
      { path: "*", Component: NotFoundPage },
    ],
  },
]);
