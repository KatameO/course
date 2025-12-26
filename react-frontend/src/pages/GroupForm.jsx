import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import http from '../http-common';

function GroupForm() {
    const { id } = useParams();
    const navigate = useNavigate();
    
    // Определяем, режим ли это создания новой группы
    const isNew = !id || id === 'new';
    
    const [name, setName] = useState('');
    const [loading, setLoading] = useState(isNew ? false : true);
    const [error, setError] = useState(null);

    useEffect(() => {
        // Загружаем данные только если мы РЕДАКТИРУЕМ (id не "new" и существует)
        if (!isNew) {
            http.get(`/groups/${id}`)
                .then(res => {
                    setName(res.data.name);
                    setLoading(false);
                })
                .catch(err => {
                    console.error(err);
                    setError("Группа не найдена");
                    setLoading(false);
                });
        }
    }, [id, isNew]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isNew) {
                await http.post('/groups', { name });
            } else {
                await http.put(`/groups/${id}`, { name });
            }
            navigate('/groups');
        } catch (err) {
            alert("Ошибка при сохранении");
        }
    };

    if (loading) return <div style={{ textAlign: 'center', padding: '50px' }}>⏳ Загрузка...</div>;
    
    // Показываем ошибку только если это не новая группа и загрузка провалилась
    if (error && !isNew) return (
        <div style={{ textAlign: 'center', padding: '50px' }}>
            <h2>{error}</h2>
            <Link to="/groups">Вернуться к списку</Link>
        </div>
    );

    return (
        <div style={{ maxWidth: '600px', margin: '40px auto', padding: '0 20px' }}>
            <div style={{ marginBottom: '20px' }}>
                <Link to="/groups" style={{ color: '#17a2b8', textDecoration: 'none' }}>← Назад к списку</Link>
            </div>
            
            <div style={{ background: 'white', padding: '30px', borderRadius: '16px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
                <h2 style={{ marginBottom: '25px' }}>{isNew ? '✨ Новая группа' : '✏️ Редактировать название'}</h2>
                
                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: '20px' }}>
                        <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Название группы</label>
                        <input 
                            type="text" 
                            value={name} 
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Например: 02361-ДБ"
                            required
                            style={{ 
                                width: '100%', padding: '12px', borderRadius: '8px', 
                                border: '1px solid #ddd', outline: 'none', fontSize: '16px' 
                            }} 
                        />
                    </div>
                    
                    <button type="submit" style={{ 
                        width: '100%', padding: '12px', background: '#17a2b8', 
                        color: 'white', border: 'none', borderRadius: '8px', 
                        cursor: 'pointer', fontWeight: 'bold', fontSize: '16px' 
                    }}>
                        {isNew ? 'Создать группу' : 'Сохранить изменения'}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default GroupForm;