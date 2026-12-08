export const publications = [
  {
    id: 'normal-technology',
    title: 'AI as Normal Technology',
    author: 'Arvind Narayanan and Sayash Kapoor',
    url: 'https://www.normaltech.ai/',
    text: 'How AI spreads through institutions and changes work, society, and public policy.',
  },
  {
    id: 'hyperdimensional',
    title: 'Hyperdimensional',
    author: 'Dean W. Ball',
    url: 'https://www.hyperdimensional.co/',
    text: 'Essays on AI governance, regulation, and emerging technology.',
  },
  {
    id: 'interconnects',
    title: 'Interconnects',
    author: 'Nathan Lambert',
    url: 'https://www.interconnects.ai/',
    text: 'Technical reporting and analysis on language models, post-training, and reinforcement learning.',
  },
  {
    id: 'understanding-ai',
    title: 'Understanding AI',
    author: 'Timothy B. Lee',
    url: 'https://www.understandingai.org/',
    text: 'Accessible explanations of AI advances and their economic and social consequences.',
  },
  {
    id: 'ahead-of-ai',
    title: 'Ahead of AI',
    author: 'Sebastian Raschka',
    url: 'https://magazine.sebastianraschka.com/',
    text: 'Technical walkthroughs of machine learning and language model research.',
  },
  {
    id: 'one-useful-thing',
    title: 'One Useful Thing',
    author: 'Ethan Mollick',
    url: 'https://www.oneusefulthing.org/',
    text: 'Research-informed writing about AI in work, learning, and everyday life.',
  },
] as const;

export type Publication = (typeof publications)[number];

export interface PublicationArticle {
  title: string;
  url: string;
  publishedAt: string | null;
  summary: string;
}
