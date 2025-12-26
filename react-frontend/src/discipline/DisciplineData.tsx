import { useState } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { useDiscipline, useUpdateDiscipline, useDeleteDiscipline } from '@/hooks/useDisciplines';

function DisciplineData() {
  const { id } = useParams<{ id: string }>();
  const disciplineId = Number(id);

  const { data: discipline, isLoading } = useDiscipline(disciplineId);
  const updateMutation = useUpdateDiscipline();
  const deleteMutation = useDeleteDiscipline();

  const [name, setName] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // Update local state when discipline data is loaded
  if (discipline && name === '') {
    setName(discipline.name);
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await updateMutation.mutateAsync({ id: disciplineId, data: { name } });
      setSubmitted(true);
    } catch (err) {
      console.error('Ошибка обновления:', err);
    }
  };

  const handleDelete = async () => {
    try {
      await deleteMutation.mutateAsync(disciplineId);
      setSubmitted(true);
    } catch (err) {
      console.error('Ошибка удаления:', err);
    }
  };

  if (isLoading) {
    return <div className="text-center py-20">Загрузка данных дисциплины...</div>;
  }

  if (submitted) {
    return <Navigate to="/listDisciplines" />;
  }

  return (
    <div className="max-w-lg mx-auto my-10 px-5">
      <h2 className="mb-6 text-2xl font-semibold">Редактирование дисциплины ID: {id}</h2>
      <form onSubmit={handleSubmit} className="mb-5">
        <input
          type="text"
          name="name"
          value={name}
          placeholder="Наименование дисциплины"
          onChange={(e) => setName(e.target.value)}
          className="w-full p-2.5 mb-2.5 text-base border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-cyan-500"
        />
        <button
          type="submit"
          disabled={updateMutation.isPending}
          className={`px-5 py-2.5 text-white border-none rounded cursor-pointer mr-2.5 ${
            updateMutation.isPending
              ? 'bg-gray-500 cursor-not-allowed'
              : 'bg-cyan-600 hover:bg-cyan-700'
          }`}
        >
          {updateMutation.isPending ? 'Обновление...' : 'Обновить'}
        </button>
      </form>
      <button
        onClick={handleDelete}
        disabled={deleteMutation.isPending}
        className={`px-5 py-2.5 text-white border-none rounded cursor-pointer ${
          deleteMutation.isPending
            ? 'bg-gray-500 cursor-not-allowed'
            : 'bg-red-600 hover:bg-red-700'
        }`}
      >
        {deleteMutation.isPending ? 'Удаление...' : 'Удалить дисциплину'}
      </button>
    </div>
  );
}

export default DisciplineData;
