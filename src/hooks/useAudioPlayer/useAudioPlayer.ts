import { useState, useEffect, useCallback } from 'react';
import { Audio } from 'expo-av';

interface UseAudioPlayerProps {
  uri: string | undefined;
  onPlaybackEnd?: () => void;
}

export const useAudioPlayer = ({ uri, onPlaybackEnd }: UseAudioPlayerProps) => {
  const [sound, setSound] = useState<Audio.Sound | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handlePlaybackStatusUpdate = (status: any) => {
    if (status.isLoaded) {
      setIsPlaying(status.isPlaying);
      if (status.didJustFinish) {
        if (onPlaybackEnd) {
          onPlaybackEnd();
        }
      }
    }
  };

  const loadSound = useCallback(async () => {
    if (!uri) return;
    setIsLoading(true);
    try {
      const { sound } = await Audio.Sound.createAsync({ uri }, {}, handlePlaybackStatusUpdate);
      setSound(sound);
    } catch (error) {
      console.error('Error loading sound:', error);
    } finally {
      setIsLoading(false);
    }
  }, [uri]);

  useEffect(() => {
    loadSound();
    return () => {
      sound?.unloadAsync();
    };
  }, [loadSound]);

  const play = async () => {
    if (sound) {
      await sound.playAsync();
    }
  };

  const pause = async () => {
    if (sound) {
      await sound.pauseAsync();
    }
  };

  const togglePlayback = () => {
    if (isPlaying) {
      pause();
    } else {
      play();
    }
  };

  return {
    isPlaying,
    isLoading,
    togglePlayback,
  };
};
