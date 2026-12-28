import { Route, Routes } from 'react-router-dom';
import { APP_ROUTES } from './data/routes.js';
import PlaceholderPage from './pages/PlaceholderPage.jsx';

function App() {
  return (
    <Routes>
      {APP_ROUTES.map((route) => (
        <Route
          key={route.path}
          path={route.path}
          element={<PlaceholderPage title={route.title} path={route.path} />}
        />
      ))}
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
