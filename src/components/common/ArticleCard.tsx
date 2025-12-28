import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, User, ExternalLink, Sparkles } from 'lucide-react';
import type { Article } from '@/types';

interface ArticleCardProps {
  article: Article;
  onOptimize?: (id: string) => void;
  onViewDetails?: (id: string) => void;
  isOptimizing?: boolean;
}

export function ArticleCard({ article, onOptimize, onViewDetails, isOptimizing }: ArticleCardProps) {
  const formatDate = (dateString: string | null) => {
    if (!dateString) return 'Unknown date';
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });
    } catch {
      return 'Unknown date';
    }
  };

  const truncateContent = (content: string, maxLength: number = 200) => {
    if (content.length <= maxLength) return content;
    return content.substring(0, maxLength) + '...';
  };

  return (
    <Card className="flex flex-col h-full hover:shadow-lg transition-shadow duration-300">
      <CardHeader>
        <div className="flex items-start justify-between gap-2 mb-2">
          <CardTitle className="text-xl font-bold line-clamp-2">{article.title}</CardTitle>
          {article.is_optimized && (
            <Badge variant="default" className="shrink-0">
              <Sparkles className="w-3 h-3 mr-1" />
              Optimized
            </Badge>
          )}
        </div>
        <CardDescription className="flex flex-col gap-2">
          {article.author && (
            <span className="flex items-center gap-1 text-sm">
              <User className="w-4 h-4" />
              {article.author}
            </span>
          )}
          <span className="flex items-center gap-1 text-sm">
            <Calendar className="w-4 h-4" />
            {formatDate(article.publish_date || article.created_at)}
          </span>
        </CardDescription>
      </CardHeader>
      
      <CardContent className="flex-1">
        <p className="text-sm text-muted-foreground line-clamp-4">
          {truncateContent(article.content)}
        </p>
        
        {article.reference_urls && article.reference_urls.length > 0 && (
          <div className="mt-4 pt-4 border-t border-border">
            <p className="text-xs font-semibold text-muted-foreground mb-2">References:</p>
            <div className="flex flex-wrap gap-1">
              {article.reference_urls.map((url, idx) => (
                <Badge key={idx} variant="secondary" className="text-xs">
                  {idx + 1}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </CardContent>
      
      <CardFooter className="flex gap-2 flex-wrap">
        {article.source_url && (
          <Button
            variant="outline"
            size="sm"
            asChild
          >
            <a href={article.source_url} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="w-4 h-4 mr-2" />
              Source
            </a>
          </Button>
        )}
        
        {onViewDetails && (
          <Button
            variant="default"
            size="sm"
            onClick={() => onViewDetails(article.id)}
          >
            View Details
          </Button>
        )}
        
        {!article.is_optimized && onOptimize && (
          <Button
            variant="default"
            size="sm"
            onClick={() => onOptimize(article.id)}
            disabled={isOptimizing}
            className="ml-auto"
          >
            <Sparkles className="w-4 h-4 mr-2" />
            {isOptimizing ? 'Optimizing...' : 'Optimize'}
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
