import { Outlet } from 'react-router-dom';
import Navbar from '../navigation/Navbar.jsx';
import Footer from './Footer.jsx';

function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <div className="flex-1 pt-[96px]">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}

export default MainLayout;
