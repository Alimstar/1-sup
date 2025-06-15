
import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '@/components/Layout';
import ExpertDashboard from '@/components/expert/ExpertDashboard';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Home, BarChart3, Users, Brain, Shield, Network } from "lucide-react";

const ExpertMode = () => {
  return (
    <Layout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex justify-between items-center">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                Mode Expert
              </h1>
              <Badge variant="secondary" className="bg-purple-100 text-purple-700">
                <Brain className="h-3 w-3 mr-1" />
                IA Avancée
              </Badge>
              <Badge variant="outline" className="border-green-500 text-green-700">
                <Shield className="h-3 w-3 mr-1" />
                Sécurisé
              </Badge>
            </div>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              Analyse avancée avec IA, topologie réseau et optimisations automatiques
            </p>
          </div>
          <div className="flex gap-3 items-center">
            <Link to="/">
              <Button variant="outline" className="flex items-center gap-2">
                <Home className="h-4 w-4" />
                Tableau de Bord
              </Button>
            </Link>
            <Link to="/statistiques">
              <Button variant="outline" className="flex items-center gap-2">
                <BarChart3 className="h-4 w-4" />
                Statistiques
              </Button>
            </Link>
            <Link to="/gestion">
              <Button className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                Gestion
              </Button>
            </Link>
          </div>
        </div>
        
        <ExpertDashboard />
      </div>
    </Layout>
  );
};

export default ExpertMode;
