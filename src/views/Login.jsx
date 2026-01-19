import { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserContext } from '../context/UserContext';
import mockData from '../data/mockData.json';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useContext(UserContext);
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  // const handleLogin = (e) => {
  //   e.preventDefault();
  //   setError('');

  //   // Simulamos la validación contra nuestro mockData
  //   const mockAuth = mockData.auth_success;

  //   if (email === mockAuth.user.email && password === 'cliente123') { // Validamos con los datos del mock
      
  //     const responsePayload = {
  //       token: mockAuth.token,
  //       user: mockAuth.user
  //     };

  //     login(responsePayload.user, responsePayload.token);
  //     alert(`Bienvenido de nuevo, ${responsePayload.user.nombre}`);
  //     navigate('/tienda');
  //   } else {
  //     setError('Credenciales inválidas. Intenta con cliente@gmail.com / cliente123');
  //   }
  // };

  // Ejemplo rápido de lógica en Login.jsx
  const handleLogin = (e) => {
    e.preventDefault();
    // Simulamos validación con el mockData
    const validUser = mockData.auth_success.user;
    const token = mockData.auth_success.token;
    
    login(validUser, token);
    navigate('/perfil');
  };

  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100 py-5">
      <div className="w-100" style={{ maxWidth: '450px' }}>
        
        <div className="text-center mb-5">
          <h1 className="display-4 fw-bold mb-0" style={{ letterSpacing: '8px' }}>KAJIYA</h1>
          <p className="text-secondary text-uppercase small">[The Artisan Blade]</p>
          <h5 className="mt-4 fw-light">INICIAR SESIÓN EN TU CUENTA</h5>
        </div>

        {error && <div className="alert alert-danger bg-transparent text-danger border-danger small mb-4">{error}</div>}

        <form onSubmit={handleLogin} className="d-flex flex-column gap-3">
          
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
          
          <div className="form-group">
            <input 
              type="password" 
              placeholder="Contraseña" 
              className="form-control kajiya-input" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required 
            />
          </div>

          <div className="form-check my-2">
            <input type="checkbox" className="form-check-input bg-transparent border-secondary" id="remember" />
            <label className="form-check-label small text-secondary" htmlFor="remember">
              Recordarme
            </label>
          </div>

          <button type="submit" className="btn kajiya-btn mt-2 w-100">
            INICIAR SESIÓN
          </button>
        </form>

        <div className="text-center mt-5 d-flex flex-column gap-3">
          <Link to="/recovery" className="text-secondary text-decoration-none small">
            ¿Olvidaste tu contraseña?
          </Link>
          
          <Link to="/register" className="text-white text-decoration-none small">
            ¿No tienes cuenta? <span className="fw-bold text-uppercase">Regístrate aquí</span>
          </Link>
          
          <Link to="/tienda" className="text-secondary text-decoration-none small mt-2">
            ← Volver a la tienda
          </Link>
        </div>

      </div>
    </div>
  );
};

export default Login;