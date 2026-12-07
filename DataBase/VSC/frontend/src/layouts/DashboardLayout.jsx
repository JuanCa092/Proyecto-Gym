import { Outlet } from 'react-router-dom';
<<<<<<< HEAD
=======
//menu lateral de navegacion
import { Navbar as Sidebar } from '../Components/Common/Sidebar.jsx';
//Barra superior con usuario y boton de salir
import Topbar from '../Components/Common/Topbar.jsx';
>>>>>>> 91e818deba04f2d5dc51508bbd700db716661172

function DashboardLayout() {
  return (
    <main className="p-4">
      <Outlet />
    </main>
  );
}

export default DashboardLayout;