import { AskDabbuButton } from "@/components/AskDabbuButton";
import { Layout } from "@/components/Layout";
import { useRoute } from "@/lib/routes";
import { ContactPage } from "@/pages/ContactPage";
import { DabbuPage } from "@/pages/DabbuPage";
import { FestivalsPage } from "@/pages/FestivalsPage";
import { HomePage } from "@/pages/HomePage";
import { KitchenPage } from "@/pages/KitchenPage";
import { MenuPage } from "@/pages/MenuPage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { OwnerPage } from "@/pages/OwnerPage";
import { PromisesPage } from "@/pages/PromisesPage";
import { WeekendPage } from "@/pages/WeekendPage";
import { useEffect } from "react";

export default function App() {
  const route = useRoute();

  useEffect(() => {
    document.title =
      route.key === "home"
        ? "Annapatram · अन्नपात्रम् — Not just another tiffin"
        : `${route.title} · Annapatram`;
  }, [route.key, route.title]);

  return (
    <Layout>
      {route.key === "home" && <HomePage />}
      {route.key === "menu" && <MenuPage />}
      {route.key === "promises" && <PromisesPage />}
      {route.key === "weekend" && <WeekendPage />}
      {route.key === "festivals" && <FestivalsPage />}
      {route.key === "meet-dabbu" && <DabbuPage />}
      {route.key === "kitchen" && <KitchenPage />}
      {route.key === "contact" && <ContactPage />}
      {route.key === "owner" && <OwnerPage />}
      {route.key === "not-found" && <NotFoundPage />}
      <AskDabbuButton />
    </Layout>
  );
}
