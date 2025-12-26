import { useNavigate } from 'react-router-dom';
import { useGroups } from '@/hooks/useGroups';
import type { Group } from '@/types';

function GroupsPage() {
  const { data: groups = [], isLoading } = useGroups();
  const navigate = useNavigate();

  if (isLoading) {
    return <div className="text-center py-12">Загрузка групп...</div>;
  }

  return (
    <div className="max-w-3xl mx-auto my-10 px-5">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl m-0 font-semibold">Список групп</h2>
        <button
          onClick={() => navigate('/groups/new')}
          className="px-5 py-2.5 bg-green-600 text-white border-none rounded-lg cursor-pointer font-bold hover:bg-green-700"
        >
          + Добавить группу
        </button>
      </div>

      <div className="flex flex-col gap-3">
        {groups.map((group: Group) => (
          <div
            key={group.id}
            onClick={() => navigate(`/groups/${group.id}`)}
            className="bg-white p-4 rounded-xl shadow-sm flex items-center relative border border-gray-100 cursor-pointer hover:shadow-md transition-shadow"
          >
            {/* Круглая иконка с первыми двумя символами названия */}
            <div className="w-11 h-11 bg-purple-600 text-white rounded-full flex items-center justify-center mr-4 font-bold text-base flex-shrink-0">
              {group.name ? group.name.substring(0, 2).toUpperCase() : '??'}
            </div>

            <div className="flex-1">
              <div className="flex flex-col">
                <span className="font-semibold text-lg text-gray-800">{group.name}</span>
                <span className="text-xs text-gray-400">ID группы: {group.id}</span>
              </div>
            </div>

            {/* Индикатор перехода */}
            <div className="text-gray-300 text-xl">›</div>
          </div>
        ))}
      </div>

      {groups.length === 0 && (
        <div className="text-center text-gray-400 mt-12">Группы не созданы</div>
      )}
    </div>
  );
}

export default GroupsPage;
