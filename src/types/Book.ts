export interface Book {
  id: string;
  title: string;
  price: number;
  category: string;
  description: string;
  selected?: boolean;
}
