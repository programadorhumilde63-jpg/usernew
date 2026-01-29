
export enum Category {
  STARTERS = 'Starters',
  MAIN_COURSES = 'Main Courses',
  DESSERTS = 'Desserts',
  DRINKS = 'Drinks'
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  image: string;
  tags: string[];
}

export interface User {
  name: string;
  email: string;
  isLoggedIn: boolean;
}

export interface AuthState {
  user: User | null;
  loading: boolean;
  error: string | null;
}
