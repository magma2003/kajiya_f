import { useState, useContext, useEffect } from 'react';
import { UserContext } from '../context/UserContext';
import { Navigate } from 'react-router-dom';

const Profile = () => {
  const { user, setUser, token, logout } = useContext(UserContext);
  const [editMode, setEditMode] = useState(false);
  
  const [formData, setFormData] = useState({
    nombres: "",
    apellido_paterno: "",
    apellido_materno: "",
    calle: "",
    numero: "",
    comuna: "",
    region: "",
    foto: ""
  });

  useEffect(() => {
    if (user) {
      setFormData({
        ...user,
        nombres: user?.nombres || "",
        apellido_paterno: user?.apellido_paterno || "",
        apellido_materno: user?.apellido_materno || "",
        calle: user?.calle || "",
        numero: user?.numero || "",
        comuna: user?.comuna || "",
        region: user?.region || "",
        foto: user?.foto || ""
      });
    }
  }, [user]);

  const API_BASE_URL = import.meta.env.VITE_API_URL;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/usuarios/perfil`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        const data = await response.json();
        setUser(data.user);
        localStorage.setItem("user", JSON.stringify(data.user));
        setEditMode(false);
        alert("¡Tu información ha sido actualizada en la forja!");
      } else {
        alert("Hubo un problema al actualizar los datos.");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Error de conexión con el servidor.");
    }
  };

  // Protección de ruta
  if (!user) return <Navigate to="/login" />;  

  return (
    <div className="container py-5 min-vh-100">
      <div className="row justify-content-center">
        <div className="col-md-10 col-lg-8">
          <div className="card bg-dark text-white border-secondary shadow-lg p-4">
            
            {/* --- CABECERA CON FOTO Y TÍTULO --- */}
            <div className="d-flex justify-content-between align-items-center mb-4 border-bottom border-danger pb-3">
              <div className="d-flex align-items-center gap-3">
                {/* Círculo de la Foto */}
                <div 
                  className="rounded-circle border border-danger border-2 overflow-hidden shadow-sm"
                  style={{ width: '80px', height: '80px', backgroundColor: '#1a1a1a' }}
                >
                  <img 
                    src={formData.foto || 'https://api.dicebear.com/7.x/bottts/svg?seed=Kajiya'} 
                    alt="Perfil" 
                    className="w-100 h-100"
                    style={{ objectFit: 'cover' }}
                    onError={(e) => { e.target.src = 'https://api.dicebear.com/7.x/bottts/svg?seed=Error'; }}
                  />
                </div>
                <div>
                  <h2 className="fw-bold mb-0">MI PERFIL</h2>
                  <p className="text-secondary small mb-0">{user.email}</p>
                </div>
              </div>
              <span className="badge bg-danger p-2 text-uppercase">
                {user.role === 'admin' ? 'Maestro Forjador' : 'Cliente Honorable'}
              </span>
            </div>

            <div className="row g-3">
              {/* --- NUEVA SECCIÓN: URL DE FOTO --- */}
              <div className="col-12 mb-3">
                <label className="text-danger fw-bold small text-uppercase">Avatar / Imagen de Perfil</label>
                <input 
                  type="url" 
                  name="foto" 
                  placeholder="URL de tu imagen (JPG, PNG o SVG)"
                  className={`form-control ${editMode ? 'bg-secondary text-white' : 'bg-black text-white'} border-secondary`} 
                  value={formData.foto || ""} 
                  onChange={handleChange} 
                  disabled={!editMode} 
                />
                {editMode && <div className="form-text text-secondary small">Pega el link de una imagen para actualizar tu apariencia.</div>}
              </div>
			  
              {/* --- SECCIÓN BLOQUEADA --- */}
              <div className="col-md-6">
                <label className="text-secondary small fw-bold">RUT (No editable)</label>
                <input type="text" className="form-control bg-black text-white border-secondary" value={user.rut || ""} disabled />
              </div>
              <div className="col-md-6">
                <label className="text-secondary small fw-bold">EMAIL (No editable)</label>
                <input type="text" className="form-control bg-black text-white border-secondary" value={user.email || ""} disabled />
              </div>
			  
              {/* --- SECCIÓN EDITABLE: NOMBRES --- */}
              <h5 className="text-danger fw-bold mt-4 mb-2 small text-uppercase">Datos Personales</h5>
              <div className="col-md-4">
                <label className="small text-secondary">NOMBRES</label>
                <input type="text" name="nombres" className={`form-control ${editMode ? 'bg-secondary text-white' : 'bg-black text-white'} border-secondary`} 
                  value={formData.nombres || ""} onChange={handleChange} disabled={!editMode} />
              </div>
              <div className="col-md-4">
                <label className="small text-secondary">APELLIDO PATERNO</label>
                <input type="text" name="apellido_paterno" className={`form-control ${editMode ? 'bg-secondary text-white' : 'bg-black text-white'} border-secondary`} 
                  value={formData.apellido_paterno || ""} onChange={handleChange} disabled={!editMode} />
              </div>
              <div className="col-md-4">
                <label className="small text-secondary">APELLIDO MATERNO</label>
                <input type="text" name="apellido_materno" className={`form-control ${editMode ? 'bg-secondary text-white' : 'bg-black text-white'} border-secondary`} 
                  value={formData.apellido_materno || ""} onChange={handleChange} disabled={!editMode} />
              </div>
			  
              {/* --- SECCIÓN EDITABLE: DIRECCIÓN --- */}
              <h5 className="text-danger fw-bold mt-4 mb-2 small text-uppercase">Dirección de Despacho</h5>
              <div className="col-md-9">
                <label className="small text-secondary">CALLE</label>
                <input type="text" name="calle" className={`form-control ${editMode ? 'bg-secondary text-white' : 'bg-black text-white'} border-secondary`} 
                  value={formData.calle || ""} onChange={handleChange} disabled={!editMode} />
              </div>
              <div className="col-md-3">
                <label className="small text-secondary">NÚMERO</label>
                <input type="text" name="numero" className={`form-control ${editMode ? 'bg-secondary text-white' : 'bg-black text-white'} border-secondary`} 
                  value={formData.numero || ""} onChange={handleChange} disabled={!editMode} />
              </div>
              <div className="col-md-6">
                <label className="small text-secondary">COMUNA</label>
                <input type="text" name="comuna" className={`form-control ${editMode ? 'bg-secondary text-white' : 'bg-black text-white'} border-secondary`} 
                  value={formData.comuna || ""} onChange={handleChange} disabled={!editMode} />
              </div>
              <div className="col-md-6">
                <label className="small text-secondary">REGIÓN</label>
                <select 
                  name="region" 
                  className={`form-select ${editMode ? 'bg-secondary text-white' : 'bg-black text-white'} border-secondary`} 
                  value={formData.region || ""} 
                  onChange={handleChange} 
                  disabled={!editMode}
                >
                  <option value="">Seleccione una región</option>
                  <option value="15">Arica y Parinacota</option>
                  <option value="1">Tarapacá</option>
                  <option value="2">Antofagasta</option>
                  <option value="3">Atacama</option>
                  <option value="4">Coquimbo</option>
                  <option value="5">Valparaíso</option>
                  <option value="13">Metropolitana de Santiago</option>
                  <option value="6">Libertador General Bernardo O’Higgins</option>
                  <option value="7">Maule</option>
                  <option value="16">Ñuble</option>
                  <option value="8">Biobío</option>
                  <option value="9">La Araucanía</option>
                  <option value="14">Los Ríos</option>
                  <option value="10">Los Lagos</option>
                  <option value="11">Aysén del General Carlos Ibáñez del Campo</option>
                  <option value="12">Magallanes y de la Antártica Chilena</option>
                </select>
              </div>
            </div>

            <div className="mt-5 d-flex gap-3">
              {!editMode ? (
                <button onClick={() => setEditMode(true)} className="btn btn-outline-light rounded-0 px-4 fw-bold">
                  EDITAR DATOS
                </button>
              ) : (
                <>
                  <button onClick={handleSave} className="btn btn-success rounded-0 px-4 fw-bold">
                    GUARDAR CAMBIOS
                  </button>
                  <button onClick={() => { setEditMode(false); setFormData({...user}); }} className="btn btn-secondary rounded-0 px-4 fw-bold">
                    CANCELAR
                  </button>
                </>
              )}
              <button onClick={logout} className="btn btn-danger rounded-0 px-4 fw-bold ms-auto">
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