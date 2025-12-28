import ArticlesPage from './pages/ArticlesPage';
import type { ReactNode } from 'react';

interface RouteConfig {
  name: string;
  path: string;
  element: ReactNode;
  visible?: boolean;
}

const routes: RouteConfig[] = [
  {
    name: 'Articles',
    path: '/',
    element: <ArticlesPage />
  }
];

export default routes;
