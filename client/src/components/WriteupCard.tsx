import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, Clock, Shield, ExternalLink } from 'lucide-react';

export interface Writeup {
  id: string;
  title: string;
  description: string;
  category: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  date: string;
  readTime: string;
  tags: string[];
}

interface WriteupCardProps {
  writeup: Writeup;
  onView: (writeup: Writeup) => void;
}

export default function WriteupCard({ writeup, onView }: WriteupCardProps) {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner':
        return 'bg-green-500/10 text-green-500 border-green-500/20';
      case 'Intermediate':
        return 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20';
      case 'Advanced':
        return 'bg-red-500/10 text-red-500 border-red-500/20';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <Card className="hover-elevate cursor-pointer transition-all duration-200" data-testid={`card-writeup-${writeup.id}`}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1">
            <CardTitle className="text-lg font-mono leading-tight" data-testid={`title-writeup-${writeup.id}`}>
              {writeup.title}
            </CardTitle>
            <CardDescription className="mt-1" data-testid={`description-writeup-${writeup.id}`}>
              {writeup.description}
            </CardDescription>
          </div>
          <Badge variant="secondary" className="font-mono text-xs" data-testid={`badge-category-${writeup.id}`}>
            {writeup.category}
          </Badge>
        </div>
        
        <div className="flex items-center gap-4 text-sm text-muted-foreground pt-2">
          <div className="flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            <span data-testid={`date-writeup-${writeup.id}`}>{writeup.date}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            <span data-testid={`readtime-writeup-${writeup.id}`}>{writeup.readTime}</span>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="pt-0">
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge 
              className={`${getDifficultyColor(writeup.difficulty)} font-mono text-xs`}
              data-testid={`badge-difficulty-${writeup.id}`}
            >
              <Shield className="h-3 w-3 mr-1" />
              {writeup.difficulty}
            </Badge>
            
            <div className="flex flex-wrap gap-1">
              {writeup.tags.slice(0, 3).map((tag, index) => (
                <Badge 
                  key={index} 
                  variant="outline" 
                  className="text-xs"
                  data-testid={`tag-${tag}-${writeup.id}`}
                >
                  {tag}
                </Badge>
              ))}
              {writeup.tags.length > 3 && (
                <Badge variant="outline" className="text-xs" data-testid={`tag-more-${writeup.id}`}>
                  +{writeup.tags.length - 3}
                </Badge>
              )}
            </div>
          </div>
          
          <Button 
            size="sm" 
            onClick={() => onView(writeup)}
            className="font-mono w-full justify-center"
            data-testid={`button-view-${writeup.id}`}
          >
            Ver Writeup
            <ExternalLink className="h-3 w-3 ml-1" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}