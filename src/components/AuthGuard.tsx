import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { ShieldAlert } from 'lucide-react';
import { Button } from '@/src/components/ui/Button';

interface AuthGuardProps {
  children: React.ReactNode;
  allowedRoles?: string[];
}

export function AuthGuard({ children, allowedRoles }: AuthGuardProps) {
  const { user, isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (allowedRoles && user?.role && !allowedRoles.map(r => r.toLowerCase()).includes(user.role.toLowerCase())) {
    return (
      <div className="flex h-full min-h-[50vh] flex-col items-center justify-center p-8 text-center animate-in fade-in duration-300">
        <div className="max-w-md w-full space-y-6">
          <div className="mx-auto w-20 h-20 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-full flex items-center justify-center mb-6">
            <ShieldAlert className="w-10 h-10" />
          </div>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">Access Denied</h2>
          <p className="text-slate-500 dark:text-slate-400 text-lg">
            Your current assigned role (<strong className="text-slate-700 dark:text-slate-300 capitalize">{user.role}</strong>) does not have authorization to view this module.
          </p>
          <div className="pt-4">
            <Button asChild className="w-full h-12 text-base font-medium bg-emerald-600 hover:bg-emerald-700">
              <a href="/dashboard">Return to Dashboard</a>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
