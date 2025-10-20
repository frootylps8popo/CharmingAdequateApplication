import { useState, useRef, useEffect } from "react";
import { Play, Pause, Volume2, VolumeX, Music } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import type { MusicTrack } from "@shared/schema";

interface MusicPlayerProps {
  tracks: MusicTrack[];
}

export function MusicPlayer({ tracks }: MusicPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [currentTrack] = useState(0);
  const [hasAudioError, setHasAudioError] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const { toast } = useToast();

  const track = tracks[currentTrack];

  const togglePlay = () => {
    if (hasAudioError) {
      toast({
        title: "Audio playback error",
        description: "Unable to play the audio file. Please check that the file is valid and properly formatted.",
        variant: "default",
      });
      return;
    }
    
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch((error) => {
          console.log("Audio playback prevented:", error);
          setHasAudioError(true);
          toast({
            title: "Audio playback error",
            description: "Unable to play the audio file. Please check that the file is valid and properly formatted.",
            variant: "default",
          });
        });
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleEnded = () => setIsPlaying(false);
    const handleError = () => {
      setHasAudioError(true);
      setIsPlaying(false);
    };
    
    audio.addEventListener("ended", handleEnded);
    audio.addEventListener("error", handleError);

    // Start muted to bypass autoplay restrictions
    audio.muted = true;
    audio.play().then(() => {
      setIsPlaying(true);
      // Unmute after a brief delay
      setTimeout(() => {
        audio.muted = false;
        setIsMuted(false);
      }, 100);
    }).catch(() => {
      // Autoplay prevented
      setIsPlaying(false);
      setIsMuted(false);
    });

    return () => {
      audio.removeEventListener("ended", handleEnded);
      audio.removeEventListener("error", handleError);
    };
  }, []);

  return (
    <>
      <audio ref={audioRef} src={track.url} loop autoPlay muted />
      
      <div className="fixed bottom-6 right-6 z-50">
        <div 
          className="bg-card/80 backdrop-blur-lg rounded-2xl p-4 flex items-center gap-3"
          style={{ boxShadow: 'var(--shadow-xl)' }}
        >
          <Button
            size="icon"
            variant="ghost"
            onClick={togglePlay}
            className="h-10 w-10"
            data-testid="button-play-pause"
            aria-label={isPlaying ? "Pause music" : "Play music"}
            disabled={hasAudioError}
          >
            {hasAudioError ? (
              <Music className="h-5 w-5 opacity-50" />
            ) : isPlaying ? (
              <Pause className="h-5 w-5" />
            ) : (
              <Play className="h-5 w-5" />
            )}
          </Button>

          {track && (
            <div className="hidden sm:block">
              <p className="text-sm font-medium text-foreground" data-testid="text-track-title">
                {track.title}
              </p>
              <p className="text-xs text-muted-foreground" data-testid="text-track-artist">
                {track.artist}
              </p>
            </div>
          )}

          <Button
            size="icon"
            variant="ghost"
            onClick={toggleMute}
            className="h-10 w-10"
            data-testid="button-mute"
            aria-label={isMuted ? "Unmute music" : "Mute music"}
            disabled={hasAudioError}
          >
            {isMuted ? (
              <VolumeX className="h-5 w-5" />
            ) : (
              <Volume2 className="h-5 w-5" />
            )}
          </Button>
        </div>
      </div>
    </>
  );
}
