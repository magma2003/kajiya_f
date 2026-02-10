import { useEffect, useState, useContext } from 'react';
import { UserContext } from '../context/UserContext';
import { useLocation,Link} from 'react-router-dom';
import mockData from '../data/mockData.json';


const Tienda = () => {
  const { user } = useContext(UserContext);
  const { productos, addToCart } = useContext(UserContext);
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const categoriaSeleccionada = queryParams.get('categoria');

 /*  useEffect(() => {
    // En V1 cargamos directamente del JSON
     setProductos(mockData.productos);
  }, []); */

  // Función para importar imágenes dinámicamente desde assets
  const getImageUrl = (name) => {
    return new URL(`../assets/img/${name}`, import.meta.url).href;
  };

  // Definir Categorías
  const categorias = [
    { id: 1, nombre: 'Katanas' },
    { id: 2, nombre: 'Tantos' },
    { id: 3, nombre: 'Wakizashis' },
    { id: 4, nombre: 'Tachi' },
    { id: 5, nombre: 'Espadas Largas' },
    { id: 6, nombre: 'Espadas de Madera' }
  ];

  // 1. Estados de filtro
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(1000000);
  const [hideOutOfStock, setHideOutOfStock] = useState(false);

  // 2. Lógica de filtrado
  // const productosFiltrados = productos.filter(p => 
  //   p.precio >= minPrice && 
  //   p.precio <= maxPrice && 
  //   (hideOutOfStock ? p.stock > 0 : true)
  // );

  // Lógica de filtrado 2
   const productosFiltrados = productos.filter(p => {
     const cumplePrecio = p.precio >= minPrice && p.precio <= maxPrice;
     const cumpleStock = hideOutOfStock ? p.stock > 0 : true;
    
     // Si hay una categoría en la URL, filtramos por ella. Si no, mostramos todo.
     const cumpleCategoria = categoriaSeleccionada 
       ? p.categoria_id === Number(categoriaSeleccionada) 
       : true;

     return cumplePrecio && cumpleStock && cumpleCategoria;
   });

return (
    <div className="container py-5">
      {/* --- TÍTULO DINÁMICO --- */}
      <div className="text-center mb-5">
        <h2 className="display-5 fw-bold text-white mb-0 text-uppercase" style={{ letterSpacing: '5px' }}>
          {categoriaSeleccionada 
            ? `CATÁLOGO: ${categorias.find(c => c.id == categoriaSeleccionada)?.nombre || 'Desconocido'}` 
            : 'TODO EL ARMAMENTO'}
        </h2>
        <div className="bg-danger mx-auto mt-2" style={{ height: '3px', width: '80px' }}></div>
      </div>
      
      <div className="row">
        {/* --- SIDEBAR DE FILTROS (Izquierda) --- */}
        <div className="col-lg-3 mb-4">
          <div className="card bg-dark text-white border-secondary p-3 shadow sticky-top" style={{ top: '20px' }}>
            <h5 className="text-danger fw-bold border-bottom border-secondary pb-2 mb-3">
              FILTROS DE FORJA
            </h5>

            <div className="mb-4">
              <label className="form-label small fw-bold text-secondary">PRECIO MÍNIMO: ${minPrice.toLocaleString()}</label>
              <input type="range" className="form-range" min="0" max="500000" step="5000" value={minPrice} onChange={(e) => setMinPrice(Number(e.target.value))} />
            </div>

            <div className="mb-4">
              <label className="form-label small fw-bold text-secondary">PRECIO MÁXIMO: ${maxPrice.toLocaleString()}</label>
              <input type="range" className="form-range" min="0" max="1000000" step="10000" value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} />
            </div>

            <div className="form-check form-switch mt-2">
              <input className="form-check-input" type="checkbox" role="switch" id="stockCheck" checked={hideOutOfStock} onChange={(e) => setHideOutOfStock(e.target.checked)} />
              <label className="form-check-label small" htmlFor="stockCheck">Ocultar armas agotadas</label>
            </div>
            
            <button className="btn btn-sm btn-outline-secondary mt-4 w-100" onClick={() => { setMinPrice(0); setMaxPrice(1000000); setHideOutOfStock(false); }}>
              Limpiar Filtros
            </button>
          </div>
        </div>

        {/* --- GRILLA DE PRODUCTOS (Derecha) --- */}
        <div className="col-lg-9">
          <div className="row g-4">
            {productosFiltrados.length > 0 ? (
              productosFiltrados.map((prod) => (
                <div key={prod.id} className="col-12 col-md-6 col-xl-4">
                  <div className="card h-100 bg-transparent border-secondary text-white rounded-0">
                    <div className="overflow-hidden">
                      <img 
                        src={prod.image_url}
                        className="card-img-top rounded-0" 
                        alt={prod.nombre}
                        style={{ height: '250px', objectFit: 'cover', transition: '0.5s transform' }}
                        onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                        onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                      />
                    </div>
                    <div className="card-body d-flex flex-column">
                      <div className="d-flex justify-content-between align-items-start mb-2">
                        <h5 className="card-title fw-bold mb-0 text-uppercase">{prod.nombre}</h5>
                      </div>
                      <p className="card-text text-secondary small flex-grow-1">{prod.descripcion}</p>
                      <h4 className="fw-light mb-3 mt-2">${prod.precio.toLocaleString('es-CL')}</h4>
                      <button 
                        onClick={() => addToCart(prod)}
                        className={`btn w-100 rounded-0 py-2 fw-bold ${prod.stock > 0 ? 'btn-danger' : 'btn-outline-secondary disabled'}`}
                        style={{ letterSpacing: '2px' }}
                        disabled={prod.stock <= 0 || user?.role === 'admin'}
                      >
                        {user?.role === 'admin' 
                          ? 'MODO MAESTRO' 
                          : prod.stock > 0 
                            ? 'AGREGAR AL CARRITO' 
                            : 'AGOTADO'
                        }
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-12 text-center py-5">
                <p className="text-secondary fs-5">No hay armas que coincidan con estos filtros.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tienda;