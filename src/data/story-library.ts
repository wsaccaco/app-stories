export interface Story {
    id: string;
    title: string;
    author: string;
    imageSource: any;
}


export const StoryList: Story[] = [
    {
        id: '1',
        title: 'The Friendly Dragon',
        author: 'J. Doe',
        imageSource: require('../../assets/images/dragon_cover.jpeg'),
    },
    {
        id: '2',
        title: 'The Moon Who Wanted to Sleep',
        author: 'A. Smith',
        imageSource: require('../../assets/images/moon_cover.jpeg'),
    },
    {
        id: '3',
        title: 'The Singing Tree',
        author: 'C. Evans',
        imageSource: require('../../assets/images/tree_cover.jpeg'),
    },
    {
        id: '4',
        title: 'The Friendly Dragon',
        author: 'J. Doe',
        imageSource: require('../../assets/images/dragon_cover.jpeg'),
    },
];