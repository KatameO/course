import { Link, useNavigate } from 'react-router-dom';
import { useStudents } from '@/hooks/useStudents';
import type { Student } from '@/types';

function StudentsPage() {
  const { data: students = [], isLoading, error } = useStudents();
  const navigate = useNavigate();

  if (isLoading) {
    return (
      <div className="text-center py-24 text-xl">
        Загрузка списка студентов...
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-5">
      {/* Шапка страницы с кнопкой добавления */}
      <div className="flex justify-between items-center mb-8 border-b-2 border-gray-200 pb-5">
        <div>
          <h1 className="m-0 text-gray-800 text-3xl font-bold">Студенты</h1>
          <p className="mt-1 mb-0 text-gray-600">
            Всего в базе: <strong>{students.length}</strong>
          </p>
        </div>
        <Link
          to="/students/add"
          className="px-6 py-3 bg-green-600 text-white rounded-lg no-underline font-bold shadow-md shadow-green-600/30 hover:bg-green-700"
        >
          + Добавить студента
        </Link>
      </div>

      {error && (
        <div className="text-red-600 mb-5 p-3 bg-red-50 rounded border border-red-300">
          Ошибка загрузки студентов
        </div>
      )}

      <div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-5">
        {students.map((s: Student) => (
          <div
            key={s.id}
            className="relative p-5 border border-gray-300 rounded-xl bg-white shadow-sm transition-transform hover:scale-105"
          >
            {/* Контент карточки (ссылка на детали) */}
            <Link
              to={`/students/${s.id}`}
              className="no-underline text-inherit flex items-center"
            >
              <div className="w-12 h-12 bg-purple-600 text-white rounded-full flex items-center justify-center mr-4 font-bold text-lg flex-shrink-0">
                {s.name ? s.name.charAt(0).toUpperCase() : '?'}
              </div>
              <div className="pr-10">
                <h4 className="m-0 text-lg font-semibold">{s.name}</h4>
                <p className="mt-1 mb-0 text-sm text-gray-600">
                  {s.group_name || 'Группа не указана'}
                </p>
              </div>
            </Link>

            {/* Кнопка быстрого редактирования */}
            <button
              onClick={(e) => {
                e.preventDefault();
                navigate(`/students/edit/${s.id}`);
              }}
              className="absolute top-4 right-4 bg-gray-100 border border-gray-300 rounded-md px-2 py-1 cursor-pointer text-base hover:bg-gray-200"
              title="Редактировать"
            >
              ✏️
            </button>
          </div>
        ))}
      </div>

      {students.length === 0 && !error && (
        <div className="text-center py-12 text-gray-400">
          <h3>Студентов пока нет</h3>
          <p>Нажмите кнопку выше, чтобы добавить первого студента.</p>
        </div>
      )}
    </div>
  );
}

export default StudentsPage;
