
import { format, subDays, subWeeks, subMonths } from 'date-fns';
import { fr } from 'date-fns/locale';

export interface ReportData {
  id: string;
  name: string;
  type: 'activity' | 'performance' | 'incidents' | 'summary';
  date: string;
  format: string;
  size: string;
  status: 'completed' | 'failed' | 'processing';
}

export interface ScheduledReport {
  id: string;
  name: string;
  type: 'activity' | 'performance' | 'incidents' | 'summary';
  frequency: string;
  format: string;
  nextRun: string;
  status: 'active' | 'paused';
}

export const generateMockReports = (): ReportData[] => {
  const reports: ReportData[] = [];
  const types: Array<'activity' | 'performance' | 'incidents' | 'summary'> = ['activity', 'performance', 'incidents', 'summary'];
  const formats = ['PDF', 'Excel', 'CSV', 'Word'];
  
  for (let i = 0; i < 25; i++) {
    const type = types[Math.floor(Math.random() * types.length)];
    const formatType = formats[Math.floor(Math.random() * formats.length)];
    const date = subDays(new Date(), Math.floor(Math.random() * 30));
    const size = `${(Math.random() * 10 + 0.5).toFixed(1)} MB`;
    
    reports.push({
      id: `report-${i + 1}`,
      name: getReportName(type, date),
      type,
      date: format(date, 'dd/MM/yyyy HH:mm', { locale: fr }),
      format: formatType,
      size,
      status: Math.random() > 0.9 ? 'failed' : 'completed'
    });
  }
  
  return reports.sort((a, b) => new Date(b.date.split(' ')[0].split('/').reverse().join('-')).getTime() - 
                              new Date(a.date.split(' ')[0].split('/').reverse().join('-')).getTime());
};

export const generateScheduledReports = (): ScheduledReport[] => {
  return [
    {
      id: 'sched-1',
      name: 'Rapport de performance hebdomadaire',
      type: 'performance',
      frequency: 'Hebdomadaire (Lundi 08h00)',
      format: 'PDF',
      nextRun: format(subDays(new Date(), -7), 'dd/MM/yyyy à HH:mm', { locale: fr }),
      status: 'active'
    },
    {
      id: 'sched-2',
      name: 'Rapport d\'incidents quotidien',
      type: 'incidents',
      frequency: 'Quotidien (09h00)',
      format: 'Excel',
      nextRun: format(subDays(new Date(), -1), 'dd/MM/yyyy à HH:mm', { locale: fr }),
      status: 'active'
    },
    {
      id: 'sched-3',
      name: 'Rapport récapitulatif mensuel',
      type: 'summary',
      frequency: 'Mensuel (1er du mois 10h00)',
      format: 'PDF',
      nextRun: format(subMonths(new Date(), -1), 'dd/MM/yyyy à HH:mm', { locale: fr }),
      status: 'active'
    },
    {
      id: 'sched-4',
      name: 'Rapport d\'activité bi-hebdomadaire',
      type: 'activity',
      frequency: 'Bi-hebdomadaire (Mercredi 14h00)',
      format: 'CSV',
      nextRun: format(subWeeks(new Date(), -2), 'dd/MM/yyyy à HH:mm', { locale: fr }),
      status: 'paused'
    }
  ];
};

const getReportName = (type: string, date: Date): string => {
  const dateStr = format(date, 'MMMM yyyy', { locale: fr });
  
  switch (type) {
    case 'activity':
      return `Rapport d'activité - ${dateStr}`;
    case 'performance':
      return `Analyse de performance - ${dateStr}`;
    case 'incidents':
      return `Rapport d'incidents - ${dateStr}`;
    case 'summary':
      return `Récapitulatif mensuel - ${dateStr}`;
    default:
      return `Rapport - ${dateStr}`;
  }
};

