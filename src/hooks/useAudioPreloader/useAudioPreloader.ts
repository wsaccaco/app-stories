import { useEffect } from 'react';
import { File, Paths } from 'expo-file-system/next';

const audioCache = new Map<string, string>();

const getFileExtension = (url: string) => {
  return url.split('.').pop()?.split('?')[0] || 'mp3';
};

export const useAudioPreloader = (url?: string) => {
  useEffect(() => {
    const preload = async (uri: string) => {
      if (!uri || audioCache.has(uri) || !Paths.cache) {
        return;
      }
      try {
        const fileExtension = getFileExtension(uri);
        const localPath = `${Paths.cache.uri}/audio_${Date.now()}.${fileExtension}`;
        const file = new File(localPath);
        await File.downloadFileAsync(uri, file);
        audioCache.set(uri, file.uri);
      } catch (e) {
        console.error("Couldn't preload audio", e);
      }
    };

    if (url) {
      preload(url);
    }
  }, [url]);
};

export const getCachedUri = (remoteUri: string | undefined): string | undefined => {
  if (!remoteUri) {
    return undefined;
  }
  return audioCache.get(remoteUri);
};
