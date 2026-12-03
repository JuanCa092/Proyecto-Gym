/**
 * Esqueleto visual que compartan TODAS las paginas del panel
 * (inicio, usuarios, categorias, subcategorias, productos):
 * sidebar a la izquierda + Topbar
 */

//Outlet marca el punto de donde se pinta la ruta hija activa
import { Outlet } from 'react-router-dom';
//menu lateral de navegacion
import { Navbar as Sidebar } from '../Components/Common/Sidebar.jsx';
//Barra superior con usuario y boton de salir
import Topbar from '../Components/Common/Topbar.jsx';

//No recibe props: se usa como "element" de la ruta / dashboard en App.jsx
function DashboardLayout() {
    return (
        <div className="d-flex">
            <Sidebar/>
            {/**flex-grow-1 hace que esta columna ocupe todo el espacio restante del ancho fijo del Sidebar */}
            <div className="flex-grow-1 d-flex flex-column" style={{minHeight: '100vh', backgroundColor: '#f4f6f9'}}>
                <Topbar />

                <main className="p-4">
                    <Outlet />
                </main>
            </div>
        </div>
    )
}

//exportamos el Layout para usarlo en la ruta / dashboard de App.jsx
export default DashboardLayout;