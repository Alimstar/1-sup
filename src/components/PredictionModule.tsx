
import React, { useState, useEffect } from 'react';
import { mockNetworkData, refreshMockData, PredictionData } from '@/utils/mockData';

const PredictionModule = () => {
  const [networkData, setNetworkData] = useState(mockNetworkData);
  const [refreshCount, setRefreshCount] = useState(0);
  const [showAllDevices, setShowAllDevices] = useState(false);
  
  useEffect(() => {
    const timer = setInterval(() => {
      setNetworkData(refreshMockData());
      setRefreshCount(prev => prev + 1);
    }, 30000);
    
    return () => clearInterval(timer);
  }, []);
  
  // Sort predictions by failure probability in descending order
  const sortedPredictions = [...networkData.predictions].sort(
    (a, b) => b.failureProbability - a.failureProbability
  );
  
  // Show only high risk devices or all depending on toggle
  const displayedPredictions = showAllDevices 
    ? sortedPredictions 
    : sortedPredictions.filter(p => p.failureProbability > 50);
  
  const getFailureProbabilityColor = (probability: number) => {
    if (probability < 25) return 'text-success';
    if (probability < 50) return 'text-blue-500';
    if (probability < 75) return 'text-warning';
    return 'text-danger';
  };
  
  const getEstimatedTimeText = (hours: number | null) => {
    if (hours === null) return 'Non prévu';
    if (hours < 1) return 'Imminent';
    if (hours === 1) return '~1 heure';
    if (hours < 24) return `~${hours} heures`;
    return `~${Math.round(hours / 24)} jours`;
  };
  
  const renderCriticalMetricsChips = (metrics: string[]) => {
    if (metrics[0] === 'None') {
      return <span className="text-sm text-gray-400">Aucun problème détecté</span>;
    }
    
    return (
      <div className="flex flex-wrap gap-1">
        {metrics.map((metric, index) => (
          <span 
            key={index} 
            className="badge badge-danger"
          >
            {metric}
          </span>
        ))}
      </div>
    );
  };
  
  return (
    <div className="glass-card p-5 animate-fade-in-up">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-medium">Prédiction de Pannes</h2>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            <span className="text-xs text-gray-500">Tous les appareils</span>
            <button 
              onClick={() => setShowAllDevices(!showAllDevices)} 
              className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors focus:outline-none ${showAllDevices ? 'bg-blue-500' : 'bg-gray-200'}`}
            >
              <span 
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${showAllDevices ? 'translate-x-4' : 'translate-x-1'}`} 
              />
            </button>
          </div>
          <button 
            onClick={() => {
              setNetworkData(refreshMockData());
              setRefreshCount(prev => prev + 1);
            }}
            className="p-1 rounded hover:bg-gray-100 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      </div>
      
      <div className="flex flex-wrap gap-2 mb-4">
        <div className="flex-1 min-w-[180px] bg-blue-50 rounded-lg p-3">
          <div className="text-sm text-blue-500 mb-1">Appareils Surveillés</div>
          <div className="text-2xl font-semibold">{networkData.predictionSummary.devicesMonitored}</div>
        </div>
        <div className="flex-1 min-w-[180px] bg-warning/10 rounded-lg p-3">
          <div className="text-sm text-warning mb-1">Appareils à Risque</div>
          <div className="text-2xl font-semibold">{networkData.predictionSummary.devicesAtRisk}</div>
        </div>
        <div className="flex-1 min-w-[180px] bg-gray-50 rounded-lg p-3">
          <div className="text-sm text-gray-500 mb-1">Probabilité Moyenne</div>
          <div className="text-2xl font-semibold">{networkData.predictionSummary.averageFailureProbability}%</div>
        </div>
      </div>
      
      <div className="space-y-3">
        {displayedPredictions.length > 0 ? (
          displayedPredictions.map((prediction, index) => (
            <div 
              key={prediction.deviceId}
              className="bg-white border border-gray-100 rounded-lg p-3 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex justify-between mb-2">
                <div className="font-medium">{prediction.deviceName}</div>
                <div className={`text-sm font-semibold ${getFailureProbabilityColor(prediction.failureProbability)}`}>
                  {prediction.failureProbability}% de risque
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-2 sm:gap-8 text-sm">
                <div>
                  <div className="text-gray-500 mb-1">Délai estimé avant panne</div>
                  <div className="font-medium">
                    {getEstimatedTimeText(prediction.estimatedTimeToFailure)}
                  </div>
                </div>
                
                <div>
                  <div className="text-gray-500 mb-1">Métriques critiques</div>
                  {renderCriticalMetricsChips(prediction.criticalMetrics)}
                </div>
                
                <div className="sm:ml-auto">
                  <div className="text-gray-500 mb-1">Recommandation</div>
                  <div className="font-medium">{prediction.recommendation}</div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-8 text-gray-500">
            Aucun appareil à risque détecté
          </div>
        )}
      </div>
      
      {!showAllDevices && networkData.predictions.length > displayedPredictions.length && (
        <div className="mt-4 text-center">
          <button 
            onClick={() => setShowAllDevices(true)}
            className="text-sm text-blue-500 hover:text-blue-700 transition-colors"
          >
            Afficher tous les appareils ({networkData.predictions.length - displayedPredictions.length} supplémentaires)
          </button>
        </div>
      )}
    </div>
  );
};

export default PredictionModule;
