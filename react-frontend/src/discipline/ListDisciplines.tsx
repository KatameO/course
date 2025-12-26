import { useState } from 'react';
import {
  useDisciplines,
  useCreateDiscipline,
  useUpdateDiscipline,
  useDeleteDiscipline,
} from '@/hooks/useDisciplines';
import type { Discipline } from '@/types';

function ListDisciplines() {
  const { data: disciplines = [], isLoading } = useDisciplines();
  const createMutation = useCreateDiscipline();
  const updateMutation = useUpdateDiscipline();
  const deleteMutation = useDeleteDiscipline();

  const [newName, setNewName] = useState('');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editName, setEditName] = useState('');

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;

    try {
      await createMutation.mutateAsync({ name: newName });
      setNewName('');
    } catch (err) {
      alert('Ошибка при добавлении');
    }
  };

  const handleUpdate = async (id: number) => {
    try {
      await updateMutation.mutateAsync({ id, data: { name: editName } });
      setEditingId(null);
    } catch (err) {
      alert('Ошибка при обновлении');
    }
  };

  const handleDelete = async (id: number, name: string) => {
    if (window.confirm(`Удалить дисциплину "${name}" из системы?`)) {
      try {
        await deleteMutation.mutateAsync(id);
        setEditingId(null);
      } catch (err) {
        alert('Ошибка удаления. Возможно, дисциплина используется.');
      }
    }
  };

  if (isLoading) {
    return <div className="text-center py-20 text-xl">Загрузка...</div>;
  }

  return (
    <div className="max-w-3xl mx-auto my-10 px-5">
      <h2 className="mb-6 text-2xl font-semibold">Список дисциплин</h2>

      {/* Форма добавления */}
      <div className="mb-8">
        <form onSubmit={handleAdd} className="flex gap-2.5">
          <input
            type="text"
            placeholder="Название новой дисциплины"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            className="flex-1 px-4 py-2.5 rounded-lg border border-gray-300 outline-none focus:ring-2 focus:ring-green-500"
          />
          <button
            type="submit"
            className="px-5 py-2.5 bg-green-600 text-white border-none rounded-lg cursor-pointer font-bold hover:bg-green-700"
          >
            Добавить
          </button>
        </form>
      </div>

      {/* Список */}
      <div className="flex flex-col gap-3">
        {disciplines.map((d: Discipline) => (
          <div
            key={d.id}
            className="bg-white p-4 rounded-xl shadow-sm flex items-center border border-gray-100"
          >
            {/* Аватарка */}
            <div className="w-11 h-11 bg-purple-600 text-white rounded-full flex items-center justify-center mr-4 font-bold flex-shrink-0">
              {d.name.charAt(0).toUpperCase()}
            </div>

            <div className="flex-1">
              {editingId === d.id ? (
                <div className="flex gap-2.5 items-center">
                  <input
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="px-3 py-2 rounded-md border border-blue-500 w-64 outline-none focus:ring-2 focus:ring-blue-500"
                    autoFocus
                  />
                  <button
                    onClick={() => handleUpdate(d.id)}
                    title="Сохранить"
                    className="bg-green-500 text-white border-none rounded-md px-3 py-2 cursor-pointer hover:bg-green-600"
                  >
                    ✓
                  </button>

                  {/* Кнопка удаления */}
                  <button
                    onClick={() => handleDelete(d.id, d.name)}
                    title="Удалить дисциплину"
                    className="bg-red-500 text-white border-none rounded-md px-3 py-2 cursor-pointer hover:bg-red-600"
                  >
                    🗑️
                  </button>

                  <button
                    onClick={() => setEditingId(null)}
                    title="Отмена"
                    className="bg-gray-200 text-gray-600 border-none rounded-md px-3 py-2 cursor-pointer hover:bg-gray-300"
                  >
                    ✕
                  </button>
                </div>
              ) : (
                <div className="flex flex-col">
                  <span className="font-semibold text-base text-gray-800">{d.name}</span>
                  <span className="text-xs text-gray-400">ID: {d.id}</span>
                </div>
              )}
            </div>

            {/* Кнопка изменения */}
            <div className="flex items-center">
              {editingId !== d.id && (
                <button
                  onClick={() => {
                    setEditingId(d.id);
                    setEditName(d.name);
                  }}
                  className="bg-transparent border-none cursor-pointer text-lg p-1 hover:opacity-70"
                  title="Изменить или удалить"
                >
                  ✏️
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ListDisciplines;
