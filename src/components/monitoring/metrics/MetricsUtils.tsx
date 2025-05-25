
import React from 'react';

export const generateHistoricData = (current: number, hours: number = 12) => {
  const data = [];
  for (let i = hours; i >= 0; i--) {
    const variance = Math.random() * 20 - 10;
    const value = Math.max(0, Math.min(100, current + variance));
    data.push({
      time: `${i}h`,
      value: Math.round(value)
    });
  }
  return data;
};
