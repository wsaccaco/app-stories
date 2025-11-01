import { db } from '../config/firebase';
import { doc, getDoc } from 'firebase/firestore';
import { Story } from '../components/PageBook/story';

export async function fetchStoryService(...args: string[]) {
  const [storyId] = args;
  try {
    const contentDocRef = doc(db, 'storyContent', storyId);

    const contentDoc = await getDoc(contentDocRef);

    if (contentDoc.exists()) {
      return contentDoc.data() as Story;
    } else {
      console.warn(`No se encontró contenido para storyId: ${storyId}`);
      return null;
    }
  } catch (error) {
    console.error(error);
    return null;
  }
}
