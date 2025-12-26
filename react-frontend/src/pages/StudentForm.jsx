import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import http from '../http-common';

function StudentForm() {
    const { id } = useParams(); 
    const navigate = useNavigate();
    const isEditMode = !!id;

    const [student, setStudent] = useState({
        name: '',
        student_group_id: ''
    });
    const [groups, setGroups] = useState([]); 
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        loadGroups();
        if (isEditMode) {
            loadStudent();
        }
    }, [id]);

    const loadGroups = async () => {
        try {
            const res = await http.get('/groups');
            setGroups(res.data);
        } catch (err) {
            console.error("Ошибка загрузки групп", err);
        }
    };

    const loadStudent = async () => {
        try {
            const res = await http.get(`/students/${id}`);
            const data = Array.isArray(res.data) ? res.data[0] : res.data;
            setStudent({
                name: data.name,
                student_group_id: data.student_group_id || ''
            });
        } catch (err) {
            console.error("Ошибка загрузки студента", err);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            if (isEditMode) {
                await http.put(`/students/${id}`, student);
            } else {
                await http.post('/students', student);
            }
            navigate('/students');
        } catch (err) {
            const serverMessage = err.response?.data?.message || "Ошибка при сохранении данных";
            alert(serverMessage);
        } finally {
            setLoading(false);
        }
    };

    // --- НОВАЯ ФУНКЦИЯ УДАЛЕНИЯ ---
    const handleDelete = async () => {
        if (window.confirm(`Вы уверены, что хотите полностью удалить студента ${student.name}?`)) {
            try {
                setLoading(true);
                await http.delete(`/students/${id}`);
                navigate('/students');
            } catch (err) {
                console.error("Ошибка при удалении", err);
                alert("Не удалось удалить студента");
            } finally {
                setLoading(false);
            }
        }
    };

    return (
        <div style={{ maxWidth: '500px', margin: '40px auto', padding: '30px', background: 'white', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
            <h2 style={{ marginBottom: '25px' }}>{isEditMode ? '📝 Редактировать студента' : '👤 Добавить студента'}</h2>
            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '20px' }}>
                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>ФИО Студента</label>
                    <input
                        type="text"
                        required
                        style={inputStyle}
                        value={student.name}
                        onChange={(e) => setStudent({...student, name: e.target.value})}
                        placeholder="Иванов Иван Иванович"
                    />
                </div>

                <div style={{ marginBottom: '30px' }}>
                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Группа</label>
                    <select
                        style={inputStyle}
                        value={student.student_group_id}
                        onChange={(e) => setStudent({...student, student_group_id: e.target.value})}
                    >
                        <option value="">Выберите группу</option>
                        {groups.map(g => (
                            <option key={g.id} value={g.id}>{g.name}</option>
                        ))}
                    </select>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <div style={{ display: 'flex', gap: '10px' }}>
                        <button type="submit" disabled={loading} style={saveButtonStyle}>
                            {loading ? '...' : 'Сохранить'}
                        </button>
                        <button type="button" onClick={() => navigate(-1)} style={cancelButtonStyle}>
                            Отмена
                        </button>
                    </div>

                    {/* Кнопка удаления только при редактировании */}
                    {isEditMode && (
                        <button 
                            type="button" 
                            onClick={handleDelete} 
                            disabled={loading}
                            style={deleteButtonStyle}
                        >
                            🗑️ Удалить студента
                        </button>
                    )}
                </div>
            </form>
        </div>
    );
}

const inputStyle = { width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd', boxSizing: 'border-box', outline: 'none' };
const saveButtonStyle = { flex: 2, padding: '12px', background: '#28a745', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' };
const cancelButtonStyle = { flex: 1, padding: '12px', background: '#f8f9fa', color: '#666', border: '1px solid #ddd', borderRadius: '8px', cursor: 'pointer' };
const deleteButtonStyle = { 
    flex: '1', 
    padding: '12px', 
    background: '#ff4d4f', 
    color: 'white',        
    border: 'none',        
    borderRadius: '8px', 
    cursor: 'pointer', 
    fontWeight: 'bold',    
    marginTop: '10px',
    transition: 'background 0.3s' 
};
export default StudentForm;