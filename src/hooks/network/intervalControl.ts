
import { notifyIntervalInvalid, notifyIntervalUpdated } from './notification';
import { NetworkMonitoringStatus } from './types';

export const setPollingInterval = (
  interval: number,
  setMonitoringStatus: React.Dispatch<React.SetStateAction<NetworkMonitoringStatus>>
) => {
  if (interval < 5) {
    notifyIntervalInvalid();
    return;
  }
  
  setMonitoringStatus(prev => ({
    ...prev,
    pollingInterval: interval
  }));
  
  notifyIntervalUpdated(interval);
};
