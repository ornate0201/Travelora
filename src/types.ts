export interface Package {
  id: number;
  title: string;
  location: string;
  category: 'Asia' | 'Bangladesh';
  price: number;
  short_description: string;
  full_description: string;
  image: string;
}

export interface Message {
  id: number;
  name: string;
  email: string;
  message: string;
  created_at: string;
}
