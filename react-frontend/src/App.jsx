import React, { useState, useEffect } from 'react';
import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom';
import http from './http-common';

// Layout
import Header from './layout/Header';

// Auth
import Login from './components/Login';
import Register from './components/Register';
import ProtectedRoute from './components/ProtectedRoute';

// Discipline pages
import ListDisciplines from './discipline/ListDisciplines';
import AddDiscipline from './discipline/AddDiscipline';
import DisciplineData from './discipline/DisciplineData';

// Student & Group pages 
import StudentsPage from './pages/StudentsPage';
import StudentDetail from './pages/StudentDetail';
import StudentForm from './pages/StudentForm';
import GroupsPage from './pages/GroupsPage';
import GroupDetail from './pages/GroupDetail';
import GroupForm from './pages/GroupForm';

function App() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        checkAuth();
    }, []);

    const checkAuth = async () => {
        try {
            const response = await http.get('/check-auth');
            if (response.data.isAuthenticated) {
                setIsAuthenticated(true);
                setUser(response.data.user);
            }
        } catch (error) {
            console.log('Пользователь не авторизован');
            setIsAuthenticated(false);
        } finally {
            setLoading(false);
        }
    };

    const handleLogin = (userData) => {
        setIsAuthenticated(true);
        setUser(userData);
    };

    const handleLogout = async () => {
        try {
            await http.post('/logout');
            setIsAuthenticated(false);
            setUser(null);
        } catch (error) {
            console.log('Ошибка выхода:', error);
            setIsAuthenticated(false);
            setUser(null);
        }
    };

    if (loading) {
        return (
            <div style={{ 
                display: 'flex', 
                justifyContent: 'center', 
                alignItems: 'center', 
                height: '100vh',
                fontSize: '1.2rem' 
            }}>
                Загрузка приложения...
            </div>
        );
    }

    return (
        <BrowserRouter>
            <Header 
                isAuthenticated={isAuthenticated} 
                user={user} 
                onLogout={handleLogout} 
            />
            
            <div style={{ padding: '20px' }}>
                <Routes>
                    {/* --- Публичные маршруты --- */}
                    <Route path="/login" element={
                        isAuthenticated ? <Navigate to="/disciplines" /> : <Login onLogin={handleLogin} />
                    } />
                    <Route path="/register" element={<Register />} />
                    
                    {/* --- Дисциплины --- */}
                    <Route path="/disciplines" element={
                        <ProtectedRoute isAuthenticated={isAuthenticated}>
                            <ListDisciplines />
                        </ProtectedRoute>
                    } />
                    <Route path="/disciplines/add" element={
                        <ProtectedRoute isAuthenticated={isAuthenticated}>
                            <AddDiscipline />
                        </ProtectedRoute>
                    } />
                    <Route path="/disciplines/:id" element={
                        <ProtectedRoute isAuthenticated={isAuthenticated}>
                            <DisciplineData />
                        </ProtectedRoute>
                    } />
                    
                    {/* --- Студенты --- */}
                    <Route path="/students" element={
                        <ProtectedRoute isAuthenticated={isAuthenticated}>
                            <StudentsPage />
                        </ProtectedRoute>
                    } />
                    <Route path="/students/add" element={
                        <ProtectedRoute isAuthenticated={isAuthenticated}>
                            <StudentForm />
                        </ProtectedRoute>
                    } />
                    <Route path="/students/edit/:id" element={
                        <ProtectedRoute isAuthenticated={isAuthenticated}>
                            <StudentForm />
                        </ProtectedRoute>
                    } />
                    <Route path="/students/:id" element={
                        <ProtectedRoute isAuthenticated={isAuthenticated}>
                            <StudentDetail />
                        </ProtectedRoute>
                    } />
                    
                    {/* --- Группы (ВАЖЕН ПОРЯДОК) --- */}
                    <Route path="/groups" element={
                        <ProtectedRoute isAuthenticated={isAuthenticated}>
                            <GroupsPage />
                        </ProtectedRoute>
                    } />
                    
                    {/* 1. Маршруты на добавление ставим ПЕРЕД динамическим :id */}
                    <Route path="/groups/add" element={
                        <ProtectedRoute isAuthenticated={isAuthenticated}>
                            <GroupForm />
                        </ProtectedRoute>
                    } />
                    <Route path="/groups/new" element={
                        <ProtectedRoute isAuthenticated={isAuthenticated}>
                            <GroupForm />
                        </ProtectedRoute>
                    } />

                    {/* 2. Маршрут на редактирование */}
                    <Route path="/groups/edit/:id" element={
                        <ProtectedRoute isAuthenticated={isAuthenticated}>
                            <GroupForm />
                        </ProtectedRoute>
                    } />

                    {/* 3. Маршрут на детали (всегда в самом конце списка групп) */}
                    <Route path="/groups/:id" element={
                        <ProtectedRoute isAuthenticated={isAuthenticated}>
                            <GroupDetail />
                        </ProtectedRoute>
                    } />
                    
                    {/* --- Системные маршруты --- */}
                    <Route path="/" element={
                        isAuthenticated ? <Navigate to="/disciplines" /> : <Navigate to="/login" />
                    } />
                    <Route path="*" element={<Navigate to="/" />} />
                </Routes>
            </div>
        </BrowserRouter>
    );
}

export default App;