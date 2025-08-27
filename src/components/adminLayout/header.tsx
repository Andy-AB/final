
'use client';
import React from 'react';
import { useRouter } from 'next/navigation';
import useAuth from '@/hooks/useAuth';


const Header: React.FC = () => {
  const { user, logout } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push('/login');
  };


  if (!user) {
    return (
      <header className="flex items-center justify-between p-4 bg-white shadow-md h-16">
        <span className="text-gray-500">No autenticado</span>
      </header>
    );
  }

  return (
    <header className="flex items-center justify-between p-4 bg-white shadow-md h-16">
      <div className="flex-1">
        <h1 className="text-2xl font-semibold text-gray-800">Dashboard</h1>
        <p className="text-gray-600 text-sm">Bienvenido, {user.username || user.email || 'Usuario'}!</p>
      </div>
      <div className="flex items-center gap-4">
        <span className="font-medium text-gray-700 text-sm">{user.email}</span>
        <button
          onClick={handleLogout}
          className="ml-2 p-2 rounded-full hover:bg-gray-200 transition-colors"
          title="Cerrar sesión"
        >
          🚪
        </button>
      </div>
    </header>
  );
};

export default Header;