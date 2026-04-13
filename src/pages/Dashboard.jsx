import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { ProductosModule } from '../modules/ProductosModule';
import { UsuariosModule } from '../modules/UsuariosModule';
import { PedidosModule } from '../modules/PedidosModule';
import '../styles/Dashboard.css';

export const Dashboard = () => {
  const { user } = useAuth();
  const [activeModule, setActiveModule] = useState('productos');

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Dashboard - Sistema de Gestión</h1>
        <p>Bienvenido, {user?.name}!</p>
      </div>

      <div className="dashboard-container">
        <aside className="sidebar">
          <nav className="sidebar-nav">
            <h3>Módulos</h3>
            <button
              className={`nav-item ${activeModule === 'productos' ? 'active' : ''}`}
              onClick={() => setActiveModule('productos')}
            >
              📦 Productos
            </button>
            <button
              className={`nav-item ${activeModule === 'usuarios' ? 'active' : ''}`}
              onClick={() => setActiveModule('usuarios')}
            >
              👥 Usuarios
            </button>
            <button
              className={`nav-item ${activeModule === 'pedidos' ? 'active' : ''}`}
              onClick={() => setActiveModule('pedidos')}
            >
              📋 Pedidos
            </button>
          </nav>
        </aside>

        <main className="dashboard-content">
          {activeModule === 'productos' && <ProductosModule />}
          {activeModule === 'usuarios' && <UsuariosModule />}
          {activeModule === 'pedidos' && <PedidosModule />}
        </main>
      </div>
    </div>
  );
};
