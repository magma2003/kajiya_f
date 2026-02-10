import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useContext } from 'react';
import logo from '../assets/img/kajiya.jpg'; 
import { UserContext } from '../context/UserContext';

const Navbar = () => {
  const { user, logout, cart } = useContext(UserContext);
  const navigate = useNavigate();
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const categoriaActiva = queryParams.get('categoria');

  const categorias = [
    { id: 1, nombre: 'Katanas' },
    { id: 2, nombre: 'Tantos' },
    { id: 3, nombre: 'Wakizashis' },
    { id: 4, nombre: 'Tachi' },
    { id: 5, nombre: 'Espadas Largas' },
    { id: 6, nombre: 'Espadas de Madera' }
  ];

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-black py-3 border-bottom border-dark">
      <div className="container px-4">
        <Link className="navbar-brand d-flex align-items-center" to="/">
          <img src={logo} alt="Logo" width="40" className="me-2" />
          <div className="d-flex flex-column lh-1">
            <span className="fw-bold fs-4 text-white">Kajiya</span>
            <small className="text-secondary" style={{ fontSize: '0.65rem' }}>The Artisan Blade</small>
          </div>
        </Link>

        <button className="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav mx-auto">
            {/* <li className="nav-item">
              <Link className="nav-link px- text-secondary-emphasis small text-uppercase" to="/tienda">Katanas</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link px-3 text-secondary-emphasis small text-uppercase" to="/tienda">Cuchillos</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link px-3 text-secondary-emphasis small text-uppercase" to="/tienda">Wakizashis</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link px-3 text-secondary-emphasis small text-uppercase" to="/">Nosotros</Link>
            </li> */}

            {/* Link a Todo el Catálogo */}
            <li className="nav-item">
              <Link 
                className={`nav-link px-2 small text-uppercase ${!categoriaActiva ? 'text-white fw-bold' : 'text-secondary-emphasis'}`} 
                to="/tienda"
              >
                Todo
              </Link>
            </li>
            {/* Mapeo de Categorías con LI */}
            {categorias.map((cat) => (
              <li key={cat.id} className="nav-item">
                <Link 
                  className={`nav-link px-2 small text-uppercase ${categoriaActiva == cat.id ? 'text-danger fw-bold' : 'text-secondary-emphasis'}`} 
                  to={`/tienda?categoria=${cat.id}`}
                >
                  {cat.nombre}
                </Link>
              </li>
            ))}

            {/* 🛡️ LINK EXCLUSIVO PARA ADMIN */}
            {user?.role === 'admin' && (
              <li className="nav-item">
                <Link className="nav-link px-3 small text-uppercase text-warning fw-bold" to="/admin/nuevo-producto">
                  + Crear Producto
                </Link>
              </li>
            )}
          </ul>

          <div className="d-flex align-items-center gap-4">
            <Link to="/cart" className="text-white text-decoration-none position-relative">
              <i className="bi bi-cart3 fs-5"></i>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="bi bi-cart" viewBox="0 0 16 16">
                <path d="M0 1.5A.5.5 0 0 1 .5 1H2a.5.5 0 0 1 .485.379L2.89 3H14.5a.5.5 0 0 1 .491.592l-1.5 8A.5.5 0 0 1 13 12H4a.5.5 0 0 1-.491-.408L2.01 3.607 1.61 2H.5a.5.5 0 0 1-.5-.5M3.102 4l1.313 7h8.17l1.313-7zM5 12a2 2 0 1 0 0 4 2 2 0 0 0 0-4m7 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4m-7 1a1 1 0 1 1 0 2 1 1 0 0 1 0-2m7 1a1 1 0 1 1 0 2 1 1 0 0 1 0-2"/>
              </svg>

              {totalItems > 0 && (
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" style={{ fontSize: '0.6rem' }}>
                  {totalItems}
                </span>
              )}
            </Link>
   
            {user ? (
              <div className="d-flex align-items-center gap-3">
                <Link to="/perfil" className="text-white text-decoration-none small fw-bold text-uppercase">Mi Perfil</Link>
                <button onClick={logout} className="btn btn-sm btn-outline-secondary rounded-0">SALIR</button>
              </div>
            ) : (
              <Link to="/login" className="btn btn-sm btn-danger rounded-0 px-3 fw-bold">LOGIN</Link>
            )}

          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;