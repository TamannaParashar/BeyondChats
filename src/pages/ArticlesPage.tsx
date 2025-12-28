import { useState, useEffect } from 'react';
import { ArticleCard } from '@/components/common/ArticleCard';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Skeleton } from '@/components/ui/skeleton';
import { Download, RefreshCw, Sparkles, FileText, AlertCircle } from 'lucide-react';
import { getArticles, scrapeArticles, optimizeArticle } from '@/db/api';
import type { Article } from '@/types';
import { useToast } from '@/hooks/use-toast';

export default function ArticlesPage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [scraping, setScraping] = useState(false);
  const [optimizingId, setOptimizingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const loadArticles = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getArticles();
      setArticles(data);
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Failed to load articles';
      setError(errorMsg);
      toast({
        title: 'Error',
        description: errorMsg,
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadArticles();
  }, []);

  const handleScrapeArticles = async () => {
    try {
      setScraping(true);
      setError(null);
      const result = await scrapeArticles();
      
      toast({
        title: 'Success',
        description: result.message,
      });
      
      await loadArticles();
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Failed to scrape articles';
      setError(errorMsg);
      toast({
        title: 'Error',
        description: errorMsg,
        variant: 'destructive',
      });
    } finally {
      setScraping(false);
    }
  };

  const handleOptimizeArticle = async (articleId: string) => {
    try {
      setOptimizingId(articleId);
      setError(null);
      const result = await optimizeArticle(articleId);
      
      toast({
        title: 'Success',
        description: result.message,
      });
      
      await loadArticles();
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Failed to optimize article';
      setError(errorMsg);
      toast({
        title: 'Error',
        description: errorMsg,
        variant: 'destructive',
      });
    } finally {
      setOptimizingId(null);
    }
  };

  const originalArticles = articles.filter(a => !a.is_optimized);
  const optimizedArticles = articles.filter(a => a.is_optimized);

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">
            Article Management System
          </h1>
          <p className="text-muted-foreground">
            Scrape, optimize, and manage articles with AI-powered content enhancement
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4 mb-8">
          <Button
            onClick={handleScrapeArticles}
            disabled={scraping}
            size="lg"
          >
            {scraping ? (
              <>
                <RefreshCw className="w-5 h-5 mr-2 animate-spin" />
                Scraping...
              </>
            ) : (
              <>
                <Download className="w-5 h-5 mr-2" />
                Scrape Articles
              </>
            )}
          </Button>
          
          <Button
            onClick={loadArticles}
            variant="outline"
            size="lg"
            disabled={loading}
          >
            <RefreshCw className={`w-5 h-5 mr-2 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </div>

        {/* Error Alert */}
        {error && (
          <Alert variant="destructive" className="mb-6">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {/* Tabs for Original and Optimized Articles */}
        <Tabs defaultValue="original" className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-2 mb-8">
            <TabsTrigger value="original" className="flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Original ({originalArticles.length})
            </TabsTrigger>
            <TabsTrigger value="optimized" className="flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              Optimized ({optimizedArticles.length})
            </TabsTrigger>
          </TabsList>

          {/* Original Articles Tab */}
          <TabsContent value="original">
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="space-y-4">
                    <Skeleton className="h-48 w-full bg-muted" />
                    <Skeleton className="h-4 w-3/4 bg-muted" />
                    <Skeleton className="h-4 w-1/2 bg-muted" />
                  </div>
                ))}
              </div>
            ) : originalArticles.length === 0 ? (
              <div className="text-center py-12">
                <FileText className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-xl font-semibold mb-2">No Original Articles</h3>
                <p className="text-muted-foreground mb-4">
                  Click "Scrape Articles" to fetch articles from BeyondChats
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {originalArticles.map((article) => (
                  <ArticleCard
                    key={article.id}
                    article={article}
                    onOptimize={handleOptimizeArticle}
                    isOptimizing={optimizingId === article.id}
                  />
                ))}
              </div>
            )}
          </TabsContent>

          {/* Optimized Articles Tab */}
          <TabsContent value="optimized">
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="space-y-4">
                    <Skeleton className="h-48 w-full bg-muted" />
                    <Skeleton className="h-4 w-3/4 bg-muted" />
                    <Skeleton className="h-4 w-1/2 bg-muted" />
                  </div>
                ))}
              </div>
            ) : optimizedArticles.length === 0 ? (
              <div className="text-center py-12">
                <Sparkles className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-xl font-semibold mb-2">No Optimized Articles</h3>
                <p className="text-muted-foreground mb-4">
                  Click "Optimize" on any original article to create an AI-enhanced version
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {optimizedArticles.map((article) => (
                  <ArticleCard
                    key={article.id}
                    article={article}
                  />
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
