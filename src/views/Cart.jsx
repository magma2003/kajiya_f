import { useContext } from 'react';
import { UserContext } from '../context/UserContext';
import { Link, useNavigate } from 'react-router-dom';

const Cart = () => {
  const { cart, removeFromCart, cartTotal, user, limpiarCarrito, realizarCompra } = useContext(UserContext);
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (!user) {
      alert("Debes iniciar sesión para finalizar tu compra");
      navigate('/login');
    } else {
      if (user?.role === 'admin') {
        alert("Un Maestro Forjador no puede comprar sus propias creaciones. Usa una cuenta de cliente.");
        return;
      }
      alert("Procesando tu pedido, maestro forjador...");
      realizarCompra();
      navigate('/tienda');
    }
  };

  if (cart.length === 0) {
    return (
      <div className="container py-5 text-center min-vh-100 d-flex flex-column justify-content-center">
        <h2 className="display-6 fw-bold">TU CARRITO ESTÁ VACÍO</h2>
        <p className="text-secondary mt-3">Parece que aún no has forjado ninguna selección.</p>
        <Link to="/tienda" className="btn btn-outline-light rounded-0 mt-4 px-5 py-2 mx-auto" style={{maxWidth: '300px'}}>
          VOLVER A LA TIENDA
        </Link>
      </div>
    );
  }

  return (
    <div className="container py-5 min-vh-100">
      <h2 className="display-5 fw-bold mb-5 text-uppercase" style={{letterSpacing: '5px'}}>Tu Carrito</h2>
      
      <div className="row g-5">
        <div className="col-lg-8">
          <table className="table table-dark bg-transparent border-secondary align-middle">
            <thead className="text-secondary small text-uppercase">
              <tr>
                <th scope="col" className="border-0">Producto</th>
                <th scope="col" className="border-0">Precio</th>
                <th scope="col" className="border-0">Cant.</th>
                <th scope="col" className="border-0"></th>
              </tr>
            </thead>
            <tbody>
              {cart?.map((item) => (
                <tr key={item.id} className="border-bottom border-secondary">
                  <td className="py-4 d-flex align-items-center">
                    <img src={item.image_url} alt={item.nombre} style={{width: '60px', height: '60px', objectFit: 'cover'}} className="me-3" />
                    <div>
                      <h6 className="mb-0 fw-bold">{item.nombre}</h6>
                      <small className="text-secondary opacity-75 text-uppercase" style={{fontSize: '0.6rem'}}>Ref: {item.id}</small>
                    </div>
                  </td>
                  <td>${item.precio.toLocaleString('es-CL')}</td>
                  <td>{item.quantity}</td>
                  <td className="text-end">
                    <button onClick={() => removeFromCart(item.id)} 
                      className="btn btn-link text-danger p-0" 
                      title="Eliminar producto"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="bi bi-trash3-fill" viewBox="0 0 16 16">
                        <path d="M11 1.5v1h3.5a.5.5 0 0 1 0 1h-.538l-.853 10.66A2 2 0 0 1 11.115 16h-6.23a2 2 0 0 1-1.994-1.84L2.038 3.5H1.5a.5.5 0 0 1 0-1H5v-1A1.5 1.5 0 0 1 6.5 0h3A1.5 1.5 0 0 1 11 1.5m-5 0v1h4v-1a.5.5 0 0 0-.5-.5h-3a.5.5 0 0 0-.5.5M4.5 5.029l.5 8.5a.5.5 0 1 0 .998-.06l-.5-8.5a.5.5 0 1 0-.998.06Zm6.53-.528a.5.5 0 0 0-.528.47l-.5 8.5a.5.5 0 0 0 .998.058l.5-8.5a.5.5 0 0 0-.47-.528ZM8 4.5a.5.5 0 0 0-.5.5v8.5a.5.5 0 0 0 1 0V5a.5.5 0 0 0-.5-.5Z"/>
                      </svg>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Resumen de compra */}
        <div className="col-lg-4">
          <div className="p-4 border border-secondary bg-dark-subtle">
            <h5 className="fw-bold mb-4">RESUMEN</h5>
            <div className="d-flex justify-content-between mb-2">
              <span className="text-secondary">Subtotal</span>
              <span>${cartTotal.toLocaleString('es-CL')}</span>
            </div>
            <div className="d-flex justify-content-between mb-4">
              <span className="text-secondary">Envío</span>
              <span className="text-success small">Gratis</span>
            </div>
            <hr className="border-secondary" />
            <div className="d-flex justify-content-between mb-4 h5 fw-bold">
              <span>TOTAL</span>
              <span className="text-danger">${cartTotal.toLocaleString('es-CL')}</span>
            </div>
            <button 
              onClick={handleCheckout} 
              className="btn btn-danger w-100 rounded-0 py-3 fw-bold shadow"
            >
              {user ? 'FINALIZAR PEDIDO' : 'INICIA SESIÓN PARA COMPRAR'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;