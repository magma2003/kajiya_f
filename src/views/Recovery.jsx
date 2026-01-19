import { useState } from 'react';
import { Link } from 'react-router-dom';

const Recovery = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleRecovery = (e) => {
    e.preventDefault();
    //solo simulamos el envío
    console.log("Solicitando recuperación para:", email);
    setSubmitted(true);
  };

  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100 py-5">
      <div className="w-100" style={{ maxWidth: '450px' }}>
        
        <div className="text-center mb-5">
          <h1 className="display-4 fw-bold mb-0" style={{ letterSpacing: '8px' }}>KAJIYA</h1>
          <p className="text-secondary text-uppercase small">[The Artisan Blade]</p>
          <h5 className="mt-4 fw-light">RECUPERAR CONTRASEÑA</h5>
        </div>

        {!submitted ? (
          <form onSubmit={handleRecovery} className="d-flex flex-column gap-3">
            <p className="text-secondary small text-center px-3">
              Introduce tu correo electrónico y te enviaremos las instrucciones para restablecer tu contraseña.
            </p>
            
            <div className="form-group">
              <input 
                type="email" 
                placeholder="Correo electrónico" 
                className="form-control kajiya-input" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required 
              />
            </div>

            <button type="submit" className="btn kajiya-btn mt-2 w-100">
              ENVIAR INSTRUCCIONES
            </button>
          </form>
        ) : (
          <div className="text-center p-4 border border-secondary">
            <p className="text-white mb-0">
              Si el correo <strong>{email}</strong> está registrado, recibirás un enlace en unos momentos.
            </p>
          </div>
        )}

        <div className="text-center mt-5 d-flex flex-column gap-3">
          <Link to="/login" className="text-white text-decoration-none small">
            ¿Recordaste tu contraseña? <span className="fw-bold text-uppercase">Inicia sesión</span>
          </Link>
          
          <Link to="/tienda" className="text-secondary text-decoration-none small mt-2">
            ← Volver a la tienda
          </Link>
        </div>

      </div>
    </div>
  );
};

export default Recovery;