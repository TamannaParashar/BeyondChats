export interface Option {
  label: string;
  value: string;
  icon?: React.ComponentType<{ className?: string }>;
  withCount?: boolean;
}

export interface Article {
  id: string;
  title: string;
  content: string;
  author: string | null;
  publish_date: string | null;
  source_url: string | null;
  is_optimized: boolean;
  reference_urls: string[] | null;
  original_article_id: string | null;
  created_at: string;
  updated_at: string;
}
