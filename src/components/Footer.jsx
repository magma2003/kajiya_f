import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-white pt-5 pb-4 border-top border-dark mt-auto">
      <div className="container">
        <div className="row text-start">
          
          {/* Columna 1: Marca */}
          <div className="col-md-3 mb-4">
            <h6 className="fw-bold text-uppercase mb-4">Kajiya</h6>
            <p className="text-secondary small lh-base">
              Maestría japonesa en cada hoja. Forjamos tradición con la precisión de la era moderna.
            </p>
          </div>

          {/* Columna 2: Tienda */}
          <div className="col-md-2 mb-4">
            <h6 className="fw-bold text-uppercase mb-4 small">Tienda</h6>
            <ul className="list-unstyled">
              <li className="mb-2"><Link to="/tienda" className="footer-link">Katanas</Link></li>
              <li className="mb-2"><Link to="/tienda" className="footer-link">Cuchillos</Link></li>
              <li className="mb-2"><Link to="/tienda" className="footer-link">Accesorios</Link></li>
              <li className="mb-2"><Link to="/tienda" className="footer-link">Colección</Link></li>
            </ul>
          </div>

          {/* Columna 3: Ayuda */}
          <div className="col-md-2 mb-4">
            <h6 className="fw-bold text-uppercase mb-4 small">Ayuda</h6>
            <ul className="list-unstyled">
              <li className="mb-2"><Link to="/" className="footer-link">Envíos</Link></li>
              <li className="mb-2"><Link to="/" className="footer-link">Devoluciones</Link></li>
              <li className="mb-2"><Link to="/" className="footer-link">FAQ</Link></li>
              <li className="mb-2"><Link to="/" className="footer-link">Contacto</Link></li>
            </ul>
          </div>

          {/* Columna 4: Legal */}
          <div className="col-md-2 mb-4">
            <h6 className="fw-bold text-uppercase mb-4 small">Legal</h6>
            <ul className="list-unstyled">
              <li className="mb-2"><Link to="/" className="footer-link">Privacidad</Link></li>
              <li className="mb-2"><Link to="/" className="footer-link">Términos</Link></li>
              <li className="mb-2"><Link to="/" className="footer-link">Cookies</Link></li>
            </ul>
          </div>
        </div>

        {/* Línea inferior de Copyright */}
        <hr className="border-secondary opacity-25 mt-4" />
        <div className="text-center pt-3">
          <p className="text-secondary small mb-0">
            &copy; {currentYear} Kajiya - The Artisan Blade. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;