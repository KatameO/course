import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import http from '../http-common';

function StudentsPage() {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        loadStudents();
    }, []);

    const loadStudents = async () => {
        try {
            setLoading(true);
            const response = await http.get('/students');
            console.log('👤 Студенты из API:', response.data);
            
            if (Array.isArray(response.data)) {
                setStudents(response.data);
            } else {
                setStudents([]);
            }
        } catch (err) {
            console.error('❌ Ошибка студентов:', err);
            setError('Ошибка загрузки студентов');
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div style={{textAlign: 'center', padding: '100px', fontSize: '1.2rem'}}>⏳ Загрузка списка студентов...</div>;

    return (
        <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '20px' }}>
            {/* Шапка страницы с кнопкой добавления */}
            <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center', 
                marginBottom: '30px',
                borderBottom: '2px solid #eee',
                paddingBottom: '20px'
            }}>
                <div>
                    <h1 style={{ margin: 0, color: '#333' }}>👥 Студенты</h1>
                    <p style={{ margin: '5px 0 0', color: '#666' }}>Всего в базе: <strong>{students.length}</strong></p>
                </div>
                <Link to="/students/add" style={{ 
                    padding: '12px 24px', 
                    background: '#28a745', 
                    color: '#fff', 
                    borderRadius: '8px', 
                    textDecoration: 'none',
                    fontWeight: 'bold',
                    boxShadow: '0 2px 5px rgba(40, 167, 69, 0.3)'
                }}>
                    + Добавить студента
                </Link>
            </div>

            {error && <div style={{ color: 'red', marginBottom: '20px' }}>{error}</div>}
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
                {students.map(s => (
                    <div key={s.id} style={{ 
                        position: 'relative',
                        padding: '20px', 
                        border: '1px solid #ddd', 
                        borderRadius: '12px', 
                        background: '#fff',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                        transition: 'transform 0.2s ease-in-out'
                    }}>
                        {/* Контент карточки (ссылка на детали) */}
                        <Link to={`/students/${s.id}`} style={{ textDecoration: 'none', color: 'inherit', display: 'flex', alignItems: 'center' }}>
                            <div style={{ 
                                width: '50px', 
                                height: '50px', 
                                background: '#6f42c1', 
                                color: '#fff', 
                                borderRadius: '50%', 
                                display: 'flex', 
                                alignItems: 'center', 
                                justifyContent: 'center', 
                                marginRight: '15px', 
                                fontWeight: 'bold',
                                fontSize: '1.2rem',
                                flexShrink: 0
                            }}>
                                {s.name ? s.name.charAt(0).toUpperCase() : '?'}
                            </div>
                            <div style={{ paddingRight: '40px' }}>
                                <h4 style={{ margin: 0, fontSize: '1.1rem' }}>{s.name}</h4>
                                <p style={{ margin: '4px 0 0', fontSize: '14px', color: '#666' }}>
                                    {s.group_name || 'Группа не указана'}
                                </p>
                            </div>
                        </Link>

                        {/* Кнопка быстрого редактирования в углу карточки */}
                        <button 
                            onClick={(e) => {
                                e.preventDefault(); // Чтобы не сработал переход по ссылке карточки
                                navigate(`/students/edit/${s.id}`);
                            }}
                            style={{
                                position: 'absolute',
                                top: '15px',
                                right: '15px',
                                background: '#f8f9fa',
                                border: '1px solid #ddd',
                                borderRadius: '6px',
                                padding: '5px 8px',
                                cursor: 'pointer',
                                fontSize: '16px'
                            }}
                            title="Редактировать"
                        >
                            ✏️
                        </button>
                    </div>
                ))}
            </div>

            {students.length === 0 && !error && (
                <div style={{ textAlign: 'center', padding: '50px', color: '#999' }}>
                    <h3>Студентов пока нет</h3>
                    <p>Нажмите кнопку выше, чтобы добавить первого студента.</p>
                </div>
            )}
        </div>
    );
}

export default StudentsPage;