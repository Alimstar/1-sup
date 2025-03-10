
import { useState, useEffect } from 'react';
import { Machine, mockMachines } from '@/utils/mockMachines';

const STORAGE_KEY = 'savedMachines';

export const useMachines = () => {
  const [machines, setMachines] = useState<Machine[]>([]);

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

  return {
    machines,
    setMachines
  };
};
