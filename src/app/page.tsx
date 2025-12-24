import { NavBar } from "@/components/NavBar";
import { Hero } from "@/components/Hero";
import { SupportHighlights } from "@/components/SupportHighlights";
import { QuestionDeck } from "@/components/QuestionDeck";
import { GuideGallery } from "@/components/GuideGallery";
import { CheckInGrid } from "@/components/CheckInGrid";
import { AffirmationCarousel } from "@/components/AffirmationCarousel";
import { DownloadBanner } from "@/components/DownloadBanner";
import { Footer } from "@/components/Footer";
import { CoachChat } from "@/features/chat/CoachChat";

export default function Home() {
  return (
    <main className="relative">
      <div className="absolute inset-x-0 top-0 z-0 flex justify-center px-6 pt-6">
        <NavBar />
      </div>
      <div className="relative z-10 mx-auto flex max-w-6xl flex-col gap-12 px-6 pb-16 pt-32">
        <Hero />
        <SupportHighlights />
        <div id="questions">
          <QuestionDeck />
        </div>
        <div id="guides" className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-stretch">
          <GuideGallery />
          <div id="chat" className="h-full">
            <CoachChat />
          </div>
        </div>
        <div id="emotions" className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <CheckInGrid />
          <AffirmationCarousel />
        </div>
        <DownloadBanner />
      </div>
      <div className="px-6">
        <Footer />
      </div>
    </main>
  );
}
