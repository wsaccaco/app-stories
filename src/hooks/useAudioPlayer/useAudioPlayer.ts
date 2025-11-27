import { useState, useEffect, useCallback } from 'react';
import { Audio } from 'expo-av';

interface UseAudioPlayerProps {
  uri: string | undefined;
  autoPlay?: boolean;
}

export const useAudioPlayer = ({ uri, autoPlay = false }: UseAudioPlayerProps) => {
  const [sound, setSound] = useState<Audio.Sound | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [didJustFinish, setDidJustFinish] = useState(false);

  const handlePlaybackStatusUpdate = (status: any) => {
    if (status.isLoaded) {
      setIsPlaying(status.isPlaying);
      if (status.didJustFinish) {
        setDidJustFinish(true);
      }
    }
  };

  const loadSound = useCallback(async () => {
    if (!uri) return;
    setIsLoading(true);
    try {
      const { sound } = await Audio.Sound.createAsync({ uri }, {}, handlePlaybackStatusUpdate);
      setSound(sound);
      if (autoPlay) {
        await sound.playAsync();
      }
    } catch (error) {
      console.error('Error loading sound:', error);
    } finally {
      setIsLoading(false);
    }
  }, [uri, autoPlay]);

  useEffect(() => {
    loadSound();
    return () => {
      sound?.unloadAsync();
    };
  }, [loadSound]);

  const play = async () => {
    if (sound) {
      if (didJustFinish) {
        setDidJustFinish(false);
        await sound.replayAsync();
      } else {
        await sound.playAsync();
      }
    }
  };

  const pause = async () => {
    if (sound) {
      await sound.pauseAsync();
    }
  };

  const stop = async () => {
    if (sound) {
      await sound.stopAsync();
      setIsPlaying(false);
      setDidJustFinish(false);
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
    didJustFinish,
    stop,
  };
};
