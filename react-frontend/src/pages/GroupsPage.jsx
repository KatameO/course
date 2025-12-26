import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import http from '../http-common';

function GroupsPage() {
    const [groups, setGroups] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        loadGroups();
    }, []);

    const loadGroups = async () => {
        try {
            setLoading(true);
            const res = await http.get('/groups');
            setGroups(res.data);
        } catch (err) {
            console.error("Ошибка при загрузке групп:", err);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div style={{ textAlign: 'center', padding: '50px' }}>⏳ Загрузка групп...</div>;

    return (
        <div style={{ maxWidth: '800px', margin: '40px auto', padding: '0 20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
                <h2 style={{ fontSize: '24px', margin: 0 }}>👥 Список групп</h2>
                <button 
                    onClick={() => navigate('/groups/new')} 
                    style={{ 
                        padding: '10px 20px', 
                        background: '#28a745', 
                        color: 'white', 
                        border: 'none', 
                        borderRadius: '8px', 
                        cursor: 'pointer', 
                        fontWeight: 'bold' 
                    }}
                >
                    + Добавить группу
                </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {groups.map((group) => (
                    <div 
                        key={group.id} 
                        onClick={() => navigate(`/groups/${group.id}`)}
                        style={{ 
                            background: 'white', 
                            padding: '15px 20px', 
                            borderRadius: '12px', 
                            boxShadow: '0 2px 8px rgba(0,0,0,0.06)', 
                            display: 'flex', 
                            alignItems: 'center',
                            position: 'relative',
                            border: '1px solid #f0f0f0',
                            cursor: 'pointer'
                        }}
                    >
                        {/* Круглая иконка с первыми двумя символами названия */}
                        <div style={{ 
                            width: '45px', 
                            height: '45px', 
                            background: '#6f42c1', 
                            color: '#fff', 
                            borderRadius: '50%', 
                            display: 'flex', 
                            alignItems: 'center', 
                            justifyContent: 'center', 
                            marginRight: '15px', 
                            fontWeight: 'bold',
                            fontSize: '15px',
                            flexShrink: 0
                        }}>
                            {group.name ? group.name.substring(0, 2).toUpperCase() : '??'}
                        </div>

                        <div style={{ flex: 1 }}>
                            <div style={{ display: 'flex', flexDirection: 'column' }}>
                                <span style={{ fontWeight: '600', fontSize: '17px', color: '#333' }}>
                                    {group.name}
                                </span>
                                <span style={{ fontSize: '12px', color: '#999' }}>
                                    ID группы: {group.id}
                                </span>
                            </div>
                        </div>

                        {/* Вместо кнопки edit оставляем только стрелочку или индикатор перехода, 
                            так как всё управление внутри http://localhost:5173/groups/1 */}
                        <div style={{ color: '#ccc', fontSize: '20px' }}>
                            ›
                        </div>
                    </div>
                ))}
            </div>

            {groups.length === 0 && (
                <div style={{ textAlign: 'center', color: '#999', marginTop: '50px' }}>
                    Группы не созданы
                </div>
            )}
        </div>
    );
}

export default GroupsPage;