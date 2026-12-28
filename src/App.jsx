import { Route, Routes } from 'react-router-dom';
import { APP_ROUTES } from './data/routes.js';
import PlaceholderPage from './pages/PlaceholderPage.jsx';
import MainLayout from './components/layout/MainLayout.jsx';
import AuthLayout from './components/layout/AuthLayout.jsx';
import HomePage from './components/home/HomePage.jsx';

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route
          path="/"
          element={<HomePage />}
        />
        {APP_ROUTES.filter(
          (route) =>
            route.path !== '/' &&
            route.path !== '/login' &&
            route.path !== '/register'
        ).map((route) => (
          <Route
            key={route.path}
            path={route.path}
            element={<PlaceholderPage title={route.title} path={route.path} />}
          />
        ))}
      </Route>

      <Route element={<AuthLayout />}>
        {APP_ROUTES.filter(
          (route) => route.path === '/login' || route.path === '/register'
        ).map((route) => (
          <Route
            key={route.path}
            path={route.path}
            element={<PlaceholderPage title={route.title} path={route.path} />}
          />
        ))}
      </Route>

      <Route
        path="*"
        element={
          <PlaceholderPage
            title="Page Not Found"
            path="*"
            description="The requested route is not registered in the application."
            isNotFound
          />
        }
      />
    </Routes>
  );
}

export default App;
