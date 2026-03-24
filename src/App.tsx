/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { SkillDiscovery } from './pages/SkillDiscovery';
import { CareerCoach } from './pages/CareerCoach';
import { Jobs } from './pages/Jobs';
import { Bootcamp } from './pages/Bootcamp';
import { AuthProvider } from './context/AuthContext';

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/discover" element={<SkillDiscovery />} />
            <Route path="/bootcamp" element={<Bootcamp />} />
            <Route path="/jobs" element={<Jobs />} />
            <Route path="/coach" element={<CareerCoach />} />
          </Routes>
        </Layout>
      </Router>
    </AuthProvider>
  );
}
