
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import { useUsers } from '@/hooks/useUsers';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { LockKeyhole, Mail, Shield, AlertTriangle, X } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { getUserByEmail } = useUsers();
  const { login, authenticate, rememberMe: savedRememberMe } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    setRememberMe(savedRememberMe);
  }, [savedRememberMe]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // Vérifier que les champs sont remplis
      if (!email || !password) {
        setError("Veuillez remplir tous les champs");
        setLoading(false);
        return;
      }

      // Vérifier si l'utilisateur existe et si le mot de passe correspond
      if (!authenticate(email, password)) {
        setError("Email ou mot de passe incorrect");
        setLoading(false);
        return;
      }

      // Rechercher l'utilisateur par email
      const user = getUserByEmail(email);

      // Vérifier si l'utilisateur est actif
      if (user && user.isActive === false) {
        setError("Votre compte a été désactivé. Veuillez contacter un administrateur.");
        setLoading(false);
        return;
      }

      // Connexion réussie
      if (user) {
        login({
          id: user.id,
          fullName: user.fullName,
          email: user.email,
          role: user.role
        }, rememberMe);

        // Afficher un message de succès
        toast({
          title: "Connexion réussie",
          description: `Bienvenue, ${user.fullName}!`
        });

        // Rediriger vers la page d'accueil
        navigate('/');
      }
    } catch (error) {
      console.error('Erreur de connexion:', error);
      setError("Une erreur s'est produite lors de la connexion");
    } finally {
      setLoading(false);
    }
  };

  // Ajoutons une fonction pour remplir automatiquement les informations de démonstration
  const fillDemoCredentials = (userType: 'admin' | 'user') => {
    if (userType === 'admin') {
      setEmail('admin@netvision.fr');
      setPassword('Admin123');
    } else {
      setEmail('jean.dupont@netvision.fr');
      setPassword('User123');
    }
    // Réinitialiser le message d'erreur quand on change les identifiants
    setError(null);
  };

  const dismissError = () => {
    setError(null);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-white p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center h-16 w-16 bg-blue-500 rounded-xl mb-4">
            <Shield className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-2xl font-semibold">NetVision</h1>
          <p className="text-gray-500">Connectez-vous pour accéder au système</p>
        </div>
        
        <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
          {error && (
            <Alert variant="destructive" className="mb-6 pr-12 relative">
              <AlertTriangle className="h-4 w-4" />
              <AlertTitle className="font-medium">Connexion échouée</AlertTitle>
              <AlertDescription>
                {error}
              </AlertDescription>
              <button 
                onClick={dismissError} 
                className="absolute right-4 top-4 rounded-full p-0.5 text-destructive hover:bg-destructive/10"
              >
                <X className="h-4 w-4" />
              </button>
            </Alert>
          )}
          
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email">Adresse email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="votre.email@netvision.fr"
                  className="pl-10"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={loading}
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="password">Mot de passe</Label>
              <div className="relative">
                <LockKeyhole className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input 
                  id="password" 
                  type="password" 
                  placeholder="••••••••"
                  className="pl-10"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={loading}
                />
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Checkbox 
                id="rememberMe" 
                checked={rememberMe} 
                onCheckedChange={(checked) => setRememberMe(checked as boolean)}
              />
              <Label htmlFor="rememberMe" className="text-sm cursor-pointer">
                Se souvenir de moi
              </Label>
            </div>
            
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Connexion en cours..." : "Se connecter"}
            </Button>
          </form>
          
          <div className="mt-6 pt-4 border-t border-gray-100 text-center text-sm text-gray-500">
            <p>Pour une démonstration, utilisez:</p>
            <div className="mt-2 space-y-2">
              <div className="flex flex-col sm:flex-row sm:space-x-2 justify-center">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="text-xs"
                  onClick={() => fillDemoCredentials('admin')}
                >
                  Connexion Admin
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="text-xs mt-2 sm:mt-0"
                  onClick={() => fillDemoCredentials('user')}
                >
                  Connexion Utilisateur
                </Button>
              </div>
              <p><strong>Admin:</strong> admin@netvision.fr / Admin123</p>
              <p><strong>Utilisateur:</strong> jean.dupont@netvision.fr / User123</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
