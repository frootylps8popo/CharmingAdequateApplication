import { useState } from "react";
import { Slideshow } from "@/components/slideshow";
import { MusicPlayer } from "@/components/music-player";
import type { Slide, MusicTrack } from "@shared/schema";
import image1 from "@assets/stock_images/elegant_vintage_fami_38cc6d01.jpg";
import image2 from "@assets/stock_images/elegant_vintage_fami_50f39695.jpg";
import image3 from "@assets/stock_images/elegant_vintage_fami_9b6c1b8b.jpg";
import image4 from "@assets/stock_images/elegant_vintage_fami_c8c2e354.jpg";
import image5 from "@assets/stock_images/elegant_vintage_fami_9e7929fc.jpg";
import image6 from "@assets/stock_images/elegant_vintage_fami_2c3c022e.jpg";
import image7 from "@assets/stock_images/elegant_vintage_fami_35a9cec0.jpg";
import image8 from "@assets/stock_images/elegant_vintage_fami_66dd2190.jpg";

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Birthday slideshow data - users can customize these
  const slides: Slide[] = [
    {
      id: 1,
      imageUrl: image1,
      title: "Happy Birthday Dad!",
      paragraph: "Today we celebrate you - a man who has given us so much love, wisdom, and joy. Your strength and kindness have shaped our lives in countless beautiful ways.",
      caption: "A lifetime of memories"
    },
    {
      id: 2,
      imageUrl: image2,
      title: "Your Guiding Light",
      paragraph: "Through every challenge and triumph, you've been our rock. Your unwavering support and gentle guidance have helped us become who we are today.",
      caption: "Always there for us"
    },
    {
      id: 3,
      imageUrl: image3,
      title: "Cherished Moments",
      paragraph: "From early morning breakfasts to late-night conversations, every moment with you is a treasure. Your laughter fills our home with warmth and happiness.",
      caption: "Making memories together"
    },
    {
      id: 4,
      imageUrl: image4,
      title: "A Life Well Lived",
      paragraph: "Your dedication to family, your passion for life, and your generous heart inspire us every day. You've shown us what it means to live with purpose and love.",
      caption: "Living with purpose"
    },
    {
      id: 5,
      imageUrl: image5,
      title: "Wisdom & Grace",
      paragraph: "Your words of wisdom echo in our minds, guiding our decisions and shaping our values. Thank you for being our teacher, mentor, and friend.",
      caption: "Words to live by"
    },
    {
      id: 6,
      imageUrl: image6,
      title: "Endless Adventures",
      paragraph: "Every adventure with you is unforgettable. Whether exploring new places or enjoying quiet moments at home, you make every experience special.",
      caption: "Adventures together"
    },
    {
      id: 7,
      imageUrl: image7,
      title: "Your Legacy",
      paragraph: "The love and values you've instilled in us will echo through generations. Your legacy is not just in what you've accomplished, but in the hearts you've touched.",
      caption: "A lasting impact"
    },
    {
      id: 8,
      imageUrl: image8,
      title: "Here's to You",
      paragraph: "On this special day, we celebrate everything you are and all that you mean to us. May this year bring you as much joy as you've given to everyone around you. We love you, Dad!",
      caption: "With all our love"
    }
  ];

  // Music tracks - A silent placeholder is included
  // Replace public/music/birthday-song.mp3 with your preferred birthday song
  // Music will attempt to autoplay (may be blocked by browser)
  const musicTracks: MusicTrack[] = [
    {
      id: 1,
      title: "Birthday Music",
      artist: "Replace with your song",
      url: "/music/birthday-song.mp3"
    }
  ];

  return (
    <div className="min-h-screen bg-background overflow-hidden">
      <Slideshow 
        slides={slides}
        currentSlide={currentSlide}
        onSlideChange={setCurrentSlide}
      />
      <MusicPlayer tracks={musicTracks} />
    </div>
  );
}
