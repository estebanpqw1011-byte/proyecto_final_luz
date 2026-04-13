// Servicio Mock API para simular llamadas al backend
// En producción, esto haría llamadas reales a una API REST

let productos = [
  { id: 1, nombre: 'Filtro de Aire', precio: 15.99, descripcion: 'Filtro de aire de alta calidad', stock: 50, categoria: 'Filtros' },
  { id: 2, nombre: 'Catalizador', precio: 89.99, descripcion: 'Catalizador original', stock: 20, categoria: 'Sistema de Escape' },
  { id: 3, nombre: 'Pastillas de Freno', precio: 45.99, descripcion: 'Pastillas de freno premium', stock: 100, categoria: 'Frenos' },
  { id: 4, nombre: 'Batería 12V', precio: 65.00, descripcion: 'Batería de 12V 7Ah', stock: 30, categoria: 'Ignición' },
  { id: 5, nombre: 'Cadena de Transmisión', precio: 35.99, descripcion: 'Cadena reforzada', stock: 25, categoria: 'Transmisión' },
];

let usuarios = [
  { id: 1, nombre: 'Admin', email: 'admin@motorepuestos.com', rol: 'admin' },
  { id: 2, nombre: 'vendedor', email: 'vendedor@motorepuestos.com', rol: 'vendedor' },
];

let pedidos = [
  { id: 1, usuarioId: 2, fecha: '2024-01-15', total: 150.00, estado: 'entregado', items: [{ productoId: 1, cantidad: 2 }] },
  { id: 2, usuarioId: 2, fecha: '2024-01-20', total: 200.00, estado: 'pendiente', items: [{ productoId: 3, cantidad: 1 }] },
];

// ===== PRODUCTOS =====
export const getProductos = () => {
  return new Promise((resolve) => {
    setTimeout(() => resolve([...productos]), 300);
  });
};

export const getProducto = (id) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const producto = productos.find(p => p.id === parseInt(id));
      producto ? resolve(producto) : reject(new Error('Producto no encontrado'));
    }, 300);
  });
};

export const createProducto = (newProducto) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const producto = { ...newProducto, id: Date.now() };
      productos.push(producto);
      resolve(producto);
    }, 300);
  });
};

export const updateProducto = (id, updatedProducto) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const index = productos.findIndex(p => p.id === parseInt(id));
      if (index !== -1) {
        productos[index] = { ...productos[index], ...updatedProducto };
        resolve(productos[index]);
      } else {
        reject(new Error('Producto no encontrado'));
      }
    }, 300);
  });
};

export const deleteProducto = (id) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const index = productos.findIndex(p => p.id === parseInt(id));
      if (index !== -1) {
        productos.splice(index, 1);
        resolve();
      } else {
        reject(new Error('Producto no encontrado'));
      }
    }, 300);
  });
};

// ===== USUARIOS =====
export const getUsuarios = () => {
  return new Promise((resolve) => {
    setTimeout(() => resolve([...usuarios]), 300);
  });
};

export const getUsuario = (id) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const usuario = usuarios.find(u => u.id === parseInt(id));
      usuario ? resolve(usuario) : reject(new Error('Usuario no encontrado'));
    }, 300);
  });
};

export const createUsuario = (newUsuario) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const usuario = { ...newUsuario, id: Date.now(), rol: 'vendedor' };
      usuarios.push(usuario);
      resolve(usuario);
    }, 300);
  });
};

export const updateUsuario = (id, updatedUsuario) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const index = usuarios.findIndex(u => u.id === parseInt(id));
      if (index !== -1) {
        usuarios[index] = { ...usuarios[index], ...updatedUsuario };
        resolve(usuarios[index]);
      } else {
        reject(new Error('Usuario no encontrado'));
      }
    }, 300);
  });
};

export const deleteUsuario = (id) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const index = usuarios.findIndex(u => u.id === parseInt(id));
      if (index !== -1) {
        usuarios.splice(index, 1);
        resolve();
      } else {
        reject(new Error('Usuario no encontrado'));
      }
    }, 300);
  });
};

// ===== PEDIDOS =====
export const getPedidos = () => {
  return new Promise((resolve) => {
    setTimeout(() => resolve([...pedidos]), 300);
  });
};

export const getPedido = (id) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const pedido = pedidos.find(p => p.id === parseInt(id));
      pedido ? resolve(pedido) : reject(new Error('Pedido no encontrado'));
    }, 300);
  });
};

export const createPedido = (newPedido) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const pedido = { ...newPedido, id: Date.now(), estado: 'pendiente', fecha: new Date().toISOString().split('T')[0] };
      pedidos.push(pedido);
      resolve(pedido);
    }, 300);
  });
};

export const updatePedido = (id, updatedPedido) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const index = pedidos.findIndex(p => p.id === parseInt(id));
      if (index !== -1) {
        pedidos[index] = { ...pedidos[index], ...updatedPedido };
        resolve(pedidos[index]);
      } else {
        reject(new Error('Pedido no encontrado'));
      }
    }, 300);
  });
};

export const deletePedido = (id) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const index = pedidos.findIndex(p => p.id === parseInt(id));
      if (index !== -1) {
        pedidos.splice(index, 1);
        resolve();
      } else {
        reject(new Error('Pedido no encontrado'));
      }
    }, 300);
  });
};
