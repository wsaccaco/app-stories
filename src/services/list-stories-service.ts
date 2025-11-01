import { db } from '../config/firebase';
import { collection, getDocs } from 'firebase/firestore';
import { Story } from '../components/BookCard/story';

export async function fetchListStoriesServices(): Promise<Story[]> {
  try {
    const storiesCol = collection(db, 'stories');

    const storySnapshot = await getDocs(storiesCol);

    return storySnapshot.docs.map(
      (doc) =>
        ({
          id: doc.id,
          ...doc.data(),
        }) as Story,
    );
  } catch (error) {
    // ... manejo de errores
    return [];
  }
}
