import dragonCover from '../../assets/images/dragon_cover.jpeg';
import moonCover from '../../assets/images/moon_cover.jpeg';
import treeCover from '../../assets/images/tree_cover.jpeg';

export interface Story {
  id: string;
  title: string;
  author: string;
  imageSource: string;
}

export const StoryList: Story[] = [
  {
    id: '1',
    title: 'The Friendly Dragon',
    author: 'J. Doe',
    imageSource: dragonCover,
  },
  {
    id: '2',
    title: 'The Moon Who Wanted to Sleep',
    author: 'A. Smith',
    imageSource: moonCover,
  },
  {
    id: '3',
    title: 'The Singing Tree',
    author: 'C. Evans',
    imageSource: treeCover,
  },
  {
    id: '4',
    title: 'The Friendly Dragon',
    author: 'J. Doe',
    imageSource: dragonCover,
  },
];
