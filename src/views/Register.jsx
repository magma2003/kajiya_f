import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Register = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    nombres: '',
    paterno: '',
    materno: '',
    rut: '',
    email: '',
    password: '',
    confirmPassword: '',
    calle: '',
    numero: '',
    comuna: '',
    region: '',
    terms: false
  });
  
  const limpiarRut = (rut) => {
    return rut.replace(/\./g, '').replace(/-/g, '').toUpperCase();
  }
  
  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Las contraseñas no coinciden");
      return;
    }

    const payloadFinal = {
      payload: { 
        ...formData,
        rut: limpiarRut(formData.rut) // Guardamos el RUT limpio (ej: 12345678K)
      }
    };
    
    console.log("Enviando a Mock API:", payloadFinal);
    alert("Cuenta creada con éxito (Modo Mock)");
    navigate('/login');
  };

  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100 py-5">
      <div className="w-100" style={{ maxWidth: '450px' }}>
        
        <div className="text-center mb-5">
          <h1 className="display-4 fw-bold mb-0" style={{ letterSpacing: '8px' }}>KAJIYA</h1>
          <p className="text-secondary">[The Artisan Blade]</p>
          <h5 className="mt-4 fw-light">CREAR UNA CUENTA NUEVA</h5>
        </div>

        <form onSubmit={handleSubmit} className="d-flex flex-column gap-4">
          
          <input type="text" placeholder="Nombres" className="form-control kajiya-input" required 
            onChange={(e) => setFormData({...formData, nombres: e.target.value})} />
          
          <input type="text" placeholder="Apellido Paterno" className="form-control kajiya-input" required 
            onChange={(e) => setFormData({...formData, paterno: e.target.value})} />
          
          <input type="text" placeholder="Apellido Materno" className="form-control kajiya-input" required 
            onChange={(e) => setFormData({...formData, materno: e.target.value})} />
          
          <input type="text" placeholder="Rut" className="form-control kajiya-input" required 
            onChange={(e) => setFormData({...formData, rut: e.target.value})} />

          <div className="row g-2">
            <div className="col-8">
              <input type="text" placeholder="Calle" className="form-control kajiya-input" required 
                onChange={(e) => setFormData({...formData, calle: e.target.value})} />
            </div>
            <div className="col-4">
              <input type="text" placeholder="N°" className="form-control kajiya-input" required 
                onChange={(e) => setFormData({...formData, numero: e.target.value})} />
            </div>
          </div>

          <div className="row g-2">
            <div className="col-6">
              <input type="text" placeholder="Comuna" className="form-control kajiya-input" required 
                onChange={(e) => setFormData({...formData, comuna: e.target.value})} />
            </div>
            <div className="col-6">
              <input type="text" placeholder="Región" className="form-control kajiya-input" required 
                onChange={(e) => setFormData({...formData, region: e.target.value})} />
            </div>
          </div>

          <input type="email" placeholder="Correo electrónico" className="form-control kajiya-input" required 
            onChange={(e) => setFormData({...formData, email: e.target.value})} />

          <div className="position-relative">
            <input 
              type={showPassword ? "text" : "password"} 
              placeholder="Contraseña" 
              className="form-control kajiya-input" 
              required 
              onChange={(e) => setFormData({...formData, password: e.target.value})}
            />
            <small className="text-secondary d-block mt-1" style={{ fontSize: '0.75rem' }}>
              (Mínimo 8 caracteres, mayúscula y número)
            </small>
          </div>

          <div className="form-check">
            <input type="checkbox" className="form-check-input" id="showPass" 
              onChange={() => setShowPassword(!showPassword)} />
            <label className="form-check-label small" htmlFor="showPass">Mostrar contraseña</label>
          </div>

          <input type="password" placeholder="Confirmar contraseña" className="form-control kajiya-input" required 
            onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})} />

          <div className="form-check my-2">
            <input type="checkbox" className="form-check-input" id="terms" required 
              onChange={(e) => setFormData({...formData, terms: e.target.checked})} />
            <label className="form-check-label small text-secondary" htmlFor="terms">
              Acepto los <span className="text-white">Términos y Condiciones</span> y la <span className="text-white">Política de Privacidad</span>
            </label>
          </div>

          <button type="submit" className="btn kajiya-btn mt-3 w-100">
            CREAR CUENTA
          </button>
        </form>

        <div className="text-center mt-4 d-flex flex-column gap-2">
          <Link to="/login" className="text-white text-decoration-none small">
            ¿Ya tienes cuenta? <span className="fw-bold">INICIA SESIÓN AQUÍ</span>
          </Link>
          <Link to="/tienda" className="text-secondary text-decoration-none small mt-3">
            ← Volver a la tienda
          </Link>
        </div>

      </div>
    </div>
  );
};

export default Register;