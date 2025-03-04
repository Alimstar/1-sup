
export interface User {
  id: string;
  fullName: string;
  email: string;
  password: string;
  role: 'admin' | 'user' | 'supervisor';
  department?: string;
  isActive?: boolean;
  createdAt?: Date;
}

// Données mockées pour les utilisateurs
export const mockUsers: User[] = [
  {
    id: 'admin1',
    fullName: 'Admin Principal',
    email: 'admin@netvision.fr',
    password: 'Admin123',
    role: 'admin',
    department: 'IT',
    isActive: true,
    createdAt: new Date(2023, 5, 15)
  },
  {
    id: 'user1',
    fullName: 'Jean Dupont',
    email: 'jean.dupont@netvision.fr',
    password: 'User123',
    role: 'user',
    department: 'Support',
    isActive: true,
    createdAt: new Date(2023, 7, 22)
  },
  {
    id: 'user2',
    fullName: 'Marie Martin',
    email: 'marie.martin@netvision.fr',
    password: 'Super456',
    role: 'supervisor',
    department: 'Opérations',
    isActive: true,
    createdAt: new Date(2023, 8, 10)
  },
  {
    id: 'user3',
    fullName: 'Lucas Bernard',
    email: 'lucas.bernard@netvision.fr',
    password: 'User789',
    role: 'user',
    department: 'Maintenance',
    isActive: false,
    createdAt: new Date(2023, 9, 5)
  },
  {
    id: 'user4',
    fullName: 'Sophie Petit',
    email: 'sophie.petit@netvision.fr',
    password: 'User567',
    role: 'user',
    department: 'Support',
    isActive: true,
    createdAt: new Date(2023, 10, 18)
  }
];
