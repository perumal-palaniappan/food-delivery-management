import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Button } from './ui/Button';

export const Layout = ({ children, title }) => {
  const { currentUser, logout } = useApp();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">{title}</h1>
          {currentUser && (
            <div className="flex items-center gap-4">
              <span>Welcome, {currentUser.name}</span>
              <Button variant="danger" onClick={handleLogout}>Logout</Button>
            </div>
          )}
        </div>
      </div>
      {children}
    </div>
  );
};