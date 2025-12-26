import { Link, useNavigate } from 'react-router-dom';
import type { User } from '@/types';

interface HeaderProps {
  isAuthenticated: boolean;
  user: User | null;
  onLogout: () => void;
}

function Header({ isAuthenticated, user, onLogout }: HeaderProps) {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  return (
    <nav className="px-8 py-4 bg-gray-800 text-white flex justify-between items-center shadow-md">
      <div className="flex items-center gap-6">
        <Link
          to="/disciplines"
          className="no-underline text-white font-bold text-lg hover:text-gray-300"
        >
          Электронная зачётная книжка
        </Link>

        {isAuthenticated && (
          <div className="flex gap-4">
            <Link
              to="/disciplines"
              className="no-underline text-gray-400 font-medium hover:text-white"
            >
              Дисциплины
            </Link>
            <Link
              to="/students"
              className="no-underline text-gray-400 font-medium hover:text-white"
            >
              Студенты
            </Link>
            <Link
              to="/groups"
              className="no-underline text-gray-400 font-medium hover:text-white"
            >
              Группы
            </Link>
          </div>
        )}
      </div>

      <div className="flex items-center gap-4">
        {isAuthenticated ? (
          <>
            <span className="text-emerald-400 font-medium">
              {user?.username}
            </span>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-transparent text-red-400 border border-red-400 rounded hover:bg-red-400 hover:text-white font-medium transition-colors"
            >
              Выйти
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              className="no-underline text-blue-400 font-medium hover:text-blue-300"
            >
              Вход
            </Link>
            <Link
              to="/register"
              className="no-underline text-emerald-400 font-medium hover:text-emerald-300"
            >
              Регистрация
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Header;
