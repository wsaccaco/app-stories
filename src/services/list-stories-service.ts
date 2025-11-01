import { db } from '../config/firebase';
import { collection, getDocs } from 'firebase/firestore';
import { Cover } from '../components/BookCard/cover';

export async function fetchListStoriesServices(): Promise<Cover[]> {
  try {
    const storiesCol = collection(db, 'stories');

    const storySnapshot = await getDocs(storiesCol);

    return storySnapshot.docs.map(
      (doc) =>
        ({
          id: doc.id,
          ...doc.data(),
        }) as Cover,
    );
  } catch (error) {
    // ... manejo de errores
    return [];
  }
}
