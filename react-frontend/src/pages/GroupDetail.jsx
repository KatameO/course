import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import http from '../http-common';

function GroupDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [group, setGroup] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadData();
    }, [id]);

    const loadData = async () => {
        try {
            setLoading(true);
            const res = await http.get(`/groups/${id}`);
            setGroup(res.data);
        } catch (err) {
            console.error("Ошибка загрузки:", err);
        } finally {
            setLoading(false);
        }
    };

    const setLeader = async (studentId) => {
        try {
            // Маршрут, который мы добавили в server.js
            await http.post(`/groups/${id}/leader/${studentId}`);
            loadData(); // Обновляем список, чтобы увидеть "звезду"
        } catch (err) {
            alert("Ошибка при назначении старосты");
        }
    };

    const handleDelete = async () => {
        if (window.confirm('Удалить эту группу?')) {
            await http.delete(`/groups/${id}`);
            navigate('/groups');
        }
    };

    if (loading) return <div style={{ textAlign: 'center', padding: '50px' }}>⏳ Загрузка...</div>;
    if (!group) return <div style={{ textAlign: 'center', padding: '50px' }}>Группа не найдена</div>;

    return (
        <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
                <Link to="/groups" style={{ color: '#1890ff', textDecoration: 'none' }}>← К списку групп</Link>
                <div style={{ display: 'flex', gap: '10px' }}>
                    <button onClick={() => navigate(`/groups/edit/${id}`)} style={{ background: '#faad14', color: 'white', border: 'none', padding: '10px 15px', borderRadius: '8px', cursor: 'pointer' }}>✏️ Редактировать</button>
                    <button onClick={handleDelete} style={{ background: '#ff4d4f', color: 'white', border: 'none', padding: '10px 15px', borderRadius: '8px', cursor: 'pointer' }}>🗑️ Удалить</button>
                </div>
            </div>

            <div style={{ background: 'white', padding: '30px', borderRadius: '16px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', marginBottom: '30px' }}>
                <h1 style={{ margin: 0 }}>Группа: {group.name}</h1>
                <p style={{ color: '#666' }}>Всего студентов: {group.students?.length || 0}</p>
            </div>

            <h2>👥 Состав группы</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
                {group.students?.map((s) => (
                    <div key={s.id} style={{ 
                        position: 'relative', padding: '20px', 
                        border: s.is_leader ? '2px solid #ffc107' : '1px solid #ddd', 
                        borderRadius: '12px', background: '#fff', 
                        display: 'flex', alignItems: 'center' 
                    }}>
                        <div style={{ 
                            width: '45px', height: '45px', 
                            background: s.is_leader ? '#ffc107' : '#6f42c1', 
                            color: '#fff', borderRadius: '50%', 
                            display: 'flex', alignItems: 'center', justifyContent: 'center', 
                            marginRight: '15px', fontWeight: 'bold' 
                        }}>
                            {s.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                            <h4 style={{ margin: 0 }}>{s.name}</h4>
                            {s.is_leader && <span style={{ fontSize: '11px', color: '#ff9800', fontWeight: 'bold' }}>⭐ СТАРОСТА</span>}
                        </div>

                        {!s.is_leader && (
                            <button onClick={() => setLeader(s.id)} style={{ position: 'absolute', right: '45px', background: '#eee', border: 'none', borderRadius: '4px', cursor: 'pointer', padding: '5px' }} title="Назначить старостой">⭐</button>
                        )}
                        <button onClick={() => navigate(`/students/edit/${s.id}`)} style={{ position: 'absolute', right: '15px', background: 'none', border: 'none', cursor: 'pointer' }}>⚙️</button>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default GroupDetail;