import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import http from "../http-common";

function AddDiscipline() {
    const [name, setName] = useState("");
    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        
        try {
            const response = await http.post("/disciplines", { name }); // ИЗМЕНИТЬ
            console.log('✅ Дисциплина добавлена:', response.data);
            setSubmitted(true);
        } catch (err) {
            console.error('❌ Ошибка добавления:', err);
            setError(err.response?.data?.error || 'Ошибка добавления');
        }
    };

    if (submitted) {
        return <Navigate to="/listDisciplines" />;
    }

    return (
        <div style={{ maxWidth: '500px', margin: '0 auto' }}>
            <h2>Добавление новой дисциплины</h2>
            
            {error && (
                <div style={{ color: 'red', marginBottom: '15px' }}>
                    {error}
                </div>
            )}
            
            <form onSubmit={handleSubmit}>
                <input 
                    type="text" 
                    value={name}
                    placeholder="Наименование дисциплины" 
                    onChange={(e) => setName(e.target.value)}
                    required
                    style={{
                        width: '100%',
                        padding: '10px',
                        marginBottom: '15px',
                        fontSize: '16px'
                    }}
                />
                <button 
                    type="submit"
                    style={{
                        padding: '10px 20px',
                        backgroundColor: '#28a745',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer'
                    }}
                >
                    Добавить
                </button>
            </form>
        </div>
    );
}

export default AddDiscipline;