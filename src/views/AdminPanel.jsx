// src/views/AdminPanel.jsx
const { user } = useContext(UserContext);

if (!user || user.rol !== 'admin') {
    return <Navigate to="/" />; // Si no es admin, fuera de aquí
}

return (
    <div className="container py-5 text-white">
        <h2>Panel de Maestro Forjador (Admin)</h2>
        <form onSubmit={handleCreateProduct}>
            {/* Inputs para nombre, precio, stock, etc. */}
            <button className="btn btn-danger">FORJAR NUEVA KATANA</button>
        </form>
    </div>
);