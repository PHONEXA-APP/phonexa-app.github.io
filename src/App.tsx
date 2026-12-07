import { useState } from 'react';
import { Navigate, Outlet, Route, Routes } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import SplashScreen from './screens/SplashScreen';
import WelcomeScreen from './screens/WelcomeScreen';
import LoginScreen from './screens/LoginScreen';
import RegisterScreen from './screens/RegisterScreen';
import HomeScreen from './screens/HomeScreen';
import CardScreen from './screens/CardScreen';
import QuizScreen from './screens/QuizScreen';
import StreakScreen from './screens/StreakScreen';
import LogoutScreen from './screens/LogoutScreen';
import TabBar from './components/TabBar';

function PrivateLayout() {
  const { userLogged } = useAuth();
  if (!userLogged) return <Navigate to="/welcome" replace />;
  return <Outlet />;
}

function TabsLayout() {
  return (
    <>
      <Outlet />
      <TabBar />
    </>
  );
}

function PublicLayout() {
  const { userLogged } = useAuth();
  if (userLogged) return <Navigate to="/" replace />;
  return <Outlet />;
}

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  if (showSplash) return <SplashScreen onAnimationEnd={() => setShowSplash(false)} />;

  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/welcome" element={<WelcomeScreen />} />
        <Route path="/login" element={<LoginScreen />} />
        <Route path="/register" element={<RegisterScreen />} />
      </Route>
      <Route element={<PrivateLayout />}>
        <Route element={<TabsLayout />}>
          <Route path="/" element={<HomeScreen />} />
          <Route path="/racha" element={<StreakScreen />} />
          <Route path="/logout" element={<LogoutScreen />} />
        </Route>
        <Route path="/card" element={<CardScreen />} />
        <Route path="/quiz" element={<QuizScreen />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
