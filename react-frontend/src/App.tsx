import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom';
import { useCheckAuth, useLogout } from '@/hooks/useAuth';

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
  const { data: authData, isLoading } = useCheckAuth();
  const logoutMutation = useLogout();

  const isAuthenticated = authData?.isAuthenticated ?? false;
  const user = authData?.user ?? null;

  const handleLogin = () => {
    // Auth data will be automatically updated via React Query
  };

  const handleLogout = async () => {
    try {
      await logoutMutation.mutateAsync();
    } catch (error) {
      console.log('Ошибка выхода:', error);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen text-xl">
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

      <div>
        <Routes>
          {/* --- Публичные маршруты --- */}
          <Route
            path="/login"
            element={
              isAuthenticated ? (
                <Navigate to="/disciplines" />
              ) : (
                <Login onLogin={handleLogin} />
              )
            }
          />
          <Route path="/register" element={<Register />} />

          {/* --- Дисциплины --- */}
          <Route
            path="/disciplines"
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <ListDisciplines />
              </ProtectedRoute>
            }
          />
          <Route
            path="/disciplines/add"
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <AddDiscipline />
              </ProtectedRoute>
            }
          />
          <Route
            path="/disciplines/:id"
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <DisciplineData />
              </ProtectedRoute>
            }
          />

          {/* --- Студенты --- */}
          <Route
            path="/students"
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <StudentsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/students/add"
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <StudentForm />
              </ProtectedRoute>
            }
          />
          <Route
            path="/students/edit/:id"
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <StudentForm />
              </ProtectedRoute>
            }
          />
          <Route
            path="/students/:id"
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <StudentDetail />
              </ProtectedRoute>
            }
          />

          {/* --- Группы (ВАЖЕН ПОРЯДОК) --- */}
          <Route
            path="/groups"
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <GroupsPage />
              </ProtectedRoute>
            }
          />

          {/* 1. Маршруты на добавление ставим ПЕРЕД динамическим :id */}
          <Route
            path="/groups/add"
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <GroupForm />
              </ProtectedRoute>
            }
          />
          <Route
            path="/groups/new"
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <GroupForm />
              </ProtectedRoute>
            }
          />

          {/* 2. Маршрут на редактирование */}
          <Route
            path="/groups/edit/:id"
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <GroupForm />
              </ProtectedRoute>
            }
          />

          {/* 3. Маршрут на детали (всегда в самом конце списка групп) */}
          <Route
            path="/groups/:id"
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <GroupDetail />
              </ProtectedRoute>
            }
          />

          {/* --- Системные маршруты --- */}
          <Route
            path="/"
            element={
              isAuthenticated ? (
                <Navigate to="/disciplines" />
              ) : (
                <Navigate to="/login" />
              )
            }
          />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
