
import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '@/components/Layout';
import UserList from '@/components/UserList';
import AddUserForm from '@/components/AddUserForm';
import MachineManager from '@/components/MachineManager';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Home, BarChart3 } from "lucide-react";

const UserManagement = () => {
  return (
    <Layout>
      <div className="space-y-6 animate-fade-in-down">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-semibold">Gestion du système</h1>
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
        
        <Tabs defaultValue="users" className="glass-card p-5">
          <TabsList className="mb-6">
            <TabsTrigger value="users">Utilisateurs</TabsTrigger>
            <TabsTrigger value="machines">Machines</TabsTrigger>
          </TabsList>
          
          <TabsContent value="users" className="space-y-6">
            <AddUserForm />
            <UserList />
          </TabsContent>
          
          <TabsContent value="machines" className="space-y-6">
            <MachineManager />
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
};

export default UserManagement;
