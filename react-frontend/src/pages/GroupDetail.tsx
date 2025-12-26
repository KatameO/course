import { useParams, Link, useNavigate } from 'react-router-dom';
import { useGroup, useSetGroupLeader, useDeleteGroup } from '@/hooks/useGroups';
import type { GroupStudent } from '@/types';

function GroupDetail() {
  const { id } = useParams<{ id: string }>();
  const groupId = Number(id);
  const navigate = useNavigate();

  const { data: group, isLoading } = useGroup(groupId);
  const setLeaderMutation = useSetGroupLeader();
  const deleteGroupMutation = useDeleteGroup();

  const setLeader = async (studentId: number) => {
    try {
      await setLeaderMutation.mutateAsync({ groupId, studentId });
    } catch (err) {
      alert('Ошибка при назначении старосты');
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Удалить эту группу?')) {
      try {
        await deleteGroupMutation.mutateAsync(groupId);
        navigate('/groups');
      } catch (err) {
        alert('Ошибка при удалении группы');
      }
    }
  };

  if (isLoading) {
    return <div className="text-center py-12">Загрузка...</div>;
  }

  if (!group) {
    return <div className="text-center py-12">Группа не найдена</div>;
  }

  return (
    <div className="max-w-5xl mx-auto p-5">
      <div className="flex justify-between mb-5">
        <Link to="/groups" className="text-blue-600 no-underline hover:underline">
          ← К списку групп
        </Link>
        <div className="flex gap-2.5">
          <button
            onClick={() => navigate(`/groups/edit/${id}`)}
            className="bg-yellow-500 text-white border-none px-4 py-2.5 rounded-lg cursor-pointer hover:bg-yellow-600"
          >
            ✏️ Редактировать
          </button>
          <button
            onClick={handleDelete}
            disabled={deleteGroupMutation.isPending}
            className={`text-white border-none px-4 py-2.5 rounded-lg cursor-pointer ${
              deleteGroupMutation.isPending
                ? 'bg-gray-500 cursor-not-allowed'
                : 'bg-red-500 hover:bg-red-600'
            }`}
          >
            🗑️ Удалить
          </button>
        </div>
      </div>

      <div className="bg-white p-8 rounded-2xl shadow-md mb-8">
        <h1 className="m-0">Группа: {group.name}</h1>
        <p className="text-gray-600">Всего студентов: {group.students?.length || 0}</p>
      </div>

      <h2>Состав группы</h2>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-5">
        {group.students?.map((s: GroupStudent) => (
          <div
            key={s.id}
            className={`relative p-5 rounded-xl bg-white flex items-center ${
              s.is_leader ? 'border-2 border-yellow-500' : 'border border-gray-300'
            }`}
          >
            <div
              className={`w-11 h-11 rounded-full flex items-center justify-center mr-4 font-bold ${
                s.is_leader ? 'bg-yellow-500' : 'bg-purple-600'
              } text-white`}
            >
              {s.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <h4 className="m-0">{s.name}</h4>
              {s.is_leader && (
                <span className="text-xs text-orange-600 font-bold">⭐ СТАРОСТА</span>
              )}
            </div>

            {!s.is_leader && (
              <button
                onClick={() => setLeader(s.id)}
                disabled={setLeaderMutation.isPending}
                className={`absolute right-11 border-none rounded cursor-pointer p-1 ${
                  setLeaderMutation.isPending
                    ? 'bg-gray-300 cursor-not-allowed'
                    : 'bg-gray-200 hover:bg-gray-300'
                }`}
                title="Назначить старостой"
              >
                ⭐
              </button>
            )}
            <button
              onClick={() => navigate(`/students/edit/${s.id}`)}
              className="absolute right-4 bg-transparent border-none cursor-pointer text-lg hover:opacity-70"
            >
              ⚙️
            </button>
          </div>
        ))}
      </div>

      {(!group.students || group.students.length === 0) && (
        <div className="text-center text-gray-400 mt-8">В группе пока нет студентов</div>
      )}
    </div>
  );
}

export default GroupDetail;
