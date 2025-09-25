import WriteupCard, { type Writeup } from '../WriteupCard';

export default function WriteupCardExample() {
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

  const handleView = (writeup: Writeup) => {
    console.log('Viewing writeup:', writeup.title);
  };

  return (
    <div className="p-4 bg-background">
      <WriteupCard writeup={mockWriteup} onView={handleView} />
    </div>
  );
}