export const generateReportContent = (type: string, timeRange: string, format: string): string => {
  const content = {
    activity: `# Rapport d'Activité - ${timeRange}

## Résumé Exécutif
Ce rapport présente l'activité du réseau pour la période sélectionnée.

## Métriques Principales
- Trafic total: 2.4 TB
- Connexions actives: 1,247
- Temps de disponibilité: 99.8%
- Incidents résolus: 3

## Analyse Détaillée
### Utilisation de la Bande Passante
- Pic d'utilisation: 15h30 - 847 Mbps
- Utilisation moyenne: 234 Mbps
- Tendance: +12% par rapport à la période précédente

### Performances des Équipements
Tous les équipements fonctionnent dans les paramètres normaux.

## Recommandations
1. Optimiser le trafic aux heures de pointe
2. Planifier la mise à niveau du routeur principal
3. Améliorer la redondance du réseau

Rapport généré le ${new Date().toLocaleDateString('fr-FR')}`,

    performance: `# Rapport de Performance - ${timeRange}

## Indicateurs Clés de Performance
- Latence moyenne: 23ms (-5ms vs période précédente)
- Débit moyen: 456 Mbps
- Taux de perte de paquets: 0.02%
- Disponibilité du service: 99.95%

## Analyse des Tendances
### Évolution de la Latence
La latence a diminué de 5ms grâce aux optimisations récentes.

### Débit Réseau
Augmentation de 8% du débit moyen sur la période.

## Alertes et Incidents
- 2 alertes de latence élevée (résolues)
- 1 incident de connectivité (durée: 4 minutes)

## Actions Correctives Prises
1. Optimisation des routes réseau
2. Mise à jour firmware équipements
3. Ajustement des seuils d'alerte

Rapport généré le ${new Date().toLocaleDateString('fr-FR')}`,

    incidents: `# Rapport d'Incidents - ${timeRange}

## Statistiques des Incidents
- Total des incidents: 7
- Incidents critiques: 1
- Incidents majeurs: 2
- Incidents mineurs: 4
- Temps moyen de résolution: 47 minutes

## Détail des Incidents Critiques
### INC-2025-001 - Panne routeur principal
- Début: 14/04/2025 09:15
- Fin: 14/04/2025 10:02
- Durée: 47 minutes
- Impact: 250 utilisateurs affectés
- Cause: Défaillance alimentation
- Solution: Remplacement bloc alimentation

## Incidents Majeurs
### INC-2025-002 - Latence élevée
- Durée: 23 minutes
- Impact: Dégradation performance
- Résolution: Redémarrage équipement

### INC-2025-003 - Perte connectivité WiFi
- Durée: 18 minutes
- Impact: 45 utilisateurs
- Résolution: Reconfiguration point d'accès

## Mesures Préventives
1. Maintenance préventive programmée
2. Surveillance renforcée
3. Formation équipe support

Rapport généré le ${new Date().toLocaleDateString('fr-FR')}`,

    summary: `# Rapport Récapitulatif - ${timeRange}

## Vue d'Ensemble
Ce rapport synthétise l'état général de l'infrastructure réseau.

## Indicateurs Globaux
- Santé réseau: 94% (Excellent)
- SLA respecté: 99.7%
- Incidents prévenus: 12
- Satisfaction utilisateurs: 4.6/5

## Performance Globale
### Disponibilité
- Objectif: 99.5%
- Réalisé: 99.7%
- Écart: +0.2%

### Sécurité
- Tentatives d'intrusion bloquées: 1,247
- Mise à jour sécurité: 100% appliquées
- Audits sécurité: 2 réalisés

## Évolution des Métriques
### Ce mois vs mois précédent
- Disponibilité: +0.3%
- Performance: +8%
- Incidents: -25%
- Coûts opérationnels: -5%

## Investissements Réalisés
1. Mise à niveau infrastructure: 15k€
2. Nouveaux équipements monitoring: 8k€
3. Formation équipe: 3k€

## Planification Future
### Prochaines étapes
- Q2: Déploiement nouvelle architecture
- Q3: Migration cloud hybride
- Q4: Certification ISO 27001

Rapport généré le ${new Date().toLocaleDateString('fr-FR')}`
  };

  return content[type as keyof typeof content] || content.summary;
};
