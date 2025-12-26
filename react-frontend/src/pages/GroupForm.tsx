import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useGroup, useCreateGroup, useUpdateGroup } from '@/hooks/useGroups';

function GroupForm() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  // Определяем, режим ли это создания новой группы
  const isNew = !id || id === 'new';
  const groupId = Number(id);

  const { data: existingGroup, isLoading: loadingGroup } = useGroup(groupId);
  const createMutation = useCreateGroup();
  const updateMutation = useUpdateGroup();

  const [name, setName] = useState('');

  useEffect(() => {
    if (!isNew && existingGroup) {
      setName(existingGroup.name);
    }
  }, [isNew, existingGroup]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (isNew) {
        await createMutation.mutateAsync({ name });
      } else {
        await updateMutation.mutateAsync({ id: groupId, data: { name } });
      }
      navigate('/groups');
    } catch (err) {
      alert('Ошибка при сохранении');
    }
  };

  const isLoading = loadingGroup || createMutation.isPending || updateMutation.isPending;

  if (!isNew && loadingGroup) {
    return <div className="text-center py-12">Загрузка...</div>;
  }

  return (
    <div className="max-w-2xl mx-auto my-10 px-5">
      <div className="mb-5">
        <Link to="/groups" className="text-cyan-600 no-underline hover:underline">
          ← Назад к списку
        </Link>
      </div>

      <div className="bg-white p-8 rounded-2xl shadow-md">
        <h2 className="mb-6 text-2xl font-semibold">
          {isNew ? 'Новая группа' : 'Редактировать название'}
        </h2>

        <form onSubmit={handleSubmit}>
          <div className="mb-5">
            <label className="block mb-2 font-medium">Название группы</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Например: 02361-ДБ"
              required
              className="w-full p-3 rounded-lg border border-gray-300 outline-none text-base focus:ring-2 focus:ring-cyan-500"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className={`w-full p-3 text-white border-none rounded-lg font-bold text-base ${
              isLoading
                ? 'bg-gray-500 cursor-not-allowed'
                : 'bg-cyan-600 hover:bg-cyan-700 cursor-pointer'
            }`}
          >
            {isLoading
              ? 'Сохранение...'
              : isNew
              ? 'Создать группу'
              : 'Сохранить изменения'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default GroupForm;
