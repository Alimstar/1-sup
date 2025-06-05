
import { supabase } from '@/integrations/supabase/client'

export const createDemoUsers = async () => {
  try {
    // Note: Dans un environnement de production, ces utilisateurs seraient créés
    // via l'interface d'administration Supabase ou un script sécurisé
    
    // Pour la démonstration, nous insérons directement les profils
    // Les utilisateurs auth devront être créés manuellement dans Supabase Auth
    const demoProfiles = [
      {
        id: '550e8400-e29b-41d4-a716-446655440000', // UUID fictif pour admin
        full_name: 'Admin Principal',
        email: 'admin@netvision.fr',
        role: 'admin' as const,
        department: 'IT',
        is_active: true
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440001', // UUID fictif pour user1
        full_name: 'Jean Dupont',
        email: 'jean.dupont@netvision.fr',
        role: 'user' as const,
        department: 'Support',
        is_active: true
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440002', // UUID fictif pour user2
        full_name: 'Marie Martin',
        email: 'marie.martin@netvision.fr',
        role: 'supervisor' as const,
        department: 'Opérations',
        is_active: true
      }
    ]

    for (const profile of demoProfiles) {
      const { error } = await supabase
        .from('profiles')
        .upsert(profile, { onConflict: 'id' })

      if (error) {
        console.error('Error creating demo profile:', error)
      }
    }

    console.log('Demo profiles created successfully')
  } catch (error) {
    console.error('Error creating demo users:', error)
  }
}

export const createDemoMachines = async () => {
  try {
    const demoMachines = [
      {
        name: 'Server-MAIN-01',
        ip: '192.168.1.10',
        type: 'server' as const,
        location: 'Salle serveur principale',
        supervised: true,
        added_by: '550e8400-e29b-41d4-a716-446655440000', // Admin ID
        description: 'Serveur principal de l\'infrastructure'
      },
      {
        name: 'Switch-CORE-01',
        ip: '192.168.1.1',
        type: 'network' as const,
        location: 'Baie réseau centrale',
        supervised: true,
        added_by: '550e8400-e29b-41d4-a716-446655440000',
        description: 'Switch principal du réseau'
      },
      {
        name: 'Firewall-EDGE-01',
        ip: '192.168.1.254',
        type: 'security' as const,
        location: 'DMZ',
        supervised: true,
        added_by: '550e8400-e29b-41d4-a716-446655440000',
        description: 'Pare-feu principal'
      }
    ]

    for (const machine of demoMachines) {
      const { error } = await supabase
        .from('machines')
        .insert(machine)

      if (error && error.code !== '23505') { // Ignore duplicate key errors
        console.error('Error creating demo machine:', error)
      }
    }

    console.log('Demo machines created successfully')
  } catch (error) {
    console.error('Error creating demo machines:', error)
  }
}
