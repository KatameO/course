import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useCreateDiscipline } from '@/hooks/useDisciplines';

function AddDiscipline() {
  const [name, setName] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const createMutation = useCreateDiscipline();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await createMutation.mutateAsync({ name });
      console.log('Дисциплина добавлена');
      setSubmitted(true);
    } catch (err: any) {
      console.error('Ошибка добавления:', err);
    }
  };

  if (submitted) {
    return <Navigate to="/listDisciplines" />;
  }

  return (
    <div className="max-w-lg mx-auto my-10 px-5">
      <h2 className="mb-6 text-2xl font-semibold">Добавление новой дисциплины</h2>

      {createMutation.error && (
        <div className="text-red-600 mb-4 p-3 bg-red-50 rounded border border-red-300">
          {(createMutation.error as any)?.response?.data?.error || 'Ошибка добавления'}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={name}
          placeholder="Наименование дисциплины"
          onChange={(e) => setName(e.target.value)}
          required
          className="w-full p-2.5 mb-4 text-base border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
        />
        <button
          type="submit"
          disabled={createMutation.isPending}
          className={`px-5 py-2.5 text-white border-none rounded cursor-pointer ${
            createMutation.isPending
              ? 'bg-gray-500 cursor-not-allowed'
              : 'bg-green-600 hover:bg-green-700'
          }`}
        >
          {createMutation.isPending ? 'Добавление...' : 'Добавить'}
        </button>
      </form>
    </div>
  );
}

export default AddDiscipline;
