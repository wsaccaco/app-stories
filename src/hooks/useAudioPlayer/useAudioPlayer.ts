import { useState, useEffect, useCallback, useRef } from 'react';
import { Audio } from 'expo-av';
import { getCachedUri } from '../useAudioPreloader/useAudioPreloader';

interface UseAudioPlayerProps {
  uri: string | undefined;
  autoPlay?: boolean;
}

export const useAudioPlayer = ({ uri, autoPlay = false }: UseAudioPlayerProps) => {
  const [sound, setSound] = useState<Audio.Sound | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [didJustFinish, setDidJustFinish] = useState(false);
  const autoPlayRef = useRef(autoPlay);
  autoPlayRef.current = autoPlay;

  const soundRef = useRef<Audio.Sound | null>(null);

  const handlePlaybackStatusUpdate = (status: any) => {
    if (status.isLoaded) {
      setIsPlaying(status.isPlaying);
      if (status.didJustFinish) {
        setDidJustFinish(true);
      }
    }
  };

  useEffect(() => {
    let isMounted = true;

    const load = async () => {
      if (!uri) return;
      setIsLoading(true);
      try {
        const cachedUri = await getCachedUri(uri);
        const finalUri = cachedUri || uri;

        if (!isMounted) return;

        const { sound: newSound } = await Audio.Sound.createAsync(
          { uri: finalUri },
          {},
          handlePlaybackStatusUpdate
        );

        if (!isMounted) {
          await newSound.unloadAsync();
          return;
        }

        soundRef.current = newSound;
        setSound(newSound);

        if (autoPlayRef.current) {
          await newSound.playAsync();
        }
      } catch (error) {
        console.error('Error loading sound:', error);
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    load();

    return () => {
      isMounted = false;
      if (soundRef.current) {
        soundRef.current.unloadAsync();
        soundRef.current = null;
      }
      setSound(null);
    };
  }, [uri]);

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
