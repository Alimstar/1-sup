
import React from 'react';
import { cn } from '@/lib/utils';
import { Link } from 'react-router-dom';
import { Gauge, Users, Server, Bell, LogOut, User } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface LayoutProps {
  children: React.ReactNode;
  className?: string;
}

const Layout: React.FC<LayoutProps> = ({ children, className }) => {
  const { user, logout } = useAuth();

  return (
    <div className={cn(
      "min-h-screen bg-gradient-to-br from-blue-50 to-white overflow-hidden",
      className
    )}>
      <div className="max-w-[1920px] mx-auto px-4 md:px-6 lg:px-8 py-6">
        <header className="mb-6 p-1 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-10 w-10 bg-blue-500 rounded-lg flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="h-6 w-6 text-white" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 17H7C4.23858 17 2 14.7614 2 12C2 9.23858 4.23858 7 7 7H9" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                <path d="M15 17H17C19.7614 17 22 14.7614 22 12C22 9.23858 19.7614 7 17 7H15" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                <path d="M8 12H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-medium text-gray-900">NetVision</h1>
              <p className="text-sm text-gray-500">Supervision Réseau</p>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center gap-4">
            <Link 
              to="/" 
              className="flex items-center gap-1 px-3 py-2 rounded-md hover:bg-gray-100 transition-colors"
            >
              <Gauge className="w-4 h-4" />
              <span>Tableau de bord</span>
            </Link>
            <Link 
              to="/gestion" 
              className="flex items-center gap-1 px-3 py-2 rounded-md hover:bg-gray-100 transition-colors"
            >
              <Users className="w-4 h-4" />
              <span>Gestion</span>
            </Link>
            <Link 
              to="/" 
              className="flex items-center gap-1 px-3 py-2 rounded-md hover:bg-gray-100 transition-colors"
            >
              <Server className="w-4 h-4" />
              <span>Équipements</span>
            </Link>
          </nav>
          
          <div className="flex items-center gap-4">
            <div className="relative">
              <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
                <Bell className="h-5 w-5 text-gray-500" />
                <span className="absolute top-0 right-0 h-2 w-2 rounded-full bg-red-500"></span>
              </button>
            </div>
            
            {user && (
              <div className="flex items-center gap-3">
                <div className="hidden md:block text-right">
                  <p className="text-sm font-medium">{user.fullName}</p>
                  <p className="text-xs text-gray-500">{user.role === 'admin' ? 'Administrateur' : user.role === 'supervisor' ? 'Superviseur' : 'Utilisateur'}</p>
                </div>
                
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <div className="h-8 w-8 rounded-full bg-blue-200 flex items-center justify-center text-blue-700 font-medium cursor-pointer">
                      {user.fullName.split(' ').map(n => n[0]).join('')}
                    </div>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Mon compte</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link to="/profile" className="flex items-center gap-2 cursor-pointer">
                        <User className="h-4 w-4" />
                        Profil
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={logout} className="flex items-center gap-2 cursor-pointer text-red-600">
                      <LogOut className="h-4 w-4" />
                      Déconnexion
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            )}
          </div>
        </header>
        <main>
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
