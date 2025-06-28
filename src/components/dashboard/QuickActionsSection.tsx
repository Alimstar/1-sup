
import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent } from "@/components/ui/card";
import { BarChart3, Users, BookOpen, FileText } from "lucide-react";
import { useLocalizationContext } from '@/contexts/LocalizationContext';

export const QuickActionsSection: React.FC = () => {
  const { t } = useLocalizationContext();
  
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <Link to="/statistiques">
        <Card className="hover:shadow-lg transition-all duration-200 hover:scale-105 cursor-pointer border-2 border-transparent hover:border-blue-200">
          <CardContent className="p-4 text-center">
            <BarChart3 className="h-8 w-8 mx-auto mb-2 text-blue-600" />
            <p className="font-medium">{t('statistics')}</p>
            <p className="text-sm text-muted-foreground">Analyses détaillées</p>
          </CardContent>
        </Card>
      </Link>
      
      <Link to="/rapports">
        <Card className="hover:shadow-lg transition-all duration-200 hover:scale-105 cursor-pointer border-2 border-transparent hover:border-green-200">
          <CardContent className="p-4 text-center">
            <FileText className="h-8 w-8 mx-auto mb-2 text-green-600" />
            <p className="font-medium">{t('reports')}</p>
            <p className="text-sm text-muted-foreground">Rapports générés</p>
          </CardContent>
        </Card>
      </Link>
      
      <Link to="/documentation">
        <Card className="hover:shadow-lg transition-all duration-200 hover:scale-105 cursor-pointer border-2 border-transparent hover:border-orange-200">
          <CardContent className="p-4 text-center">
            <BookOpen className="h-8 w-8 mx-auto mb-2 text-orange-600" />
            <p className="font-medium">{t('documentation')}</p>
            <p className="text-sm text-muted-foreground">Guide utilisateur</p>
          </CardContent>
        </Card>
      </Link>
      
      <Link to="/gestion">
        <Card className="hover:shadow-lg transition-all duration-200 hover:scale-105 cursor-pointer border-2 border-transparent hover:border-purple-200">
          <CardContent className="p-4 text-center">
            <Users className="h-8 w-8 mx-auto mb-2 text-purple-600" />
            <p className="font-medium">{t('management')}</p>
            <p className="text-sm text-muted-foreground">Administration</p>
          </CardContent>
        </Card>
      </Link>
    </div>
  );
};
