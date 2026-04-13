import React, { useState, useEffect } from 'react';
import * as api from '../services/api';
import '../styles/Module.css';

export const PedidosModule = () => {
  const [pedidos, setPedidos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [productos, setProductos] = useState([]);
  const [usuarios, setUsuarios] = useState([]);
  const [formData, setFormData] = useState({
    usuarioId: '',
    total: '',
    estado: 'pendiente',
    items: [],
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [pedidosData, productosData, usuariosData] = await Promise.all([
        api.getPedidos(),
        api.getProductos(),
        api.getUsuarios(),
      ]);
      setPedidos(pedidosData);
      setProductos(productosData);
      setUsuarios(usuariosData);
      setError('');
    } catch (err) {
      setError('Error al cargar datos');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      if (editingId) {
        await api.updatePedido(editingId, formData);
      } else {
        await api.createPedido(formData);
      }
      await loadData();
      resetForm();
    } catch (err) {
      setError('Error al guardar pedido');
    }
  };

  const handleEdit = (pedido) => {
    setFormData({ ...pedido });
    setEditingId(pedido.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (confirm('¿Seguro que deseas eliminar este pedido?')) {
      try {
        await api.deletePedido(id);
        await loadData();
      } catch (err) {
        setError('Error al eliminar pedido');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      usuarioId: '',
      total: '',
      estado: 'pendiente',
      items: [],
    });
    setEditingId(null);
    setShowForm(false);
  };

  const getNombreUsuario = (id) => {
    const usuario = usuarios.find(u => u.id === id);
    return usuario ? usuario.nombre : 'Desconocido';
  };

  if (loading) return <div className="module-container"><p>Cargando...</p></div>;

  return (
    <div className="module-container">
      <div className="module-header">
        <h2>📋 Gestión de Pedidos</h2>
        <button 
          className="btn btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? 'Cerrar formulario' : '+ Nuevo Pedido'}
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      {showForm && (
        <div className="form-container">
          <h3>{editingId ? 'Editar Pedido' : 'Crear Nuevo Pedido'}</h3>
          <form onSubmit={handleSubmit} className="form-grid">
            <select
              value={formData.usuarioId}
              onChange={(e) => setFormData({ ...formData, usuarioId: parseInt(e.target.value) })}
              required
            >
              <option value="">Seleccionar usuario</option>
              {usuarios.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.nombre}
                </option>
              ))}
            </select>
            <input
              type="number"
              placeholder="Total"
              step="0.01"
              value={formData.total}
              onChange={(e) => setFormData({ ...formData, total: parseFloat(e.target.value) })}
              required
            />
            <select
              value={formData.estado}
              onChange={(e) => setFormData({ ...formData, estado: e.target.value })}
            >
              <option value="pendiente">Pendiente</option>
              <option value="enviado">Enviado</option>
              <option value="entregado">Entregado</option>
              <option value="cancelado">Cancelado</option>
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
              <th>ID</th>
              <th>Usuario</th>
              <th>Fecha</th>
              <th>Total</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {pedidos.map((pedido) => (
              <tr key={pedido.id}>
                <td>#{pedido.id}</td>
                <td>{getNombreUsuario(pedido.usuarioId)}</td>
                <td>{pedido.fecha}</td>
                <td>${pedido.total.toFixed(2)}</td>
                <td>
                  <span className={`badge badge-${pedido.estado}`}>
                    {pedido.estado}
                  </span>
                </td>
                <td>
                  <button
                    className="btn-small btn-edit"
                    onClick={() => handleEdit(pedido)}
                  >
                    ✏️ Editar
                  </button>
                  <button
                    className="btn-small btn-delete"
                    onClick={() => handleDelete(pedido.id)}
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
