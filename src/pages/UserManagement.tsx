
import React, { useState } from 'react';
import Layout from '@/components/Layout';
import UserList from '@/components/UserList';
import AddUserForm from '@/components/AddUserForm';
import MachineManager from '@/components/MachineManager';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const UserManagement = () => {
  return (
    <Layout>
      <div className="glass-card p-5 animate-fade-in-down">
        <h1 className="text-2xl font-semibold mb-4">Gestion du système</h1>
        
        <Tabs defaultValue="users" className="w-full">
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
