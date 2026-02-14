import { useState } from "react";
import PasswordVault from "@/components/PasswordVault";
import HeroSection from "@/components/HeroSection";
import LetterSection from "@/components/LetterSection";
import TimelineSection from "@/components/TimelineSection";
import GallerySection from "@/components/GallerySection";
import BucketListSection from "@/components/BucketListSection";
import FinalProposal from "@/components/FinalProposal";
import ValentineFooter from "@/components/ValentineFooter";
import MusicButton from "@/components/MusicButton";

const Index = () => {
  const [unlocked, setUnlocked] = useState(false);

  if (!unlocked) {
    return <PasswordVault onUnlock={() => setUnlocked(true)} />;
  }

  return (
    <div className="bg-background min-h-screen animate-fade-in">
      <MusicButton />
      <HeroSection />
      <LetterSection />
      <TimelineSection />
      <GallerySection />
      <BucketListSection />
      <FinalProposal />
      <ValentineFooter />
    </div>
  );
};

export default Index;
