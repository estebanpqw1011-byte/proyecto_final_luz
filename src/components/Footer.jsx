import React from 'react';
import '../styles/Footer.css';

export const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>MotoRepuestos</h3>
          <p>Tienda online de repuestos para motocicletas de calidad.</p>
        </div>
        
        <div className="footer-section">
          <h3>Enlaces Rápidos</h3>
          <ul>
            <li><a href="#productos">Productos</a></li>
            <li><a href="#contacto">Contacto</a></li>
            <li><a href="#soporte">Soporte</a></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h3>Contacto</h3>
          <p>📧 Estebanpqw@gmail.com</p>
          <p>📱 +57 3044831998</p>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; 2026 MotoRepuestos. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
};
