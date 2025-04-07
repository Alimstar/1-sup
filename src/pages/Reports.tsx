
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '@/components/Layout';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { saveAs } from 'file-saver';
import { Home, Download, FileText, FileBar, Calendar, BarChart3 } from "lucide-react";
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import notificationService from '@/services/notificationService';

export default function Reports() {
  const [reportType, setReportType] = useState('activity');
  const [timeRange, setTimeRange] = useState('day');
  const [format, setFormat] = useState('pdf');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerateReport = () => {
    setIsGenerating(true);

    // Simuler la génération d'un rapport
    setTimeout(() => {
      setIsGenerating(false);

      // Notification de rapport généré
      notificationService.addNotification({
        title: 'Rapport généré',
        message: `Le rapport ${getReportTypeName(reportType)} a été généré avec succès.`,
        type: 'success',
        source: 'reports'
      });

      // Simuler un téléchargement
      const blob = new Blob(['Contenu du rapport simulé'], { type: 'text/plain' });
      saveAs(blob, `Rapport_${reportType}_${new Date().toISOString().split('T')[0]}.${format}`);
    }, 2000);
  };

  const getReportTypeName = (type: string): string => {
    switch (type) {
      case 'activity': return "d'activité";
      case 'performance': return "de performance";
      case 'incidents': return "d'incidents";
      case 'summary': return "récapitulatif";
      default: return "";
    }
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-semibold">Rapports et Exports</h1>
          <div className="flex gap-3">
            <Link to="/">
              <Button variant="outline" className="flex items-center gap-2">
                <Home className="h-4 w-4" />
                Tableau de Bord
              </Button>
            </Link>
            <Link to="/statistiques">
              <Button className="flex items-center gap-2">
                <BarChart3 className="h-4 w-4" />
                Statistiques
              </Button>
            </Link>
          </div>
        </div>

        <Tabs defaultValue="generate" className="w-full">
          <TabsList className="mb-4">
            <TabsTrigger value="generate">Générer un rapport</TabsTrigger>
            <TabsTrigger value="history">Historique</TabsTrigger>
            <TabsTrigger value="scheduled">Rapports programmés</TabsTrigger>
          </TabsList>

          <TabsContent value="generate" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Générer un nouveau rapport</CardTitle>
                <CardDescription>
                  Sélectionnez le type de rapport et la période souhaitée
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Type de rapport</label>
                    <Select value={reportType} onValueChange={setReportType}>
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionner un type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="activity">Rapport d'activité</SelectItem>
                        <SelectItem value="performance">Rapport de performance</SelectItem>
                        <SelectItem value="incidents">Rapport d'incidents</SelectItem>
                        <SelectItem value="summary">Rapport récapitulatif</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Période</label>
                    <Select value={timeRange} onValueChange={setTimeRange}>
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionner une période" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="day">Dernières 24 heures</SelectItem>
                        <SelectItem value="week">7 derniers jours</SelectItem>
                        <SelectItem value="month">30 derniers jours</SelectItem>
                        <SelectItem value="quarter">3 derniers mois</SelectItem>
                        <SelectItem value="year">Année en cours</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Format</label>
                    <Select value={format} onValueChange={setFormat}>
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionner un format" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pdf">PDF</SelectItem>
                        <SelectItem value="xlsx">Excel</SelectItem>
                        <SelectItem value="csv">CSV</SelectItem>
                        <SelectItem value="docx">Word</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Button 
                  onClick={handleGenerateReport} 
                  disabled={isGenerating}
                  className="w-full md:w-auto mt-4"
                >
                  {isGenerating ? (
                    <>Génération en cours...</>
                  ) : (
                    <>
                      <Download className="h-4 w-4 mr-2" />
                      Générer et télécharger
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Rapports d'activité</CardTitle>
                  <FileText className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">28</div>
                  <p className="text-xs text-muted-foreground">Générés ce mois-ci</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Rapports de performance</CardTitle>
                  <FileBar className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">12</div>
                  <p className="text-xs text-muted-foreground">Générés ce mois-ci</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Rapports programmés</CardTitle>
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">3</div>
                  <p className="text-xs text-muted-foreground">En cours d'exécution</p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="history">
            <Card>
              <CardHeader>
                <CardTitle>Historique des rapports</CardTitle>
                <CardDescription>
                  Rapports générés ces 30 derniers jours
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="border rounded-md">
                  <div className="flex items-center p-4 border-b">
                    <div className="flex-1">Rapport de performance mensuel</div>
                    <div className="flex-1">01/04/2025</div>
                    <div className="flex-1">PDF</div>
                    <Button size="sm" variant="outline" className="ml-auto">
                      <Download className="h-4 w-4 mr-1" /> Télécharger
                    </Button>
                  </div>
                  <div className="flex items-center p-4 border-b">
                    <div className="flex-1">Rapport d'incidents hebdomadaire</div>
                    <div className="flex-1">01/04/2025</div>
                    <div className="flex-1">Excel</div>
                    <Button size="sm" variant="outline" className="ml-auto">
                      <Download className="h-4 w-4 mr-1" /> Télécharger
                    </Button>
                  </div>
                  <div className="flex items-center p-4">
                    <div className="flex-1">Rapport d'activité journalier</div>
                    <div className="flex-1">31/03/2025</div>
                    <div className="flex-1">PDF</div>
                    <Button size="sm" variant="outline" className="ml-auto">
                      <Download className="h-4 w-4 mr-1" /> Télécharger
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="scheduled">
            <Card>
              <CardHeader>
                <CardTitle>Rapports programmés</CardTitle>
                <CardDescription>
                  Configuration des rapports automatiques
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="border rounded-md">
                  <div className="flex items-center p-4 border-b">
                    <div className="flex-1">Rapport de performance</div>
                    <div className="flex-1">Hebdomadaire (Lundi)</div>
                    <div className="flex-1">PDF</div>
                    <Button size="sm" variant="outline" className="ml-auto">
                      Modifier
                    </Button>
                  </div>
                  <div className="flex items-center p-4 border-b">
                    <div className="flex-1">Rapport d'incidents</div>
                    <div className="flex-1">Quotidien</div>
                    <div className="flex-1">Excel</div>
                    <Button size="sm" variant="outline" className="ml-auto">
                      Modifier
                    </Button>
                  </div>
                  <div className="flex items-center p-4">
                    <div className="flex-1">Rapport récapitulatif</div>
                    <div className="flex-1">Mensuel (1er)</div>
                    <div className="flex-1">PDF</div>
                    <Button size="sm" variant="outline" className="ml-auto">
                      Modifier
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}
