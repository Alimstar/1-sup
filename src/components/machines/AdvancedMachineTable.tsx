
import React, { memo, useState, useMemo } from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Machine } from '@/db/types';
import { Edit, Trash2, Eye, Search, Filter, TrendingUp, Server, Wifi } from "lucide-react";
import { cn } from '@/lib/utils';

interface AdvancedMachineTableProps {
  machines: Machine[];
  statistics: {
    total: number;
    supervised: number;
    byType: Record<string, number>;
    online: number;
    offline: number;
  };
  onEdit: (machine: Machine) => void;
  onDelete: (id: string) => void;
  onView: (machine: Machine) => void;
  isLoading?: boolean;
}

const MachineRow = memo(({ 
  machine, 
  onEdit, 
  onDelete, 
  onView 
}: { 
  machine: Machine;
  onEdit: (machine: Machine) => void;
  onDelete: (id: string) => void;
  onView: (machine: Machine) => void;
}) => {
  const getTypeColor = (type: string) => {
    switch (type) {
      case 'server': return 'bg-blue-500';
      case 'network': return 'bg-green-500';
      case 'endpoint': return 'bg-yellow-500';
      case 'security': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'server': return <Server className="h-3 w-3" />;
      case 'network': return <Wifi className="h-3 w-3" />;
      default: return <Server className="h-3 w-3" />;
    }
  };

  return (
    <TableRow className="hover:bg-muted/50 transition-colors animate-fade-in">
      <TableCell className="font-medium">{machine.name}</TableCell>
      <TableCell>
        <Badge variant="outline" className={cn("text-white", getTypeColor(machine.type))}>
          {getTypeIcon(machine.type)}
          <span className="ml-1 capitalize">{machine.type}</span>
        </Badge>
      </TableCell>
      <TableCell className="font-mono text-sm">{machine.ip}</TableCell>
      <TableCell>{machine.location}</TableCell>
      <TableCell>
        <Badge variant={machine.supervised ? "default" : "secondary"}>
          {machine.supervised ? "Oui" : "Non"}
        </Badge>
      </TableCell>
      <TableCell className="text-sm text-muted-foreground">
        {machine.addedDate ? new Date(machine.addedDate).toLocaleDateString('fr-FR') : '-'}
      </TableCell>
      <TableCell>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onView(machine)}
            className="h-8 w-8 hover-scale"
          >
            <Eye className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onEdit(machine)}
            className="h-8 w-8 hover-scale"
          >
            <Edit className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onDelete(machine.id)}
            className="h-8 w-8 hover-scale text-red-500 hover:text-red-700"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </TableCell>
    </TableRow>
  );
});

MachineRow.displayName = 'MachineRow';

export const AdvancedMachineTable = memo<AdvancedMachineTableProps>(({
  machines,
  statistics,
  onEdit,
  onDelete,
  onView,
  isLoading
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [sortField, setSortField] = useState<keyof Machine>('name');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');

  const filteredAndSortedMachines = useMemo(() => {
    let filtered = machines.filter(machine => {
      const matchesSearch = machine.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           machine.ip.includes(searchTerm) ||
                           machine.location.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesType = typeFilter === 'all' || machine.type === typeFilter;
      
      return matchesSearch && matchesType;
    });

    filtered.sort((a, b) => {
      const aValue = a[sortField];
      const bValue = b[sortField];
      
      if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });

    return filtered;
  }, [machines, searchTerm, typeFilter, sortField, sortDirection]);

  const handleSort = (field: keyof Machine) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardHeader className="pb-2">
                <div className="h-4 bg-muted rounded w-3/4"></div>
              </CardHeader>
              <CardContent>
                <div className="h-8 bg-muted rounded w-1/2"></div>
              </CardContent>
            </Card>
          ))}
        </div>
        <Card>
          <CardContent className="p-6">
            <div className="space-y-4">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="h-12 bg-muted rounded animate-pulse"></div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="hover-scale">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{statistics.total}</div>
            <div className="flex items-center text-xs text-muted-foreground">
              <TrendingUp className="h-3 w-3 mr-1" />
              Machines
            </div>
          </CardContent>
        </Card>

        <Card className="hover-scale">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Surveillées</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{statistics.supervised}</div>
            <div className="text-xs text-muted-foreground">
              {Math.round((statistics.supervised / statistics.total) * 100)}% du total
            </div>
          </CardContent>
        </Card>

        <Card className="hover-scale">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">En ligne</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{statistics.online}</div>
            <div className="text-xs text-muted-foreground">Actives</div>
          </CardContent>
        </Card>

        <Card className="hover-scale">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Hors ligne</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{statistics.offline}</div>
            <div className="text-xs text-muted-foreground">Inactives</div>
          </CardContent>
        </Card>
      </div>

      {/* Filtres et recherche */}
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row gap-4 items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Rechercher par nom, IP ou localisation..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous les types</SelectItem>
                  <SelectItem value="server">Serveur</SelectItem>
                  <SelectItem value="network">Réseau</SelectItem>
                  <SelectItem value="endpoint">Point final</SelectItem>
                  <SelectItem value="security">Sécurité</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead 
                    className="cursor-pointer hover:bg-muted/50"
                    onClick={() => handleSort('name')}
                  >
                    Nom {sortField === 'name' && (sortDirection === 'asc' ? '↑' : '↓')}
                  </TableHead>
                  <TableHead 
                    className="cursor-pointer hover:bg-muted/50"
                    onClick={() => handleSort('type')}
                  >
                    Type {sortField === 'type' && (sortDirection === 'asc' ? '↑' : '↓')}
                  </TableHead>
                  <TableHead 
                    className="cursor-pointer hover:bg-muted/50"
                    onClick={() => handleSort('ip')}
                  >
                    IP {sortField === 'ip' && (sortDirection === 'asc' ? '↑' : '↓')}
                  </TableHead>
                  <TableHead 
                    className="cursor-pointer hover:bg-muted/50"
                    onClick={() => handleSort('location')}
                  >
                    Localisation {sortField === 'location' && (sortDirection === 'asc' ? '↑' : '↓')}
                  </TableHead>
                  <TableHead>Surveillée</TableHead>
                  <TableHead>Ajoutée le</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredAndSortedMachines.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                      {searchTerm || typeFilter !== 'all' 
                        ? "Aucune machine ne correspond aux critères de recherche"
                        : "Aucune machine configurée"
                      }
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredAndSortedMachines.map((machine) => (
                    <MachineRow
                      key={machine.id}
                      machine={machine}
                      onEdit={onEdit}
                      onDelete={onDelete}
                      onView={onView}
                    />
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
});

AdvancedMachineTable.displayName = 'AdvancedMachineTable';
