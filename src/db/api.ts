import { supabase } from './supabase';
import type { Article } from '@/types';

// Fetch all articles with optional filtering
export async function getArticles(isOptimized?: boolean): Promise<Article[]> {
  let query = supabase
    .from('articles')
    .select('*')
    .order('created_at', { ascending: false });

  if (isOptimized !== undefined) {
    query = query.eq('is_optimized', isOptimized);
  }

  const { data, error } = await query;

  if (error) {
    console.error('Error fetching articles:', error);
    throw error;
  }

  return Array.isArray(data) ? data : [];
}

// Fetch a single article by ID
export async function getArticleById(id: string): Promise<Article | null> {
  const { data, error } = await supabase
    .from('articles')
    .select('*')
    .eq('id', id)
    .maybeSingle();

  if (error) {
    console.error('Error fetching article:', error);
    throw error;
  }

  return data;
}

// Create a new article
export async function createArticle(article: Omit<Article, 'id' | 'created_at' | 'updated_at'>): Promise<Article> {
  const { data, error } = await supabase
    .from('articles')
    .insert([article])
    .select()
    .single();

  if (error) {
    console.error('Error creating article:', error);
    throw error;
  }

  return data;
}

// Update an existing article
export async function updateArticle(id: string, updates: Partial<Article>): Promise<Article> {
  const { data, error } = await supabase
    .from('articles')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();

  if (error) {
    console.error('Error updating article:', error);
    throw error;
  }

  return data;
}

// Delete an article
export async function deleteArticle(id: string): Promise<void> {
  const { error } = await supabase
    .from('articles')
    .delete()
    .eq('id', id);

  if (error) {
    console.error('Error deleting article:', error);
    throw error;
  }
}

// Get optimized version of an article
export async function getOptimizedArticle(originalId: string): Promise<Article | null> {
  const { data, error } = await supabase
    .from('articles')
    .select('*')
    .eq('original_article_id', originalId)
    .eq('is_optimized', true)
    .maybeSingle();

  if (error) {
    console.error('Error fetching optimized article:', error);
    throw error;
  }

  return data;
}

// Trigger article scraping from BeyondChats
export async function scrapeArticles(): Promise<{ success: boolean; message: string; count?: number }> {
  const { data, error } = await supabase.functions.invoke('scrape-articles', {
    body: {},
  });

  if (error) {
    const errorMsg = await error?.context?.text();
    console.error('Error in scrape-articles edge function:', errorMsg || error?.message);
    throw new Error(errorMsg || error?.message || 'Failed to scrape articles');
  }

  return data;
}

// Trigger article optimization
export async function optimizeArticle(articleId: string): Promise<{ success: boolean; message: string; optimizedId?: string }> {
  const { data, error } = await supabase.functions.invoke('optimize-article', {
    body: { articleId },
  });

  if (error) {
    const errorMsg = await error?.context?.text();
    console.error('Error in optimize-article edge function:', errorMsg || error?.message);
    throw new Error(errorMsg || error?.message || 'Failed to optimize article');
  }

  return data;
}
