
import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import Layout from '@/components/Layout';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { saveAs } from 'file-saver';
import { Home, Download, FileText, BarChart3, Calendar, Search, Filter, CheckCircle, XCircle, Clock, Play, Pause } from "lucide-react";
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import notificationService from '@/services/notificationService';
import { generateMockReports, generateScheduledReports, generateReportContent, ReportData, ScheduledReport } from '@/utils/reportUtils';

export default function Reports() {
  const [reportType, setReportType] = useState('activity');
  const [timeRange, setTimeRange] = useState('day');
  const [reportFormat, setReportFormat] = useState('pdf');
  const [isGenerating, setIsGenerating] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');

  const mockReports = useMemo(() => generateMockReports(), []);
  const scheduledReports = useMemo(() => generateScheduledReports(), []);

  const filteredReports = useMemo(() => {
    return mockReports.filter(report => {
      const matchesSearch = report.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesFilter = filterType === 'all' || report.type === filterType;
      return matchesSearch && matchesFilter;
    });
  }, [mockReports, searchTerm, filterType]);

  const handleGenerateReport = () => {
    setIsGenerating(true);

    setTimeout(() => {
      setIsGenerating(false);

      const content = generateReportContent(reportType, getTimeRangeName(timeRange), reportFormat);

      notificationService.addNotification({
        title: 'Rapport généré',
        message: `Le rapport ${getReportTypeName(reportType)} a été généré avec succès.`,
        type: 'success',
        source: 'reports'
      });

      const blob = new Blob([content], { 
        type: reportFormat === 'pdf' ? 'application/pdf' : 'text/plain' 
      });
      saveAs(blob, `Rapport_${reportType}_${new Date().toISOString().split('T')[0]}.${reportFormat}`);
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

  const getTimeRangeName = (range: string): string => {
    switch (range) {
      case 'day': return 'Dernières 24 heures';
      case 'week': return '7 derniers jours';
      case 'month': return '30 derniers jours';
      case 'quarter': return '3 derniers mois';
      case 'year': return 'Année en cours';
      default: return range;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge variant="default" className="bg-green-100 text-green-800"><CheckCircle className="h-3 w-3 mr-1" />Terminé</Badge>;
      case 'failed':
        return <Badge variant="destructive"><XCircle className="h-3 w-3 mr-1" />Échec</Badge>;
      case 'processing':
        return <Badge variant="outline"><Clock className="h-3 w-3 mr-1" />En cours</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getScheduledStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge variant="default" className="bg-blue-100 text-blue-800"><Play className="h-3 w-3 mr-1" />Actif</Badge>;
      case 'paused':
        return <Badge variant="outline"><Pause className="h-3 w-3 mr-1" />Pausé</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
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
            <TabsTrigger value="history">Historique ({filteredReports.length})</TabsTrigger>
            <TabsTrigger value="scheduled">Rapports programmés ({scheduledReports.length})</TabsTrigger>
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
                    <Select value={reportFormat} onValueChange={setReportFormat}>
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
                  <div className="text-2xl font-bold">{mockReports.filter(r => r.type === 'activity').length}</div>
                  <p className="text-xs text-muted-foreground">Générés ce mois-ci</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Rapports de performance</CardTitle>
                  <BarChart3 className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{mockReports.filter(r => r.type === 'performance').length}</div>
                  <p className="text-xs text-muted-foreground">Générés ce mois-ci</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Rapports programmés</CardTitle>
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{scheduledReports.filter(r => r.status === 'active').length}</div>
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
                <div className="flex gap-4 mt-4">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Rechercher un rapport..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-8"
                      />
                    </div>
                  </div>
                  <Select value={filterType} onValueChange={setFilterType}>
                    <SelectTrigger className="w-48">
                      <Filter className="h-4 w-4 mr-2" />
                      <SelectValue placeholder="Filtrer par type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Tous les types</SelectItem>
                      <SelectItem value="activity">Activité</SelectItem>
                      <SelectItem value="performance">Performance</SelectItem>
                      <SelectItem value="incidents">Incidents</SelectItem>
                      <SelectItem value="summary">Récapitulatif</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Nom du rapport</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Format</TableHead>
                      <TableHead>Taille</TableHead>
                      <TableHead>Statut</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredReports.slice(0, 10).map((report) => (
                      <TableRow key={report.id}>
                        <TableCell className="font-medium">{report.name}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className="capitalize">
                            {report.type}
                          </Badge>
                        </TableCell>
                        <TableCell>{report.date}</TableCell>
                        <TableCell>{report.format}</TableCell>
                        <TableCell>{report.size}</TableCell>
                        <TableCell>{getStatusBadge(report.status)}</TableCell>
                        <TableCell>
                          <Button 
                            size="sm" 
                            variant="outline"
                            disabled={report.status !== 'completed'}
                          >
                            <Download className="h-4 w-4 mr-1" /> 
                            Télécharger
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                {filteredReports.length > 10 && (
                  <div className="mt-4 text-center">
                    <Button variant="outline">
                      Afficher plus de rapports ({filteredReports.length - 10} restants)
                    </Button>
                  </div>
                )}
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
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Nom du rapport</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Fréquence</TableHead>
                      <TableHead>Format</TableHead>
                      <TableHead>Prochaine exécution</TableHead>
                      <TableHead>Statut</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {scheduledReports.map((report) => (
                      <TableRow key={report.id}>
                        <TableCell className="font-medium">{report.name}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className="capitalize">
                            {report.type}
                          </Badge>
                        </TableCell>
                        <TableCell>{report.frequency}</TableCell>
                        <TableCell>{report.format}</TableCell>
                        <TableCell>{report.nextRun}</TableCell>
                        <TableCell>{getScheduledStatusBadge(report.status)}</TableCell>
                        <TableCell>
                          <Button size="sm" variant="outline">
                            Modifier
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}
