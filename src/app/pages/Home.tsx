import { Header } from "../components/Header";
import { NotificationBar } from "../components/NotificationBar";
import { Hero } from "../components/Hero";
import { ServicesGrid } from "../components/ServicesGrid";
import { Footer } from "../components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <NotificationBar />
      <Header />
      <main className="flex-1">
        <Hero />
        <ServicesGrid />
      </main>
      <Footer />
    </div>
  );
}
