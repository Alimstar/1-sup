
import { useState, useEffect } from 'react';
import { Machine, mockMachines } from '@/utils/mockMachines';

const STORAGE_KEY = 'savedMachines';

export const useMachines = () => {
  const [machines, setMachines] = useState<Machine[]>([]);
  const [filteredMachines, setFilteredMachines] = useState<Machine[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string | null>(null);

  // Load machines from localStorage or use mockMachines on startup
  useEffect(() => {
    const savedMachines = localStorage.getItem(STORAGE_KEY);
    if (savedMachines) {
      try {
        const parsedMachines = JSON.parse(savedMachines).map((machine: any) => ({
          ...machine,
          addedDate: new Date(machine.addedDate)
        }));
        setMachines(parsedMachines);
      } catch (error) {
        console.error('Error loading machines:', error);
        setMachines(mockMachines);
      }
    } else {
      setMachines(mockMachines);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(mockMachines));
    }
  }, []);

  // Update localStorage whenever machines change
  useEffect(() => {
    if (machines.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(machines));
    }
  }, [machines]);

  // Filter and search machines based on searchTerm and filterType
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

  const addMachine = (machine: Machine) => {
    const newMachines = [...machines, machine];
    setMachines(newMachines);
    return newMachines;
  };

  const updateMachine = (updatedMachine: Machine) => {
    const newMachines = machines.map(machine => 
      machine.id === updatedMachine.id ? updatedMachine : machine
    );
    setMachines(newMachines);
    return newMachines;
  };

  const deleteMachine = (id: string) => {
    const newMachines = machines.filter(machine => machine.id !== id);
    setMachines(newMachines);
    return newMachines;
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
