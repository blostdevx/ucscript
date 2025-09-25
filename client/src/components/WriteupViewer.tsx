import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Calendar, Clock, Shield, Download, Copy, User, ExternalLink } from 'lucide-react';
import { parseMarkdown, extractTableOfContents } from '@/utils/markdown';
import type { WriteupData } from '@/data/writeups';

interface WriteupViewerProps {
  writeup: WriteupData;
  onBack: () => void;
}

export default function WriteupViewer({ writeup, onBack }: WriteupViewerProps) {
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

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(writeup.content);
      console.log('Writeup content copied to clipboard');
    } catch (error) {
      console.error('Failed to copy content:', error);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([writeup.content], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${writeup.title.replace(/[^a-zA-Z0-9]/g, '-')}.md`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Parse markdown content and extract TOC
  const parsedContent = parseMarkdown(writeup.content);
  const tableOfContents = extractTableOfContents(writeup.content);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto p-6 space-y-6">
        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={onBack}
            className="gap-2"
            data-testid="button-back"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver
          </Button>
          
          <div className="flex gap-2 ml-auto">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={handleCopy}
              className="gap-2"
              data-testid="button-copy"
            >
              <Copy className="h-4 w-4" />
              Copiar
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={handleDownload}
              className="gap-2"
              data-testid="button-download"
            >
              <Download className="h-4 w-4" />
              Descargar
            </Button>
          </div>
        </div>

        <Card>
          <CardHeader className="space-y-4">
            <div className="space-y-2">
              <CardTitle className="text-2xl font-mono leading-tight" data-testid="title-writeup">
                {writeup.title}
              </CardTitle>
              <p className="text-muted-foreground" data-testid="description-writeup">
                {writeup.description}
              </p>
            </div>
            
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <span data-testid="date-writeup">{writeup.date}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="h-4 w-4" />
                <span data-testid="readtime-writeup">{writeup.readTime}</span>
              </div>
              {writeup.author && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <User className="h-4 w-4" />
                  <span data-testid="author-writeup">{writeup.author}</span>
                </div>
              )}
              <Badge variant="secondary" className="font-mono" data-testid="badge-category">
                {writeup.category}
              </Badge>
              <Badge 
                className={`${getDifficultyColor(writeup.difficulty)} font-mono`}
                data-testid="badge-difficulty"
              >
                <Shield className="h-3 w-3 mr-1" />
                {writeup.difficulty}
              </Badge>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {writeup.tags.map((tag, index) => (
                <Badge 
                  key={index} 
                  variant="outline" 
                  className="text-xs"
                  data-testid={`tag-${tag}`}
                >
                  {tag}
                </Badge>
              ))}
            </div>
          </CardHeader>
          
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              {/* Table of Contents - Only show if there are headings */}
              {tableOfContents.length > 0 && (
                <div className="lg:col-span-1">
                  <div className="sticky top-6">
                    <Card className="bg-muted/30">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-sm font-mono">Tabla de Contenidos</CardTitle>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <nav className="space-y-1">
                          {tableOfContents.map((item, index) => (
                            <a
                              key={index}
                              href={`#${item.id}`}
                              className={`block text-sm hover:text-foreground transition-colors ${
                                item.level === 1 ? 'font-medium text-foreground' :
                                item.level === 2 ? 'pl-3 text-muted-foreground' :
                                'pl-6 text-muted-foreground/80'
                              }`}
                              data-testid={`toc-item-${item.id}`}
                            >
                              {item.title}
                            </a>
                          ))}
                        </nav>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              )}
              
              {/* Main Content */}
              <div className={tableOfContents.length > 0 ? "lg:col-span-3" : "lg:col-span-4"}>
                <div 
                  className="prose prose-slate dark:prose-invert max-w-none"
                  dangerouslySetInnerHTML={{ __html: parsedContent }}
                  data-testid="content-writeup"
                />
                
                {/* Additional Information */}
                {(writeup.tools || writeup.references) && (
                  <div className="mt-8 pt-8 border-t border-border space-y-6">
                    {writeup.tools && writeup.tools.length > 0 && (
                      <div>
                        <h3 className="text-lg font-mono font-semibold mb-3">Herramientas Utilizadas</h3>
                        <div className="flex flex-wrap gap-2">
                          {writeup.tools.map((tool, index) => (
                            <Badge key={index} variant="secondary" className="font-mono">
                              {tool}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {writeup.references && writeup.references.length > 0 && (
                      <div>
                        <h3 className="text-lg font-mono font-semibold mb-3">Referencias</h3>
                        <ul className="space-y-2">
                          {writeup.references.map((ref, index) => (
                            <li key={index}>
                              <a 
                                href={ref} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="text-primary hover:underline flex items-center gap-1 text-sm"
                              >
                                <ExternalLink className="h-3 w-3" />
                                {ref}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}