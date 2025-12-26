import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Header({ isAuthenticated, user, onLogout }) {
    const navigate = useNavigate();

    const handleLogout = () => {
        onLogout();
        navigate('/login');
    };

    return (
        <nav style={{
            padding: '15px 30px',
            backgroundColor: '#343a40',
            color: 'white',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '25px' }}>
                <Link 
                    to="/disciplines"
                    style={{
                        textDecoration: 'none',
                        color: 'white',
                        fontWeight: 'bold',
                        fontSize: '18px'
                    }}
                >
                    📚 Электронная зачётная книжка
                </Link>
                
                {isAuthenticated && (
                    <div style={{ display: 'flex', gap: '15px' }}>
                        <Link 
                            to="/disciplines"
                            style={{
                                textDecoration: 'none',
                                color: '#adb5bd',
                                fontWeight: '500'
                            }}
                        >
                            Дисциплины
                        </Link>
                        <Link 
                            to="/students"
                            style={{
                                textDecoration: 'none',
                                color: '#adb5bd',
                                fontWeight: '500'
                            }}
                        >
                            Студенты
                        </Link>
                        <Link 
                            to="/groups"
                            style={{
                                textDecoration: 'none',
                                color: '#adb5bd',
                                fontWeight: '500'
                            }}
                        >
                            Группы
                        </Link>
                    </div>
                )}
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                {isAuthenticated ? (
                    <>
                        <span style={{ color: '#20c997', fontWeight: '500' }}>
                            👤 {user?.username}
                        </span>
                        <button 
                            onClick={handleLogout}
                            style={{
                                padding: '8px 16px',
                                backgroundColor: 'transparent',
                                color: '#ff6b6b',
                                border: '1px solid #ff6b6b',
                                borderRadius: '4px',
                                cursor: 'pointer',
                                fontWeight: '500'
                            }}
                        >
                            Выйти
                        </button>
                    </>
                ) : (
                    <>
                        <Link 
                            to="/login"
                            style={{
                                textDecoration: 'none',
                                color: '#4dabf7',
                                fontWeight: '500'
                            }}
                        >
                            Вход
                        </Link>
                        <Link 
                            to="/register"
                            style={{
                                textDecoration: 'none',
                                color: '#20c997',
                                fontWeight: '500'
                            }}
                        >
                            Регистрация
                        </Link>
                    </>
                )}
            </div>
        </nav>
    );
}

export default Header;