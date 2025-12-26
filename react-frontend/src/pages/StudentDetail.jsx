import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import http from '../http-common';

function StudentDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [student, setStudent] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        loadStudent();
    }, [id]);

    const loadStudent = async () => {
        try {
            setLoading(true);
            const response = await http.get(`/students/${id}`);
            const data = Array.isArray(response.data) ? response.data[0] : response.data;
            
            if (!data) {
                setError('Студент не найден в базе данных');
            } else {
                setStudent(data);
            }
        } catch (err) {
            setError('Ошибка при связи с сервером');
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <div style={{ textAlign: 'center', padding: '100px', fontSize: '18px' }}>⌛ Загрузка данных...</div>;
    }

    if (error || !student) {
        return (
            <div style={{ padding: '40px', textAlign: 'center', background: '#fff1f0', border: '1px solid #ffa39e', borderRadius: '8px', margin: '20px' }}>
                <h3>Упс! Что-то пошло не так</h3>
                <p>{error || 'Данные студента отсутствуют'}</p>
                <button onClick={() => navigate('/students')} style={{ padding: '10px 20px', backgroundColor: '#1890ff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                    ← Назад к списку
                </button>
            </div>
        );
    }

    return (
        <div style={{ maxWidth: '900px', margin: '0 auto', padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <Link to="/students" style={{ color: '#1890ff', textDecoration: 'none', fontWeight: '500' }}>
                    ← К списку студентов
                </Link>
                
                {/* Теперь здесь только кнопка редактирования */}
                <div style={{ display: 'flex', gap: '10px' }}>
                    <button 
                        onClick={() => navigate(`/students/edit/${id}`)}
                        style={{ padding: '10px 24px', background: '#faad14', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}
                    >
                        ✏️ Редактировать
                    </button>
                </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '40px', background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
                <div style={{ width: '70px', height: '70px', backgroundColor: '#1890ff', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '28px', fontWeight: 'bold' }}>
                    {student?.name?.charAt(0) || '?'}
                </div>
                <div>
                    <h1 style={{ margin: 0 }}>{student?.name || 'Без имени'}</h1>
                    <p style={{ margin: '5px 0 0', color: '#666' }}>
                        Группа: <span style={{ color: '#52c41a', fontWeight: 'bold' }}>{student?.group_name || 'Не назначена'}</span>
                    </p>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
                {/* Карточка инфо */}
                <div style={cardStyle}>
                    <h3 style={cardTitleStyle}>📋 Карточка студента</h3>
                    <div style={rowStyle}><span>ID:</span> <strong>{student?.id}</strong></div>
                    <div style={rowStyle}><span>ФИО:</span> <strong>{student?.name}</strong></div>
                    <div style={rowStyle}><span>Группа ID:</span> <strong>{student?.student_group_id || '—'}</strong></div>
                </div>

                {/* Карточка оценок */}
                <div style={cardStyle}>
                    <h3 style={{...cardTitleStyle, borderBottomColor: '#52c41a'}}>📊 Успеваемость</h3>
                    {student?.grades && student.grades.length > 0 ? (
                        student.grades.map((grade, idx) => (
                            <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #f0f0f0' }}>
                                <span>{grade.discipline_name}</span>
                                <span style={{ fontWeight: 'bold', color: grade.mark >= 60 ? '#52c41a' : '#f5222d' }}>{grade.mark}</span>
                            </div>
                        ))
                    ) : (
                        <p style={{ color: '#999', textAlign: 'center', marginTop: '20px' }}>Оценок пока нет</p>
                    )}
                </div>
            </div>
        </div>
    );
}

const cardStyle = { background: 'white', padding: '20px', borderRadius: '12px', border: '1px solid #eee', boxShadow: '0 2px 5px rgba(0,0,0,0.03)' };
const cardTitleStyle = { marginTop: 0, paddingBottom: '10px', borderBottom: '2px solid #1890ff', marginBottom: '15px' };
const rowStyle = { display: 'flex', justifyContent: 'space-between', marginBottom: '10px' };

export default StudentDetail;