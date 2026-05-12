import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import AppLayout      from './components/AppLayout.jsx';
import Home           from './pages/Home.jsx';
import EquityPage     from './pages/EquityPage.jsx';
import DashboardPage  from './pages/DashboardPage.jsx';
import SessionsPage   from './pages/SessionsPage.jsx';
import GoalsPage      from './pages/GoalsPage.jsx';
import StatsPage      from './pages/StatsPage.jsx';
import ProfilePage    from './pages/ProfilePage.jsx';
import SettingsPage   from './pages/SettingsPage.jsx';
import LoginPage      from './pages/LoginPage.jsx';
import RegisterPage   from './pages/RegisterPage.jsx';
import NotFoundPage   from './pages/NotFoundPage.jsx';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Páginas com sidebar + navbar */}
        <Route element={<AppLayout />}>
          <Route path="/"          element={<Home />} />
          <Route path="/equity"    element={<EquityPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/sessions"  element={<SessionsPage />} />
          <Route path="/goals"     element={<GoalsPage />} />
          <Route path="/stats"     element={<StatsPage />} />
          <Route path="/profile"   element={<ProfilePage />} />
          <Route path="/settings"  element={<SettingsPage />} />
        </Route>

        {/* Auth — tela cheia, sem sidebar */}
        <Route path="/login"    element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="*"         element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
