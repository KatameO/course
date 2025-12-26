import React, { useState, useEffect } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import http from "../http-common";

function DisciplineData() {

    const { id } = useParams();
    

    const [discipline, setDiscipline] = useState({
        id: id,
        name: ""
    });
    

    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(true);


    useEffect(() => {
        if (!id) {
            setLoading(false);
            return;
        }

        function getDiscipline() {
            http.get("/discipline/" + id)
                .then(response => {
                    setDiscipline(prevDiscipline => ({
                        ...prevDiscipline,
                        name: response.data.name
                    }));
                    setLoading(false);
                })
                .catch(e => {
                    console.log(e);
                    setLoading(false);
                });
        }

        getDiscipline();
    }, [id]); 

    function handleChange(event) {
        setDiscipline({
            ...discipline,
            name: event.target.value
        });
    }

    function handleSubmit(event) {
        event.preventDefault();
        const data = {
            name: discipline.name
        };
        
        http.post("/updateDiscipline/" + discipline.id, data)
            .then(() => {
                setSubmitted(true);
            })
            .catch(e => {
                console.log(e);
            });
    }

    function deleteDiscipline() {
        http.post("/deleteDiscipline/" + discipline.id)
            .then(() => {
                setSubmitted(true);
            })
            .catch(e => {
                console.log(e);
            });
    }

    if (loading) {
        return <div>Загрузка данных дисциплины...</div>;
    }

    if (submitted) {
        return <Navigate to="/listDisciplines" />;
    }

    return (
        <div style={{ maxWidth: '500px', margin: '0 auto' }}>
            <h2>Редактирование дисциплины ID: {id}</h2>
            <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
                <input 
                    type="text" 
                    name="name" 
                    value={discipline.name} 
                    placeholder="Наименование дисциплины" 
                    onChange={handleChange}
                    style={{
                        width: '100%',
                        padding: '10px',
                        marginBottom: '10px',
                        fontSize: '16px'
                    }}
                />
                <button 
                    type="submit"
                    style={{
                        padding: '10px 20px',
                        backgroundColor: '#17a2b8',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        marginRight: '10px'
                    }}
                >
                    Обновить
                </button>
            </form>
            <button 
                onClick={deleteDiscipline}
                style={{
                    padding: '10px 20px',
                    backgroundColor: '#dc3545',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer'
                }}
            >
                Удалить дисциплину
            </button>
        </div>
    );
}

export default DisciplineData;