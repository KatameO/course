import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useLogin } from '@/hooks/useAuth';
import type { User } from '@/types';

interface LoginProps {
  onLogin: (user: User) => void;
}

function Login({ onLogin }: LoginProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const loginMutation = useLogin();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      const response = await loginMutation.mutateAsync({ username, password });

      if (response.success) {
        onLogin(response.user);
        navigate('/listDisciplines');
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Ошибка входа');
    }
  };

  return (
    <div className="max-w-md mx-auto my-12 p-8 border border-gray-300 rounded-lg bg-gray-50">
      <h2 className="text-center mb-8 text-2xl font-semibold">Вход в систему</h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <div>
          <label className="block mb-1 font-bold">Логин</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            className="w-full p-2.5 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-base"
          />
        </div>

        <div>
          <label className="block mb-1 font-bold">Пароль</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full p-2.5 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-base"
          />
        </div>

        {error && (
          <div className="text-red-700 bg-red-100 p-2.5 rounded border border-red-300">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loginMutation.isPending}
          className={`p-3 text-white border-none rounded text-base font-semibold ${
            loginMutation.isPending
              ? 'bg-gray-500 cursor-not-allowed'
              : 'bg-blue-600 hover:bg-blue-700 cursor-pointer'
          }`}
        >
          {loginMutation.isPending ? 'Вход...' : 'Войти'}
        </button>

        <div className="text-center mt-2">
          <span>Нет аккаунта? </span>
          <Link to="/register" className="text-blue-600 no-underline hover:underline">
            Зарегистрироваться
          </Link>
        </div>
      </form>
    </div>
  );
}

export default Login;
