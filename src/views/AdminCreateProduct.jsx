import { useState, useContext } from 'react';
import { UserContext } from '../context/UserContext';
import { useNavigate } from 'react-router-dom';

const AdminCreateProduct = () => {
  const { token, fetchProductos } = useContext(UserContext);
  const navigate = useNavigate();
  const API_BASE_URL = import.meta.env.VITE_API_URL;
  
  const categorias = [
    { id: 1, nombre: 'Katanas' },
    { id: 2, nombre: 'Tantos' },
    { id: 3, nombre: 'Wakizashis' },
    { id: 4, nombre: 'Dagas' },
    { id: 5, nombre: 'Espadas Largas' },
    { id: 6, nombre: 'Espadas de Madera' }
  ];

  const [product, setProduct] = useState({
    nombre: '',
    descripcion: '',
    precio: '',
    stock: '',
    image_url: '',
    categoria_id: ''
  });

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validación de seguridad manual
    if (product.precio < 0 || product.stock < 0) {
        return alert("El precio y el stock deben ser números positivos, maestro forjador.");
    }

    try {
      const response = await fetch(`${API_BASE_URL}/productos`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(product)
      });

      if (response.ok) {
        alert("¡Nueva katana forjada con éxito!");
        await fetchProductos();
        navigate('/tienda');
      } else {
        const errorData = await response.json();
        alert(errorData.error || "Error al crear producto");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("La forja está apagada (Error de conexión)");
    }
  };

  return (
    <div className="container py-5 min-vh-100">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card bg-dark text-white border-danger shadow-lg p-4">
            <h2 className="fw-bold text-center mb-4 border-bottom border-danger pb-3">NUEVA FORJA</h2>
            
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label small text-secondary">NOMBRE DE LA KATANA</label>
                <input type="text" name="nombre" className="form-control bg-transparent text-white border-secondary rounded-0" 
                  onChange={handleChange} required placeholder="Ej: Muramasa Cursed Blade" />
              </div>

              <div className="mb-3">
                <label className="form-label small text-secondary">DESCRIPCIÓN TÉCNICA</label>
                <textarea name="descripcion" className="form-control bg-transparent text-white border-secondary rounded-0" 
                  onChange={handleChange} rows="3" required placeholder="Tipo de acero, dureza, materiales..."></textarea>
              </div>

              <div className="mb-3">
                <label className="form-label small text-secondary">CATEGORÍA DE ARMA</label>
                <select 
                  className="form-select bg-dark text-white border-secondary"
                  value={product.categoria_id}
                  onChange={(e) => setProduct({...product, categoria_id: e.target.value})}
                  required
                >
                  <option value="">Selecciona una categoría...</option>
                  {categorias.map(cat => (
                    <option key={cat.id} value={cat.id}>
                      {cat.nombre.toUpperCase()}
                    </option>
                  ))}
                </select>
              </div>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label small text-secondary">PRECIO (USD)</label>
                  <input type="number" name="precio" min="0" defaultValue={0} className="form-control bg-transparent text-white border-secondary rounded-0" 
                    onChange={handleChange} required />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label small text-secondary">STOCK DISPONIBLE</label>
                  <input type="number" name="stock" min="0" defaultValue={0} className="form-control bg-transparent text-white border-secondary rounded-0" 
                    onChange={handleChange} required />
                </div>
              </div>

              <div className="mb-4">
                <label className="form-label small text-secondary">URL DE LA IMAGEN</label>
                <input type="url" name="image_url" className="form-control bg-transparent text-white border-secondary rounded-0" 
                  onChange={handleChange} required placeholder="https://..." />
              </div>

              <button type="submit" className="btn btn-danger w-100 rounded-0 fw-bold py-2">
                REGISTRAR EN CATÁLOGO
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminCreateProduct;