-- Create articles table
CREATE TABLE IF NOT EXISTS articles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  author TEXT,
  publish_date TIMESTAMP WITH TIME ZONE,
  source_url TEXT,
  is_optimized BOOLEAN DEFAULT FALSE,
  reference_urls TEXT[], -- Array of reference URLs for optimized articles
  original_article_id UUID REFERENCES articles(id), -- Link optimized to original
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_articles_is_optimized ON articles(is_optimized);
CREATE INDEX IF NOT EXISTS idx_articles_original_id ON articles(original_article_id);
CREATE INDEX IF NOT EXISTS idx_articles_created_at ON articles(created_at DESC);

-- Enable RLS
ALTER TABLE articles ENABLE ROW LEVEL SECURITY;

-- Create policies for public access (no auth required)
CREATE POLICY "Allow public read access" ON articles
  FOR SELECT USING (true);

CREATE POLICY "Allow public insert access" ON articles
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow public update access" ON articles
  FOR UPDATE USING (true);

CREATE POLICY "Allow public delete access" ON articles
  FOR DELETE USING (true);