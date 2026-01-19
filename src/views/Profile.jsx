import { useContext } from 'react';
import { UserContext } from '../context/UserContext';
import { Navigate } from 'react-router-dom';

const Profile = () => {
  const { user, logout } = useContext(UserContext);

  // Protección de ruta: Si no hay usuario, redirigir al login
  if (!user) {
    return <Navigate to="/login" />;
  }

  return (
    <div className="container py-5 min-vh-100">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card bg-dark text-white border-secondary shadow-lg p-4">
            <div className="d-flex justify-content-between align-items-center mb-4 border-bottom border-secondary pb-3">
              <h2 className="fw-bold mb-0">MI PERFIL</h2>
              <span className="badge bg-danger p-2 text-uppercase">Cliente Honorable</span>
            </div>

            <div className="row g-4">
              {/* Información Personal */}
              <div className="col-md-6">
                <h5 className="text-danger fw-bold mb-3 small text-uppercase">Información Personal</h5>
                <p className="mb-1"><span className="text-secondary small">Nombre Completo:</span><br /> 
                  {user.nombre} {user.paterno} {user.materno}</p>
                <p className="mb-1"><span className="text-secondary small">RUT:</span><br /> {user.rut}</p>
                <p className="mb-1"><span className="text-secondary small">Email:</span><br /> {user.email}</p>
              </div>

              {/* Dirección de Envío */}
              <div className="col-md-6">
                <h5 className="text-danger fw-bold mb-3 small text-uppercase">Dirección de Despacho</h5>
                {user.direccion ? (
                  <>
                    <p className="mb-1"><span className="text-secondary small">Calle y Número:</span><br /> 
                      {user.direccion.calle} #{user.direccion.numero}</p>
                    <p className="mb-1"><span className="text-secondary small">Comuna:</span><br /> 
                      {user.direccion.comuna}</p>
                    <p className="mb-1"><span className="text-secondary small">Región:</span><br /> 
                      {user.direccion.region}</p>
                  </>
                ) : (
                  <p className="text-muted small italic">No hay dirección registrada.</p>
                )}
              </div>
            </div>

            <div className="mt-5 d-flex gap-3">
              <button className="btn btn-outline-light rounded-0 px-4 fw-bold">
                EDITAR DATOS
              </button>
              <button onClick={logout} className="btn btn-danger rounded-0 px-4 fw-bold">
                CERRAR SESIÓN
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;