export interface Story {
  pages: Page[];
}

export interface Page {
  imageUrl: string;
  text: string;
  audioUrl?: string;
}
