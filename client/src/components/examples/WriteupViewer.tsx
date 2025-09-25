import WriteupViewer from '../WriteupViewer';
import type { WriteupData } from '@/data/writeups';

export default function WriteupViewerExample() {
  const mockWriteup: WriteupData = {
    id: '1',
    title: 'SQL Injection en Login Form',
    description: 'Análisis detallado de vulnerabilidad SQL injection encontrada en formulario de autenticación web.',
    category: 'Web Security',
    difficulty: 'Intermediate',
    date: '2024-09-20',
    readTime: '15 min',
    tags: ['SQL', 'Web', 'Authentication', 'OWASP'],
    content: `# SQL Injection en Login Form

## Resumen Ejecutivo
Durante la evaluación de seguridad de la aplicación web, se identificó una vulnerabilidad crítica de SQL injection en el formulario de autenticación.

## Detalles Técnicos
\`\`\`sql
username: admin' OR '1'='1' --
password: cualquier_valor
\`\`\`

## Recomendaciones
1. Implementar prepared statements
2. Validar entradas del usuario
3. Aplicar principio de menor privilegio`
  };

  const handleBack = () => {
    console.log('Back to dashboard');
  };

  return <WriteupViewer writeup={mockWriteup} onBack={handleBack} />;
}