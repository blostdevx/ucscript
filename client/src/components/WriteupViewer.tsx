import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Calendar, Clock, Shield, Download, Copy } from 'lucide-react';
import type { Writeup } from './WriteupCard';

interface WriteupViewerProps {
  writeup: Writeup;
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

  const handleCopy = () => {
    console.log('Copy writeup content');
  };

  const handleDownload = () => {
    console.log('Download writeup');
  };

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
          
          <CardContent className="prose prose-slate dark:prose-invert max-w-none">
            <div className="space-y-6" data-testid="content-writeup">
              <section>
                <h2 className="text-xl font-mono font-semibold mb-3">Resumen Ejecutivo</h2>
                <p className="text-foreground">
                  Durante la evaluación de seguridad de la aplicación web, se identificó una vulnerabilidad crítica 
                  de SQL injection en el formulario de autenticación. Esta vulnerabilidad permite a un atacante 
                  bypasear la autenticación y potencialmente extraer información sensible de la base de datos.
                </p>
              </section>
              
              <section>
                <h2 className="text-xl font-mono font-semibold mb-3">Detalles Técnicos</h2>
                <div className="bg-muted p-4 rounded-lg border">
                  <h3 className="font-mono font-medium mb-2">Payload utilizado:</h3>
                  <code className="block bg-background p-3 rounded border font-mono text-sm">
                    username: admin' OR '1'='1' --
                    <br />
                    password: cualquier_valor
                  </code>
                </div>
              </section>
              
              <section>
                <h2 className="text-xl font-mono font-semibold mb-3">Impacto</h2>
                <ul className="list-disc pl-6 space-y-2 text-foreground">
                  <li>Bypass completo del sistema de autenticación</li>
                  <li>Acceso no autorizado a funcionalidades administrativas</li>
                  <li>Potencial extracción de datos sensibles</li>
                  <li>Compromiso de la integridad del sistema</li>
                </ul>
              </section>
              
              <section>
                <h2 className="text-xl font-mono font-semibold mb-3">Recomendaciones</h2>
                <ol className="list-decimal pl-6 space-y-2 text-foreground">
                  <li>Implementar prepared statements o consultas parametrizadas</li>
                  <li>Validar y sanitizar todas las entradas del usuario</li>
                  <li>Aplicar el principio de menor privilegio en la base de datos</li>
                  <li>Implementar web application firewall (WAF)</li>
                  <li>Realizar auditorías de seguridad regulares</li>
                </ol>
              </section>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}