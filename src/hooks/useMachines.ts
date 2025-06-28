
import { useState, useEffect } from 'react';
import { useSupabaseMachines } from './useSupabaseMachines';
import { Machine } from '@/db/types';

export const useMachines = () => {
  // Utiliser le hook Supabase qui existe déjà
  return useSupabaseMachines();
};
