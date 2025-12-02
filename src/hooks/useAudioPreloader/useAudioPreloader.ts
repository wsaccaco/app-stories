import { useEffect } from 'react';
import { File, Paths } from 'expo-file-system/next';
import * as Crypto from 'expo-crypto';

const getFileExtension = (url: string) => {
  return url.split('.').pop()?.split('?')[0] || 'mp3';
};

export const useAudioPreloader = (url?: string | (string | undefined)[]) => {
  useEffect(() => {
    const preload = async (uri: string) => {
      if (!uri || !Paths.cache) {
        return;
      }

      try {
        const fileExtension = getFileExtension(uri);
        const hash = await Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, uri);
        const localPath = `${Paths.cache.uri}/audio_${hash}.${fileExtension}`;
        const file = new File(localPath);

        if (file.exists) {
          return;
        }

        await File.downloadFileAsync(uri, file);
      } catch (e) {
        console.error("Couldn't preload audio", e);
      }
    };

    if (url) {
      const urls = Array.isArray(url) ? url : [url];
      urls.forEach((u) => {
        if (u) preload(u);
      });
    }
  }, [JSON.stringify(url)]);
};

export const getCachedUri = async (remoteUri: string | undefined): Promise<string | undefined> => {
  if (!remoteUri || !Paths.cache) {
    return undefined;
  }
  try {
    const fileExtension = getFileExtension(remoteUri);
    const hash = await Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, remoteUri);
    const localPath = `${Paths.cache.uri}/audio_${hash}.${fileExtension}`;
    const file = new File(localPath);

    if (file.exists) {
      return file.uri;
    }
  } catch (e) {
    console.error('Error getting cached URI:', e);
  }
  return undefined;
};
