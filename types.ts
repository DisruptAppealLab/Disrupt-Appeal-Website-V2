
export interface ServiceCardProps {
  title: string;
  description: string;
  items: string[];
  theme: 'red' | 'yellow' | 'blue' | 'green' | 'black';
  image?: string;
}

export enum ThemeColors {
  RED = 'bg-[#FF0000]',
  YELLOW = 'bg-[#FFF300]',
  BLUE = 'bg-[#0000FF]',
  GREEN = 'bg-[#15803d]',
  BLACK = 'bg-[#000000]',
}
