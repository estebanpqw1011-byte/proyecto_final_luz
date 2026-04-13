import React, { useState, useEffect } from 'react';
import * as api from '../services/api';
import '../styles/Module.css';

export const UsuariosModule = () => {
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    rol: 'vendedor',
  });

  useEffect(() => {
    loadUsuarios();
  }, []);

  const loadUsuarios = async () => {
    try {
      setLoading(true);
      const data = await api.getUsuarios();
      setUsuarios(data);
      setError('');
    } catch (err) {
      setError('Error al cargar usuarios');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      if (editingId) {
        await api.updateUsuario(editingId, formData);
      } else {
        await api.createUsuario(formData);
      }
      await loadUsuarios();
      resetForm();
    } catch (err) {
      setError('Error al guardar usuario');
    }
  };

  const handleEdit = (usuario) => {
    setFormData({ ...usuario });
    setEditingId(usuario.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (confirm('¿Seguro que deseas eliminar este usuario?')) {
      try {
        await api.deleteUsuario(id);
        await loadUsuarios();
      } catch (err) {
        setError('Error al eliminar usuario');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      nombre: '',
      email: '',
      rol: 'vendedor',
    });
    setEditingId(null);
    setShowForm(false);
  };

  if (loading) return <div className="module-container"><p>Cargando...</p></div>;

  return (
    <div className="module-container">
      <div className="module-header">
        <h2>👥 Gestión de Usuarios</h2>
        <button 
          className="btn btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? 'Cerrar formulario' : '+ Nuevo Usuario'}
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      {showForm && (
        <div className="form-container">
          <h3>{editingId ? 'Editar Usuario' : 'Crear Nuevo Usuario'}</h3>
          <form onSubmit={handleSubmit} className="form-grid">
            <input
              type="text"
              placeholder="Nombre completo"
              value={formData.nombre}
              onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
              required
            />
            <input
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
            <select
              value={formData.rol}
              onChange={(e) => setFormData({ ...formData, rol: e.target.value })}
            >
              <option value="vendedor">Vendedor</option>
              <option value="admin">Admin</option>
              <option value="cliente">Cliente</option>
            </select>
            <div className="form-actions">
              <button type="submit" className="btn btn-success">
                {editingId ? 'Actualizar' : 'Crear'}
              </button>
              <button type="button" className="btn btn-secondary" onClick={resetForm}>
                Cancelar
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="table-responsive">
        <table className="table">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Email</th>
              <th>Rol</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {usuarios.map((usuario) => (
              <tr key={usuario.id}>
                <td>{usuario.nombre}</td>
                <td>{usuario.email}</td>
                <td>
                  <span className={`badge badge-${usuario.rol}`}>
                    {usuario.rol}
                  </span>
                </td>
                <td>
                  <button
                    className="btn-small btn-edit"
                    onClick={() => handleEdit(usuario)}
                  >
                    ✏️ Editar
                  </button>
                  <button
                    className="btn-small btn-delete"
                    onClick={() => handleDelete(usuario.id)}
                  >
                    🗑️ Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
