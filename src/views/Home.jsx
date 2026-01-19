import { Link } from 'react-router-dom';

const Home = () => {
  // Estilo para el Hero con la imagen de la forja
  const heroStyle = {
    backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.9)), url(${new URL('../assets/img/header.jpg', import.meta.url).href})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    minHeight: '85vh',
    display: 'flex',
    alignItems: 'center'
  };

  return (
    <div className="bg-black text-white min-vh-100">
      <header style={heroStyle} className="container-fluid px-5">
        <div className="container">
          <div className="row">
            <div className="col-lg-6">
              <h1 className="display-1 fw-bold mb-3">
                El Arte de la <br />
                <span className="text-danger">Forja Japonesa</span>
              </h1>
              <p className="lead mb-5 text-secondary w-75">
                Descubre la perfección en cada hoja. Katanas y cuchillos forjados con 
                técnicas milenarias por maestros artesanos.
              </p>
              <Link to="/tienda" className="btn btn-danger btn-lg rounded-1 px-5 py-3 fw-bold text-uppercase border-0 shadow">
                Explorar Colección
              </Link>
            </div>
          </div>
        </div>
      </header>

      <section className="container py-5 mt-5">
        <div className="text-center mb-5">
          <h2 className="display-5 fw-bold mb-3">Colección Artesanal</h2>
          <p className="text-secondary mx-auto" style={{ maxWidth: '600px' }}>
            Cada pieza es única, forjada con técnicas tradicionales japonesas que han perdurado por siglos.
          </p>
        </div>

        <div className="row g-4">
          <div className="col-md-4">
            <div className="card bg-dark text-white border-0 rounded-3 shadow-lg h-100">
              <img 
                src={new URL('../assets/img/default-blade.jpg', import.meta.url).href} 
                className="card-img-top p-2" 
                alt="Katana Honjo Masamune" 
              />
              <div className="card-body">
                <h5 className="card-title fw-bold">Katana Honjo Masamune</h5>
                <p className="card-text text-secondary small">
                  Réplica de la legendaria espada del maestro Masamune. Forjada con acero d...
                </p>
                <div className="d-flex justify-content-between align-items-center mt-4">
                  <span className="text-danger fw-bold h5 mb-0">$2.850</span>
                  <span className="badge bg-secondary opacity-50 text-uppercase" style={{ fontSize: '0.6rem' }}>Acero 1095</span>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </section>
    </div>
  );
};

export default Home;