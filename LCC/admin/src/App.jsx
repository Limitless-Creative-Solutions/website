import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Projects from './pages/Projects';
import Services from './pages/Services';
import Messages from './pages/Messages';
import Blog from './pages/Blog';
import Layout from './components/Layout';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    setIsAuthenticated(!!token);
    setLoading(false);
  }, []);

  const PrivateRoute = ({ children }) => {
    if (loading) {
      return <div className="flex items-center justify-center min-h-screen">
        <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>;
    }
    return isAuthenticated ? children : <Navigate to="/login" />;
  };

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login setIsAuthenticated={setIsAuthenticated} />} />
        <Route path="/" element={
          <PrivateRoute>
            <Layout setIsAuthenticated={setIsAuthenticated}>
              <Dashboard />
            </Layout>
          </PrivateRoute>
        } />
        <Route path="/projects" element={
          <PrivateRoute>
            <Layout setIsAuthenticated={setIsAuthenticated}>
              <Projects />
            </Layout>
          </PrivateRoute>
        } />
        <Route path="/services" element={
          <PrivateRoute>
            <Layout setIsAuthenticated={setIsAuthenticated}>
              <Services />
            </Layout>
          </PrivateRoute>
        } />
        <Route path="/messages" element={
          <PrivateRoute>
            <Layout setIsAuthenticated={setIsAuthenticated}>
              <Messages />
            </Layout>
          </PrivateRoute>
        } />
        <Route path="/blog" element={
          <PrivateRoute>
            <Layout setIsAuthenticated={setIsAuthenticated}>
              <Blog />
            </Layout>
          </PrivateRoute>
        } />
      </Routes>
    </Router>
  );
}

export default App;
