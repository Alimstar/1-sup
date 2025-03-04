
export interface User {
  id: string;
  fullName: string;
  email: string;
  password: string;
  role: 'admin' | 'user' | 'supervisor';
}

// Données mockées pour les utilisateurs
export const mockUsers: User[] = [
  {
    id: 'admin1',
    fullName: 'Admin Principal',
    email: 'admin@netvision.fr',
    password: 'admin123',
    role: 'admin'
  },
  {
    id: 'user1',
    fullName: 'Jean Dupont',
    email: 'jean.dupont@netvision.fr',
    password: 'user123',
    role: 'user'
  },
  {
    id: 'user2',
    fullName: 'Marie Martin',
    email: 'marie.martin@netvision.fr',
    password: 'user456',
    role: 'supervisor'
  }
];
