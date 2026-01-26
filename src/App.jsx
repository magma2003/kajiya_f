import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { UserProvider } from './context/UserContext'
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

function App() {
  return (
    <UserProvider>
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
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </UserProvider>
  );
}

export default App
