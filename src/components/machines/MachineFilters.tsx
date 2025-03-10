
import React from 'react';
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, FilterX } from "lucide-react";
import { Button } from "@/components/ui/button";

interface MachineFiltersProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  filterType: string | null;
  onFilterChange: (value: string | null) => void;
  totalMachines: number;
  filteredCount: number;
}

export const MachineFilters = ({ 
  searchTerm, 
  onSearchChange, 
  filterType, 
  onFilterChange,
  totalMachines,
  filteredCount
}: MachineFiltersProps) => {
  const handleReset = () => {
    onSearchChange('');
    onFilterChange(null);
  };

  return (
    <div className="bg-white p-4 border-b">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="relative">
          <Label htmlFor="search" className="sr-only">Search</Label>
          <div className="relative">
            <Search className="absolute left-2 top-3 h-4 w-4 text-gray-400" />
            <Input 
              id="search"
              placeholder="Search by name, IP or location..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-8"
            />
          </div>
        </div>
        
        <div>
          <Label htmlFor="filterType" className="sr-only">Filter by Type</Label>
          <Select 
            value={filterType || ""} 
            onValueChange={(value) => onFilterChange(value === "" ? null : value)}
          >
            <SelectTrigger id="filterType">
              <SelectValue placeholder="Filter by type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="server">Server</SelectItem>
              <SelectItem value="network">Network Equipment</SelectItem>
              <SelectItem value="endpoint">Endpoint</SelectItem>
              <SelectItem value="security">Security</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div className="flex items-end justify-between gap-4">
          <div className="text-sm text-muted-foreground">
            {searchTerm || filterType ? 
              `Showing ${filteredCount} of ${totalMachines} machines` : 
              `${totalMachines} machines total`}
          </div>
          <Button 
            variant="outline" 
            onClick={handleReset}
            className="flex items-center gap-1"
            disabled={!searchTerm && !filterType}
          >
            <FilterX className="h-4 w-4" />
            Reset Filters
          </Button>
        </div>
      </div>
    </div>
  );
};
