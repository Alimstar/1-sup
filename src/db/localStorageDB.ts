import { DbSchema, Machine, User } from './types';
import { mockMachines } from '@/utils/mockMachines';
import { mockUsers } from '@/utils/mockUsers';

const DB_KEY = 'netVisionDB';

// Initialisation de la base de données
const initializeDB = (): DbSchema => {
  try {
    const existingDB = localStorage.getItem(DB_KEY);
    if (existingDB) {
      const parsedDB = JSON.parse(existingDB);
      return {
        machines: parsedDB.machines.map((machine: any) => ({
          ...machine,
          added_date: new Date(machine.added_date)
        })),
        users: parsedDB.users.map((user: any) => ({
          ...user,
          createdAt: user.createdAt ? new Date(user.createdAt) : undefined
        }))
      };
    }
  } catch (error) {
    console.error('Error initializing database:', error);
  }

  // Si aucune donnée n'existe ou en cas d'erreur, utiliser les données mockées
  const initialData: DbSchema = {
    machines: mockMachines,
    users: mockUsers
  };
  localStorage.setItem(DB_KEY, JSON.stringify(initialData));
  return initialData;
};

// Singleton pour maintenir l'état de la base de données en mémoire
class LocalStorageDB {
  private static instance: LocalStorageDB;
  private data: DbSchema;

  private constructor() {
    this.data = initializeDB();
  }

  public static getInstance(): LocalStorageDB {
    if (!LocalStorageDB.instance) {
      LocalStorageDB.instance = new LocalStorageDB();
    }
    return LocalStorageDB.instance;
  }

  // Sauvegarder les changements dans localStorage
  private saveChanges(): void {
    localStorage.setItem(DB_KEY, JSON.stringify(this.data));
  }

  // Opérations CRUD pour les machines
  public getMachines(): Machine[] {
    return this.data.machines;
  }

  public getMachineById(id: string): Machine | undefined {
    return this.data.machines.find(machine => machine.id === id);
  }

  public addMachine(machine: Omit<Machine, 'id' | 'added_date'>): Machine {
    const newMachine: Machine = {
      ...machine,
      id: `machine${Date.now()}`,
      added_date: new Date()
    };
    this.data.machines.push(newMachine);
    this.saveChanges();
    return newMachine;
  }

  public updateMachine(machine: Machine): Machine {
    const index = this.data.machines.findIndex(m => m.id === machine.id);
    if (index !== -1) {
      this.data.machines[index] = machine;
      this.saveChanges();
      return machine;
    }
    throw new Error(`Machine with id ${machine.id} not found`);
  }

  public deleteMachine(id: string): boolean {
    const initialLength = this.data.machines.length;
    this.data.machines = this.data.machines.filter(machine => machine.id !== id);
    if (this.data.machines.length !== initialLength) {
      this.saveChanges();
      return true;
    }
    return false;
  }

  // Opérations CRUD pour les utilisateurs
  public getUsers(): User[] {
    return this.data.users;
  }

  public getUserById(id: string): User | undefined {
    return this.data.users.find(user => user.id === id);
  }

  public getUserByEmail(email: string): User | undefined {
    return this.data.users.find(user => user.email === email);
  }

  public addUser(user: Omit<User, 'id' | 'createdAt'>): User {
    const newUser: User = {
      ...user,
      id: `user${Date.now()}`,
      createdAt: new Date()
    };
    this.data.users.push(newUser);
    this.saveChanges();
    return newUser;
  }

  public updateUser(user: User): User {
    const index = this.data.users.findIndex(u => u.id === user.id);
    if (index !== -1) {
      this.data.users[index] = user;
      this.saveChanges();
      return user;
    }
    throw new Error(`User with id ${user.id} not found`);
  }

  public deleteUser(id: string): boolean {
    const initialLength = this.data.users.length;
    this.data.users = this.data.users.filter(user => user.id !== id);
    if (this.data.users.length !== initialLength) {
      this.saveChanges();
      return true;
    }
    return false;
  }

  // Réinitialiser la base de données (utile pour les tests ou pour revenir à l'état initial)
  public resetDatabase(): void {
    this.data = {
      machines: mockMachines,
      users: mockUsers
    };
    this.saveChanges();
  }
}

export default LocalStorageDB;
