import { useState } from "react";
import { Slideshow } from "@/components/slideshow";
import { MusicPlayer } from "@/components/music-player";
import type { Slide, MusicTrack } from "@shared/schema";
import image1 from "@assets/stock_images/Photo1.jpg";
import image2 from "@assets/stock_images/Photo2.jpg";
import image3 from "@assets/stock_images/Photo3.jpg";
import image4 from "@assets/stock_images/Photo4.jpg";
import image5 from "@assets/stock_images/Photo5.jpg";
import image6 from "@assets/stock_images/Photo6.jpg";
import image7 from "@assets/stock_images/Photo7.jpg";
import image8 from "@assets/stock_images/Photo8.jpg";

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Birthday slideshow data - users can customize these
  const slides: Slide[] = [
    {
      id: 1,
      imageUrl: image1,
      title: "Happy Birthday Dad!! Wohoooo",
      paragraph:"HAPPY BIRTHDAY DAD!!!!! I wish I was there to celebrate with you but nonetheless I hope you enjoy your birthday with the people around you"
    },
    {
      id: 2,
      imageUrl: image2,
      title: "Your spoiled daughter",
      paragraph: "You've always been one to give gifts to me as always, hehe. One day I promise to give you something you'll appreciate spending my own money.",
      caption: "Gift(SOON! or.. later"
    },
    {
      id: 3,
      imageUrl: image3,
      title: "Virtual hug!",
      paragraph: "Hugs and kisses from Snoopy (Me!) to you. Hopefully to your next birthday, I'll be there to celebrate it all with you. I miss you all very much. I miss the gala, the outings, I miss having all of us together. I wish you a great year and an even greater next year!",
      caption: "Virtual kisses!"
    },
    {
      id: 4,
      imageUrl: image4,
      title: "I love you from the moon and back!",
      paragraph: "I love you, dad! I'm thankful to have you and mom as my parents. Wag kayo mag-away I love both of you very much and I wish to be with you guys soon ",
      caption: "Live with love, not hate or judgement"
    },
    {
      id: 5,
      imageUrl: image5,
      title: "Stay healthy!",
      paragraph: "I miss my snack buddy. I miss when we would wake up early and go on your motorbike just to go and eat outside for breakfast. I hope you're staying healthy there and excercising even without me, Do you still remember when we would work out together? hehe.",
      caption: "Don't get hospitalized anymore!"
    },
    {
      id: 6,
      imageUrl: image6,
      title: "Flying there!",
      paragraph: "One more I love you message because I haven't said it to you guys in a while, atleast to you. I always say I love you to mom, never to you. I don't have an answer to why but I am saying it now. and soon enough, you'll hear me say it to you face-to-face, dad!",
      caption: "ILY"
    },
    {
      id: 7,
      imageUrl: image7,
      title: "I LOVE MY DAD",
      paragraph: "I both love you and mom equally, at full and max limit. I hope you never forget that. I really wish I was there to say that to you",
      caption: "Soon"
    },
    {
      id: 8,
      imageUrl: image8,
      title: "Papa bear, Mama bear, Baby bear",
      paragraph: "I'm thankful to have you both as my parents. Don't fight too much, okay? Control your anger and no one hurt each other. I don't want to ever lose both of you. Don't get old too quickly you still are yet to meet your youngest daughter's future wife. Dapat you and mom will be there sa wedding ko sa future so stay strong and healthy for me HEHE",
      caption: "and for one last time... Happy birthday, dad."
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
