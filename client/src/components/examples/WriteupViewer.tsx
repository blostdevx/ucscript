import WriteupViewer from '../WriteupViewer';
import type { Writeup } from '../WriteupCard';

export default function WriteupViewerExample() {
  const mockWriteup: Writeup = {
    id: '1',
    title: 'SQL Injection en Login Form',
    description: 'Análisis detallado de vulnerabilidad SQL injection encontrada en formulario de autenticación web.',
    category: 'Web Security',
    difficulty: 'Intermediate',
    date: '2024-09-20',
    readTime: '15 min',
    tags: ['SQL', 'Web', 'Authentication', 'OWASP']
  };

  const handleBack = () => {
    console.log('Back to dashboard');
  };

  return <WriteupViewer writeup={mockWriteup} onBack={handleBack} />;
}