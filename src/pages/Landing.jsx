import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/Landing.css';

export const Landing = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="landing">
      <section className="hero-section">
        <div className="hero-content">
          <h1>🏍️ MotoRepuestos</h1>
          <h2>Tu tienda online de confianza para repuestos de motocicletas</h2>
          <p>Encuentra todos los repuestos que necesitas para tu moto al mejor precio</p>
          
          <div className="hero-buttons">
            {isAuthenticated ? (
              <>
                <Link to="/dashboard" className="btn btn-primary">
                  Ir al Dashboard
                </Link>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-primary">
                  Iniciar Sesión
                </Link>
                <Link to="/register" className="btn btn-secondary">
                  Registrarse
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

      <section className="features-section">
        <h2>¿Por qué elegir MotoRepuestos?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">✅</div>
            <h3>Productos de Calidad</h3>
            <p>Solo vendemos repuestos de marcas reconocidas y de primera calidad.</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">🚚</div>
            <h3>Envío Rápido</h3>
            <p>Entrega garantizada en 2-3 días hábiles a toda España.</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">💳</div>
            <h3>Pago Seguro</h3>
            <p>Múltiples formas de pago con total seguridad y protección.</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">📞</div>
            <h3>Atención al Cliente</h3>
            <p>Equipo de soporte disponible para resolver tus dudas.</p>
          </div>
        </div>
      </section>

      <section className="categories-section">
        <h2>Categorías de Productos</h2>
        <div className="categories-grid">
          <div className="category">🔧 Filtros</div>
          <div className="category">❄️ Sistema de Refrigeración</div>
          <div className="category">⛽ Sistema de Combustible</div>
          <div className="category">🔌 Ignición</div>
          <div className="category">🛑 Frenos</div>
          <div className="category">⚙️ Transmisión</div>
        </div>
      </section>

      <section className="cta-section">
        <h2>¿Listo para comprar?</h2>
        <p>Regístrate ahora y accede a nuestro catálogo completo de productos</p>
        {!isAuthenticated && (
          <Link to="/register" className="btn btn-large">
            Crear mi cuenta
          </Link>
        )}
      </section>
    </div>
  );
};
