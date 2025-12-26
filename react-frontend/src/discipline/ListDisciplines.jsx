import  { useState, useEffect } from 'react';
import http from '../http-common';

function ListDisciplines() {
    const [disciplines, setDisciplines] = useState([]);
    const [newName, setNewName] = useState('');
    const [editingId, setEditingId] = useState(null);
    const [editName, setEditName] = useState('');

    useEffect(() => {
        loadDisciplines();
    }, []);

    const loadDisciplines = async () => {
        try {
            const res = await http.get('/disciplines');
            setDisciplines(res.data);
        } catch (err) {
            console.error("Ошибка загрузки дисциплин:", err);
        }
    };

    const handleAdd = async (e) => {
        e.preventDefault();
        if (!newName.trim()) return;
        try {
            await http.post('/disciplines', { name: newName });
            setNewName('');
            loadDisciplines();
        } catch (err) {
            alert("Ошибка при добавлении");
        }
    };

    const handleUpdate = async (id) => {
        try {
            await http.put(`/disciplines/${id}`, { name: editName });
            setEditingId(null);
            loadDisciplines();
        } catch (err) {
            alert("Ошибка при обновлении");
        }
    };

    const handleDelete = async (id, name) => {
        if (window.confirm(`⚠️ Удалить дисциплину "${name}" из системы?`)) {
            try {
                await http.delete(`/disciplines/${id}`);
                setEditingId(null); // Закрываем режим редактирования после удаления
                loadDisciplines();
            } catch (err) {
                alert("Ошибка удаления. Возможно, дисциплина используется.");
            }
        }
    };

    return (
        <div style={{ maxWidth: '800px', margin: '40px auto', padding: '0 20px' }}>
            <h2 style={{ marginBottom: '25px', fontSize: '24px' }}>📚 Список дисциплин</h2>

            {/* Форма добавления */}
            <div style={{ marginBottom: '30px' }}>
                <form onSubmit={handleAdd} style={{ display: 'flex', gap: '10px' }}>
                    <input 
                        type="text" 
                        placeholder="Название новой дисциплины"
                        value={newName}
                        onChange={(e) => setNewName(e.target.value)}
                        style={{ flex: 1, padding: '10px 15px', borderRadius: '8px', border: '1px solid #ddd', outline: 'none' }}
                    />
                    <button type="submit" style={{ padding: '10px 20px', background: '#28a745', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>
                        Добавить
                    </button>
                </form>
            </div>

            {/* Список */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {disciplines.map((d) => (
                    <div key={d.id} style={{ 
                        background: 'white', 
                        padding: '15px 20px', 
                        borderRadius: '12px', 
                        boxShadow: '0 2px 8px rgba(0,0,0,0.06)', 
                        display: 'flex', 
                        alignItems: 'center',
                        border: '1px solid #f0f0f0'
                    }}>
                        {/* Аватарка */}
                        <div style={{ 
                            width: '45px', height: '45px', background: '#6f42c1', 
                            color: '#fff', borderRadius: '50%', display: 'flex', 
                            alignItems: 'center', justifyContent: 'center', 
                            marginRight: '15px', fontWeight: 'bold', flexShrink: 0
                        }}>
                            {d.name.charAt(0).toUpperCase()}
                        </div>

                        <div style={{ flex: 1 }}>
                            {editingId === d.id ? (
                                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                                    <input 
                                        value={editName}
                                        onChange={(e) => setEditName(e.target.value)}
                                        style={{ padding: '8px 12px', borderRadius: '6px', border: '1px solid #1890ff', width: '250px', outline: 'none' }}
                                        autoFocus
                                    />
                                    <button onClick={() => handleUpdate(d.id)} title="Сохранить" style={{ background: '#52c41a', color: 'white', border: 'none', borderRadius: '6px', padding: '8px 12px', cursor: 'pointer' }}>✓</button>
                                    
                                    {/* КНОПКА УДАЛЕНИЯ ПОЯВЛЯЕТСЯ ТОЛЬКО ЗДЕСЬ */}
                                    <button 
                                        onClick={() => handleDelete(d.id, d.name)} 
                                        title="Удалить дисциплину"
                                        style={{ background: '#ff4d4f', color: 'white', border: 'none', borderRadius: '6px', padding: '8px 12px', cursor: 'pointer' }}
                                    >
                                        🗑️
                                    </button>

                                    <button onClick={() => setEditingId(null)} title="Отмена" style={{ background: '#f0f0f0', color: '#666', border: 'none', borderRadius: '6px', padding: '8px 12px', cursor: 'pointer' }}>✕</button>
                                </div>
                            ) : (
                                <div style={{ display: 'flex', flexDirection: 'column' }}>
                                    <span style={{ fontWeight: '600', fontSize: '16px', color: '#333' }}>{d.name}</span>
                                    <span style={{ fontSize: '12px', color: '#999' }}>ID: {d.id}</span>
                                </div>
                            )}
                        </div>

                        {/* Кнопка изменения (карандаш) */}
                        <div style={{ display: 'flex', alignItems: 'center' }}>
                            {editingId !== d.id && (
                                <button 
                                    onClick={() => { setEditingId(d.id); setEditName(d.name); }}
                                    style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '18px', padding: '5px' }}
                                    title="Изменить или удалить"
                                >
                                    ✏️
                                </button>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default ListDisciplines;