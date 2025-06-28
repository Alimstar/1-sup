
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { BookOpen, TrendingUp, Settings } from "lucide-react";
import LanguageSelector from '@/components/common/LanguageSelector';
import { useLocalizationContext } from '@/contexts/LocalizationContext';

export const DashboardHeader: React.FC = () => {
  const { t } = useLocalizationContext();
  
  return (
    <div className="flex justify-between items-start">
      <div className="space-y-2">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          {t('dashboard')}
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          Surveillance et prédiction en temps réel de votre infrastructure réseau
        </p>
      </div>
      <div className="flex gap-3 items-center">
        <LanguageSelector />
        <Link to="/expert">
          <Button variant="outline" className="flex items-center gap-2 hover-scale bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
            <TrendingUp className="h-4 w-4" />
            Mode Expert
          </Button>
        </Link>
        <Link to="/documentation">
          <Button variant="outline" className="flex items-center gap-2 hover-scale">
            <BookOpen className="h-4 w-4" />
            {t('documentation')}
          </Button>
        </Link>
        <Link to="/gestion">
          <Button className="flex items-center gap-2 hover-scale bg-gradient-to-r from-blue-600 to-purple-600">
            <Settings className="h-4 w-4" />
            {t('management')}
          </Button>
        </Link>
      </div>
    </div>
  );
};
