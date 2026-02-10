import { createContext, useState, useEffect } from "react";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const API_BASE_URL = import.meta.env.VITE_API_URL;
  
  // 1. Intentamos recuperar el usuario y el token del localStorage al arrancar
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [productos, setProductos] = useState([]);


  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("kajiya_cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const limpiarCarrito = () => {
    setCart([]);
  };

  const fetchProductos = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/productos`);
      if (!response.ok) throw new Error("Error al obtener productos");
      
      const data = await response.json();
      setProductos(data);
    } catch (error) {
      console.error("Error en la conexión con el servidor:", error);
    }
  };

  // 1. Este solo corre AL INICIO para traer los productos de la BD
  useEffect(() => {
    fetchProductos();
  }, []); 

  // 2. Este solo corre cuando el CARRITO cambia para guardarlo en el navegador
   useEffect(() => {
      localStorage.setItem("kajiya_cart", JSON.stringify(cart));
   }, [cart]);


  const addToCart = (product) => {
    setCart((prevCart) => {
      // Reviso si el producto ya está en el carrito
      const existingItem = prevCart.find((item) => item.id === product.id);

      if (existingItem) {
        // Si ya existe, recorremos el carrito y le sumamos 1 a la cantidad de ese producto
        return prevCart.map((item) =>
          item.id === product.id 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      } else {
        // Si es nuevo, lo agregamos a la lista con cantidad inicial de 1
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
  };

  const removeFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  const cartTotal = cart.reduce(
    (acc, item) => acc + item.precio * item.quantity, 
    0
  );

  const login = (userData, userToken) => {
    // 1. Guardamos en el estado de React para uso inmediato
    setUser(userData);
    setToken(userToken);

    // 2. Guardamos en LocalStorage para que no se pierda al refrescar (F5)
    localStorage.setItem("token", userToken);
    localStorage.setItem("user", JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    setCart([]);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("kajiya_cart");
  };

  const realizarCompra = async () => {
    if (!token) return;
    if (user?.role === 'admin') { //
      alert("Acceso denegado: El administrador no puede realizar compras.");
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/pedidos`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` 
        },
        body: JSON.stringify({
          cart: cart,
          total: cartTotal
        })
      });

      if (response.ok) {
        alert("¡Pedido realizado! Se han guardado los datos en la base de datos.");
        limpiarCarrito(); 
      } else {
        const errorData = await response.json();
        alert(errorData.error || "Error al comprar.");
      }
    } catch (error) {
      console.error("Error de conexión:", error);
    }
  };
  
  return (
    <UserContext.Provider 
      value={{ 
        user, setUser, token, login, logout, 
        fetchProductos, productos, setProductos,
        cart, addToCart, removeFromCart, cartTotal, limpiarCarrito, realizarCompra
      }}
    >
      {children}
    </UserContext.Provider>
  );
};