import { useParams, Link, useNavigate } from 'react-router-dom';
import { useStudent } from '@/hooks/useStudents';

function StudentDetail() {
  const { id } = useParams<{ id: string }>();
  const studentId = Number(id);
  const navigate = useNavigate();

  const { data: student, isLoading, error } = useStudent(studentId);

  if (isLoading) {
    return (
      <div className="text-center py-24 text-lg">Загрузка данных...</div>
    );
  }

  if (error || !student) {
    return (
      <div className="p-10 text-center bg-red-50 border border-red-300 rounded-lg m-5">
        <h3>Упс! Что-то пошло не так</h3>
        <p>{error ? 'Ошибка при связи с сервером' : 'Данные студента отсутствуют'}</p>
        <button
          onClick={() => navigate('/students')}
          className="px-5 py-2.5 bg-blue-600 text-white border-none rounded cursor-pointer hover:bg-blue-700"
        >
          ← Назад к списку
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-5">
      <div className="flex justify-between items-center mb-5">
        <Link to="/students" className="text-blue-600 no-underline font-medium hover:underline">
          ← К списку студентов
        </Link>

        <div className="flex gap-2.5">
          <button
            onClick={() => navigate(`/students/edit/${id}`)}
            className="px-6 py-2.5 bg-yellow-500 text-white border-none rounded-lg cursor-pointer font-bold hover:bg-yellow-600"
          >
            ✏️ Редактировать
          </button>
        </div>
      </div>

      <div className="flex items-center gap-5 mb-10 bg-white p-5 rounded-xl shadow-sm">
        <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white text-3xl font-bold">
          {student?.name?.charAt(0) || '?'}
        </div>
        <div>
          <h1 className="m-0">{student?.name || 'Без имени'}</h1>
          <p className="mt-1 mb-0 text-gray-600">
            Группа:{' '}
            <span className="text-green-500 font-bold">
              {student?.group_name || 'Не назначена'}
            </span>
          </p>
        </div>
      </div>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-5">
        {/* Карточка инфо */}
        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
          <h3 className="mt-0 pb-2.5 border-b-2 border-blue-600 mb-4">Карточка студента</h3>
          <div className="flex justify-between mb-2.5">
            <span>ID:</span> <strong>{student?.id}</strong>
          </div>
          <div className="flex justify-between mb-2.5">
            <span>ФИО:</span> <strong>{student?.name}</strong>
          </div>
          <div className="flex justify-between mb-2.5">
            <span>Группа ID:</span> <strong>{student?.student_group_id || '—'}</strong>
          </div>
        </div>

        {/* Карточка оценок */}
        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
          <h3 className="mt-0 pb-2.5 border-b-2 border-green-500 mb-4">Успеваемость</h3>
          {student?.grades && student.grades.length > 0 ? (
            student.grades.map((grade, idx) => (
              <div
                key={idx}
                className="flex justify-between py-2.5 border-b border-gray-100"
              >
                <span>{grade.discipline_name}</span>
                <span
                  className={`font-bold ${
                    grade.mark >= 60 ? 'text-green-500' : 'text-red-500'
                  }`}
                >
                  {grade.mark}
                </span>
              </div>
            ))
          ) : (
            <p className="text-gray-400 text-center mt-5">Оценок пока нет</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default StudentDetail;
