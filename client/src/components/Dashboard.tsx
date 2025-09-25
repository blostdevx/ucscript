import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, Filter, Shield, LogOut, Moon, Sun } from 'lucide-react';
import WriteupCard, { type Writeup } from './WriteupCard';

interface DashboardProps {
  onLogout: () => void;
  onViewWriteup: (writeup: Writeup) => void;
  isDarkMode: boolean;
  onToggleTheme: () => void;
}

export default function Dashboard({ onLogout, onViewWriteup, isDarkMode, onToggleTheme }: DashboardProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedDifficulty, setSelectedDifficulty] = useState<string | null>(null);

  // TODO: Replace with actual writeups data
  const writeups: Writeup[] = [];

  const availableCategories = [
    'TryHackMe',
    'HackTheBox',
    'Web Security',
    'Binary Exploitation', 
    'Network Security',
    'Active Directory',
    'Red Team',
    'Blue Team',
    'MITRE ATT&CK',
    'Forensics',
    'Malware Analysis',
    'Cloud Security',
    'Mobile Security',
    'Cryptography',
    'Social Engineering',
    'Physical Security',
    'OSINT',
    'Vulnerability Research',
    'Incident Response',
    'Threat Hunting'
  ];
  
  const categories = writeups.length > 0 ? Array.from(new Set(writeups.map(w => w.category))) : availableCategories;
  const difficulties = ['Beginner', 'Intermediate', 'Advanced'];

  const filteredWriteups = writeups.filter(writeup => {
    const matchesSearch = writeup.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         writeup.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         writeup.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = !selectedCategory || writeup.category === selectedCategory;
    const matchesDifficulty = !selectedDifficulty || writeup.difficulty === selectedDifficulty;
    
    return matchesSearch && matchesCategory && matchesDifficulty;
  });

  const stats = {
    total: writeups.length,
    beginner: writeups.filter(w => w.difficulty === 'Beginner').length,
    intermediate: writeups.filter(w => w.difficulty === 'Intermediate').length,
    advanced: writeups.filter(w => w.difficulty === 'Advanced').length
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 min-w-0 flex-1">
              <div className="flex items-center gap-2 p-2 bg-primary/10 rounded-lg flex-shrink-0">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <div className="min-w-0">
                <h1 className="text-lg sm:text-xl font-mono font-bold truncate" data-testid="title-dashboard">
                  Writeups de Ciberseguridad
                </h1>
                <p className="text-xs sm:text-sm text-muted-foreground truncate">
                  Universidad Católica - Diplomado de Ciberseguridad
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-2 flex-shrink-0">
              <Button
                variant="ghost"
                size="icon"
                onClick={onToggleTheme}
                data-testid="button-theme-toggle"
              >
                {isDarkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </Button>
              <Button
                variant="outline"
                onClick={onLogout}
                className="gap-2 hidden sm:flex"
                data-testid="button-logout"
              >
                <LogOut className="h-4 w-4" />
                Cerrar Sesión
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={onLogout}
                className="sm:hidden"
                data-testid="button-logout-mobile"
              >
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6 sm:space-y-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Writeups</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-mono font-bold" data-testid="stat-total">{stats.total}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Principiante</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-mono font-bold text-green-500" data-testid="stat-beginner">{stats.beginner}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Intermedio</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-mono font-bold text-yellow-500" data-testid="stat-intermediate">{stats.intermediate}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Avanzado</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-mono font-bold text-red-500" data-testid="stat-advanced">{stats.advanced}</div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Filter className="h-5 w-5" />
              Buscar y Filtrar
            </CardTitle>
            <CardDescription>
              Encuentra writeups específicos usando la búsqueda y filtros
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar por título, descripción o tags..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
                data-testid="input-search"
              />
            </div>
            
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-medium text-muted-foreground">Categorías:</span>
                <Badge
                  variant={selectedCategory === null ? "default" : "outline"}
                  className="cursor-pointer hover-elevate"
                  onClick={() => setSelectedCategory(null)}
                  data-testid="filter-category-all"
                >
                  Todas
                </Badge>
                {categories.slice(0, 6).map(category => (
                  <Badge
                    key={category}
                    variant={selectedCategory === category ? "default" : "outline"}
                    className="cursor-pointer hover-elevate"
                    onClick={() => setSelectedCategory(category)}
                    data-testid={`filter-category-${category.replace(/\s+/g, '-').toLowerCase()}`}
                  >
                    {category}
                  </Badge>
                ))}
                {categories.length > 6 && (
                  <Badge variant="outline" className="text-xs">
                    +{categories.length - 6} más
                  </Badge>
                )}
              </div>
              
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-medium text-muted-foreground">Dificultad:</span>
                <Badge
                  variant={selectedDifficulty === null ? "default" : "outline"}
                  className="cursor-pointer hover-elevate"
                  onClick={() => setSelectedDifficulty(null)}
                  data-testid="filter-difficulty-all"
                >
                  Todas
                </Badge>
                {difficulties.map(difficulty => (
                  <Badge
                    key={difficulty}
                    variant={selectedDifficulty === difficulty ? "default" : "outline"}
                    className="cursor-pointer hover-elevate"
                    onClick={() => setSelectedDifficulty(difficulty)}
                    data-testid={`filter-difficulty-${difficulty.toLowerCase()}`}
                  >
                    {difficulty}
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Writeups Grid */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-mono font-bold">
              Writeups Disponibles
            </h2>
            <div className="text-sm text-muted-foreground" data-testid="text-results-count">
              {filteredWriteups.length} de {writeups.length} writeups
            </div>
          </div>
          
          {writeups.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-16">
                <Shield className="h-16 w-16 text-muted-foreground mb-6" />
                <h3 className="text-xl font-mono font-medium mb-3">Plataforma Lista</h3>
                <p className="text-muted-foreground text-center max-w-md">
                  La plataforma está configurada y lista para recibir writeups. 
                  Los writeups aparecerán aquí una vez que sean agregados al sistema.
                </p>
                <div className="mt-6 text-sm text-muted-foreground">
                  <p className="font-medium mb-2">Categorías disponibles:</p>
                  <div className="flex flex-wrap gap-1 justify-center max-w-2xl">
                    {availableCategories.slice(0, 8).map(category => (
                      <Badge key={category} variant="outline" className="text-xs">
                        {category}
                      </Badge>
                    ))}
                    <Badge variant="outline" className="text-xs">
                      +{availableCategories.length - 8} más
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          ) : filteredWriteups.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredWriteups.map(writeup => (
                <WriteupCard 
                  key={writeup.id} 
                  writeup={writeup} 
                  onView={onViewWriteup} 
                />
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <Search className="h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium mb-2">No se encontraron writeups</h3>
                <p className="text-muted-foreground text-center">
                  Intenta ajustar tus filtros de búsqueda o términos de búsqueda
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}