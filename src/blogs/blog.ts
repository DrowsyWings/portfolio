export interface Blog {
  id: string;
  title: string;
  date: string;
  excerpt: string;
  tags: string[];
  readTime: string;
  content?: string;
}

export const blogs: Blog[] = [];