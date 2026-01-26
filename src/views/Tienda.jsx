import { useEffect, useState, useContext } from 'react';
import { UserContext } from '../context/UserContext';
import mockData from '../data/mockData.json';


const Tienda = () => {
  //const [productos, setProductos] = useState([]);
  const { productos, addToCart } = useContext(UserContext);

  useEffect(() => {
    // En V1 cargamos directamente del JSON
    // setProductos(mockData.productos);
  }, []);

  // Función para importar imágenes dinámicamente desde assets
  const getImageUrl = (name) => {
    return new URL(`../assets/img/${name}`, import.meta.url).href;
  };

  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <h2 className="display-5 fw-bold text-white mb-0" style={{ letterSpacing: '5px' }}>CATÁLOGO</h2>
        <div className="bg-white mx-auto mt-2" style={{ height: '2px', width: '50px' }}></div>
      </div>

      <div className="row g-4">
        {productos.length > 0 ? (
          productos.map((prod) => (
            <div key={prod.id} className="col-12 col-md-6 col-lg-4">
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
                    <span className="text-secondary small">ID: {prod.id}</span>
                  </div>
                  <p className="card-text text-secondary small flex-grow-1">
                    {prod.descripcion}
                  </p>
                  <h4 className="fw-light mb-3 mt-2">${prod.precio.toLocaleString('es-CL')}</h4>
                  
                  <button onClick={() => addToCart(prod)}
                    className={`btn w-100 rounded-0 py-2 fw-bold ${prod.estado ? 'kajiya-btn' : 'btn-outline-secondary disabled'}`}
                    style={{ letterSpacing: '2px' }}
                  >
                    {prod.stock > 0 ? 'AÑADIR AL CARRITO' : 'AGOTADO'}
                  </button>
                </div>
              </div>
            </div>
          ))
        ): (<p className="text-white text-center">Calentando los hornos... (Cargando productos)</p>)
        }
      </div>
    </div>
  );
};

export default Tienda;