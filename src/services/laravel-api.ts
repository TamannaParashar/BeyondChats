import axios from 'axios';
import type { Article } from '@/types';

// Laravel API base URL - can be configured via environment variable
const API_BASE_URL = import.meta.env.VITE_LARAVEL_API_URL || 'http://localhost:8000/api';

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000, // 30 seconds
});

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    throw error;
  }
);

/**
 * Fetch all articles with optional filtering
 */
export async function getArticles(isOptimized?: boolean): Promise<Article[]> {
  try {
    const params = isOptimized !== undefined ? { is_optimized: isOptimized } : {};
    const response = await apiClient.get('/articles', { params });
    
    if (response.data.success) {
      return response.data.data;
    }
    
    throw new Error('Failed to fetch articles');
  } catch (error) {
    console.error('Error fetching articles:', error);
    throw error;
  }
}

/**
 * Fetch a single article by ID
 */
export async function getArticleById(id: string): Promise<Article | null> {
  try {
    const response = await apiClient.get(`/articles/${id}`);
    
    if (response.data.success) {
      return response.data.data;
    }
    
    return null;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 404) {
      return null;
    }
    console.error('Error fetching article:', error);
    throw error;
  }
}

/**
 * Create a new article
 */
export async function createArticle(
  article: Omit<Article, 'id' | 'created_at' | 'updated_at'>
): Promise<Article> {
  try {
    const response = await apiClient.post('/articles', article);
    
    if (response.data.success) {
      return response.data.data;
    }
    
    throw new Error(response.data.message || 'Failed to create article');
  } catch (error) {
    console.error('Error creating article:', error);
    throw error;
  }
}

/**
 * Update an existing article
 */
export async function updateArticle(id: string, updates: Partial<Article>): Promise<Article> {
  try {
    const response = await apiClient.put(`/articles/${id}`, updates);
    
    if (response.data.success) {
      return response.data.data;
    }
    
    throw new Error(response.data.message || 'Failed to update article');
  } catch (error) {
    console.error('Error updating article:', error);
    throw error;
  }
}

/**
 * Delete an article
 */
export async function deleteArticle(id: string): Promise<void> {
  try {
    const response = await apiClient.delete(`/articles/${id}`);
    
    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to delete article');
    }
  } catch (error) {
    console.error('Error deleting article:', error);
    throw error;
  }
}

/**
 * Get optimized version of an article
 */
export async function getOptimizedArticle(originalId: string): Promise<Article | null> {
  try {
    const response = await apiClient.get(`/articles/${originalId}/optimized`);
    
    if (response.data.success) {
      return response.data.data;
    }
    
    return null;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 404) {
      return null;
    }
    console.error('Error fetching optimized article:', error);
    throw error;
  }
}

/**
 * Note: Scraping and optimization are handled by the NodeJS automation scripts
 * These functions are kept for UI consistency but will show appropriate messages
 */

export async function scrapeArticles(): Promise<{ success: boolean; message: string }> {
  return {
    success: false,
    message: 'Please run the NodeJS automation script to scrape articles. Run: npm run scrape',
  };
}

export async function optimizeArticle(articleId: string): Promise<{ success: boolean; message: string }> {
  return {
    success: false,
    message: `Please run the NodeJS automation script to optimize this article. Run: node optimize-article.js ${articleId}`,
  };
}
