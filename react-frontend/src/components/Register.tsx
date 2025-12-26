import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useRegister } from '@/hooks/useAuth';

function Register() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();
  const registerMutation = useRegister();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (password !== confirmPassword) {
      setError('Пароли не совпадают');
      return;
    }

    if (password.length < 6) {
      setError('Пароль должен содержать минимум 6 символов');
      return;
    }

    try {
      const response = await registerMutation.mutateAsync({ username, password });

      if (response.success) {
        setSuccess('Регистрация успешна! Теперь вы можете войти.');
        setTimeout(() => {
          navigate('/login');
        }, 2000);
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Ошибка регистрации');
    }
  };

  return (
    <div className="max-w-md mx-auto my-12 p-8 border border-gray-300 rounded-lg bg-gray-50">
      <h2 className="text-center mb-8 text-2xl font-semibold">Регистрация</h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <div>
          <label className="block mb-1 font-bold">Логин</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            className="w-full p-2.5 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-500 text-base"
          />
        </div>

        <div>
          <label className="block mb-1 font-bold">Пароль</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full p-2.5 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-500 text-base"
          />
        </div>

        <div>
          <label className="block mb-1 font-bold">Подтверждение пароля</label>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            className="w-full p-2.5 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-500 text-base"
          />
        </div>

        {error && (
          <div className="text-red-700 bg-red-100 p-2.5 rounded border border-red-300">
            {error}
          </div>
        )}

        {success && (
          <div className="text-green-700 bg-green-100 p-2.5 rounded border border-green-300">
            {success}
          </div>
        )}

        <button
          type="submit"
          disabled={registerMutation.isPending}
          className={`p-3 text-white border-none rounded text-base font-semibold ${
            registerMutation.isPending
              ? 'bg-gray-500 cursor-not-allowed'
              : 'bg-green-600 hover:bg-green-700 cursor-pointer'
          }`}
        >
          {registerMutation.isPending ? 'Регистрация...' : 'Зарегистрироваться'}
        </button>

        <div className="text-center mt-2">
          <span>Уже есть аккаунт? </span>
          <Link to="/login" className="text-blue-600 no-underline hover:underline">
            Войти
          </Link>
        </div>
      </form>
    </div>
  );
}

export default Register;
