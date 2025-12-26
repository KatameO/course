import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useStudent, useCreateStudent, useUpdateStudent, useDeleteStudent } from '@/hooks/useStudents';
import { useGroups } from '@/hooks/useGroups';
import type { Group } from '@/types';

function StudentForm() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEditMode = !!id;
  const studentId = Number(id);

  const { data: groups = [] } = useGroups();
  const { data: existingStudent } = useStudent(studentId);
  const createMutation = useCreateStudent();
  const updateMutation = useUpdateStudent();
  const deleteMutation = useDeleteStudent();

  const [student, setStudent] = useState({
    name: '',
    student_group_id: '',
  });

  useEffect(() => {
    if (isEditMode && existingStudent) {
      setStudent({
        name: existingStudent.name,
        student_group_id: existingStudent.student_group_id?.toString() || '',
      });
    }
  }, [isEditMode, existingStudent]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (isEditMode) {
        await updateMutation.mutateAsync({ id: studentId, data: student });
      } else {
        await createMutation.mutateAsync(student);
      }
      navigate('/students');
    } catch (err: any) {
      const serverMessage = err.response?.data?.message || 'Ошибка при сохранении данных';
      alert(serverMessage);
    }
  };

  const handleDelete = async () => {
    if (window.confirm(`Вы уверены, что хотите полностью удалить студента ${student.name}?`)) {
      try {
        await deleteMutation.mutateAsync(studentId);
        navigate('/students');
      } catch (err) {
        console.error('Ошибка при удалении', err);
        alert('Не удалось удалить студента');
      }
    }
  };

  const isLoading = createMutation.isPending || updateMutation.isPending || deleteMutation.isPending;

  return (
    <div className="max-w-lg mx-auto my-10 p-8 bg-white rounded-xl shadow-lg">
      <h2 className="mb-6 text-2xl font-semibold">
        {isEditMode ? 'Редактировать студента' : 'Добавить студента'}
      </h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-5">
          <label className="block mb-2 font-bold">ФИО Студента</label>
          <input
            type="text"
            required
            className="w-full p-3 rounded-lg border border-gray-300 box-border outline-none focus:ring-2 focus:ring-green-500"
            value={student.name}
            onChange={(e) => setStudent({ ...student, name: e.target.value })}
            placeholder="Иванов Иван Иванович"
          />
        </div>

        <div className="mb-8">
          <label className="block mb-2 font-bold">Группа</label>
          <select
            className="w-full p-3 rounded-lg border border-gray-300 box-border outline-none focus:ring-2 focus:ring-green-500"
            value={student.student_group_id}
            onChange={(e) => setStudent({ ...student, student_group_id: e.target.value })}
          >
            <option value="">Выберите группу</option>
            {groups.map((g: Group) => (
              <option key={g.id} value={g.id}>
                {g.name}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-2.5">
          <div className="flex gap-2.5">
            <button
              type="submit"
              disabled={isLoading}
              className={`flex-[2] p-3 text-white border-none rounded-lg font-bold ${
                isLoading
                  ? 'bg-gray-500 cursor-not-allowed'
                  : 'bg-green-600 hover:bg-green-700 cursor-pointer'
              }`}
            >
              {isLoading ? '...' : 'Сохранить'}
            </button>
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="flex-1 p-3 bg-gray-100 text-gray-600 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-200"
            >
              Отмена
            </button>
          </div>

          {/* Кнопка удаления только при редактировании */}
          {isEditMode && (
            <button
              type="button"
              onClick={handleDelete}
              disabled={isLoading}
              className={`flex-1 p-3 text-white border-none rounded-lg font-bold mt-2.5 transition-colors ${
                isLoading
                  ? 'bg-gray-500 cursor-not-allowed'
                  : 'bg-red-500 hover:bg-red-600 cursor-pointer'
              }`}
            >
              🗑️ Удалить студента
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default StudentForm;
