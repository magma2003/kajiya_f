import { useContext } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { UserContext } from './context/UserContext';
import './App.css'

import Home from './views/Home'
import Navbar from './components/Navbar'
import Login from "./views/Login";
import Tienda from "./views/Tienda";
import Register from "./views/Register";
import Recovery from "./views/Recovery";
import Footer from './components/Footer';
import Cart from './views/Cart';
import Profile from './views/Profile';
import AdminCreateProduct from './views/AdminCreateProduct';

function App() {

  const { user } = useContext(UserContext);

  return (
      <BrowserRouter>
        <div className="d-flex flex-column min-vh-100 bg-black text-white p-0 m-0">
          <Navbar />

          <main className="flex-grow-1">

            <Routes>
              <Route path="/" element={<Tienda />} />
              <Route path="/login" element={<Login />} />
              <Route path="/tienda" element={<Tienda />} />
              <Route path='/register' element = {<Register/>}/>  
              <Route path="/recovery" element={<Recovery />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/perfil" element={<Profile />} />

              <Route path="/admin/nuevo-producto" element={user?.role === 'admin' ? <AdminCreateProduct /> : <Navigate to="/" />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
  );
}

export default App
