
import { useState, useEffect } from 'react';
import { Machine } from '@/db/types';
import LocalStorageDB from '@/db/localStorageDB';

export const useMachines = () => {
  const db = LocalStorageDB.getInstance();
  const [machines, setMachines] = useState<Machine[]>([]);
  const [filteredMachines, setFilteredMachines] = useState<Machine[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string | null>(null);

  // Charger les machines depuis la base de données
  useEffect(() => {
    const loadMachines = () => {
      const dbMachines = db.getMachines();
      setMachines(dbMachines);
    };
    
    loadMachines();
  }, []);

  // Filtrer et rechercher les machines
  useEffect(() => {
    let result = [...machines];
    
    if (searchTerm) {
      result = result.filter(machine => 
        machine.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        machine.ip.includes(searchTerm) ||
        machine.location.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    if (filterType && filterType !== 'all') {
      result = result.filter(machine => machine.type === filterType);
    }
    
    setFilteredMachines(result);
  }, [machines, searchTerm, filterType]);

  const addMachine = (machineData: Omit<Machine, 'id' | 'addedDate' | 'addedBy'>) => {
    try {
      const newMachine = db.addMachine({
        ...machineData,
        addedBy: 'admin1' // Simuler l'utilisateur actuel
      });
      setMachines(db.getMachines());
      return true;
    } catch (error) {
      console.error('Error adding machine:', error);
      return false;
    }
  };

  const updateMachine = (updatedMachine: Machine) => {
    try {
      db.updateMachine(updatedMachine);
      setMachines(db.getMachines());
      return true;
    } catch (error) {
      console.error('Error updating machine:', error);
      return false;
    }
  };

  const deleteMachine = (id: string) => {
    try {
      const success = db.deleteMachine(id);
      if (success) {
        setMachines(db.getMachines());
      }
      return success;
    } catch (error) {
      console.error('Error deleting machine:', error);
      return false;
    }
  };

  return {
    machines: filteredMachines.length > 0 || searchTerm || filterType ? filteredMachines : machines,
    allMachines: machines,
    addMachine,
    updateMachine,
    deleteMachine,
    searchTerm,
    setSearchTerm,
    filterType,
    setFilterType
  };
};
