import React, { useState, useEffect } from 'react';
import { GuruNgaji, Artikel, PengurusKecamatan } from './types';
import { INITIAL_TEACHERS, INITIAL_ARTICLES } from './data/initialData';
import LandingPage from './components/LandingPage';
import LoginForm from './components/LoginForm';
import OfficerDashboard from './components/OfficerDashboard';
import NewsSection from './components/NewsSection';
import { LayoutGrid, HelpCircle, Laptop, Phone, Database } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [teachers, setTeachers] = useState<GuruNgaji[]>([]);
  const [articles, setArticles] = useState<Artikel[]>([]);
  const [currentOfficer, setCurrentOfficer] = useState<PengurusKecamatan | null>(null);
  const [view, setView] = useState<'landing' | 'login' | 'dashboard'>('landing');

  // Load initial data from LocalStorage or seed default values
  useEffect(() => {
    const savedTeachers = localStorage.getItem('pgni_teachers');
    const savedArticles = localStorage.getItem('pgni_articles');
    const savedOfficer = localStorage.getItem('pgni_current_officer');

    if (savedTeachers) {
      setTeachers(JSON.parse(savedTeachers));
    } else {
      setTeachers(INITIAL_TEACHERS);
      localStorage.setItem('pgni_teachers', JSON.stringify(INITIAL_TEACHERS));
    }

    if (savedArticles) {
      setArticles(JSON.parse(savedArticles));
    } else {
      setArticles(INITIAL_ARTICLES);
      localStorage.setItem('pgni_articles', JSON.stringify(INITIAL_ARTICLES));
    }

    if (savedOfficer) {
      const officer = JSON.parse(savedOfficer);
      setCurrentOfficer(officer);
      setView('dashboard');
    }
  }, []);

  // Update localStorage when state changes
  const saveTeachersToLocal = (updatedTeachers: GuruNgaji[]) => {
    setTeachers(updatedTeachers);
    localStorage.setItem('pgni_teachers', JSON.stringify(updatedTeachers));
  };

  const saveArticlesToLocal = (updatedArticles: Artikel[]) => {
    setArticles(updatedArticles);
    localStorage.setItem('pgni_articles', JSON.stringify(updatedArticles));
  };

  // 1. Add Guru Ngaji (Self-Registration)
  const handleAddMandiriTeacher = (newTeacherData: Omit<GuruNgaji, 'id' | 'createdAt' | 'status' | 'registrantKecamatan'>) => {
    const newTeacher: GuruNgaji = {
      ...newTeacherData,
      id: `gng-${Date.now()}`,
      status: 'Pending',
      registrantKecamatan: 'natar', // default to natar for demo/validation
      createdAt: new Date().toISOString()
    };
    const updated = [newTeacher, ...teachers];
    saveTeachersToLocal(updated);
  };

  // 2. Add Guru Ngaji (By Officer inside Dashboard)
  const handleAddOfficerTeacher = (newTeacherData: Omit<GuruNgaji, 'id' | 'createdAt' | 'status' | 'registrantKecamatan'>) => {
    if (!currentOfficer) return;
    const newTeacher: GuruNgaji = {
      ...newTeacherData,
      id: `gng-${Date.now()}`,
      status: 'Verified', // Auto-approved when added directly by authorized officer
      registrantKecamatan: currentOfficer.username,
      createdAt: new Date().toISOString()
    };
    const updated = [newTeacher, ...teachers];
    saveTeachersToLocal(updated);
  };

  // 3. Add News Article (For provincial admin inside Dashboard)
  const handleAddArticle = (newArticleData: Omit<Artikel, 'id' | 'createdAt' | 'author'>) => {
    if (!currentOfficer) return;
    const newArticle: Artikel = {
      ...newArticleData,
      id: `art-${Date.now()}`,
      author: currentOfficer.namaLengkap,
      createdAt: new Date().toISOString()
    };
    const updated = [newArticle, ...articles];
    saveArticlesToLocal(updated);
  };

  // 4. Update Teacher Status (Approve/Reject by Provincial Admin)
  const handleUpdateTeacherStatus = (id: string, status: 'Verified' | 'Rejected') => {
    const updated = teachers.map(t => {
      if (t.id === id) {
        return { ...t, status };
      }
      return t;
    });
    saveTeachersToLocal(updated);
  };

  // 5. Auth Handlers
  const handleLoginSuccess = (officer: PengurusKecamatan) => {
    setCurrentOfficer(officer);
    localStorage.setItem('pgni_current_officer', JSON.stringify(officer));
    setView('dashboard');
  };

  const handleLogout = () => {
    setCurrentOfficer(null);
    localStorage.removeItem('pgni_current_officer');
    setView('landing');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between font-sans selection:bg-emerald-100 selection:text-emerald-900" id="app-viewport">
      
      {/* Top indicator ribbon to signify high responsiveness */}
      <div className="bg-slate-100 border-b border-gray-200/60 py-1.5 px-4 text-[10px] text-gray-500 font-medium flex justify-between items-center select-none" id="demo-indicator">
        <span className="flex items-center gap-1">
          <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" />
          PGNI Lampung Portal Aktif • LocalStorage Synced
        </span>
        <div className="flex items-center gap-3">
          <span className="hidden sm:inline-flex items-center gap-1 text-gray-400">
            <Laptop className="w-3 h-3" /> PC View
          </span>
          <span className="hidden sm:inline-flex items-center gap-1 text-gray-400">
            <Phone className="w-3 h-3" /> Android View
          </span>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 max-w-5xl w-full mx-auto p-4 md:p-6" id="app-main">
        <AnimatePresence mode="wait">
          {view === 'landing' && (
            <motion.div
              key="landing"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <LandingPage
                articles={articles}
                teachers={teachers}
                onAddMandiriTeacher={handleAddMandiriTeacher}
                onLoginClick={() => setView('login')}
              />
            </motion.div>
          )}

          {view === 'login' && (
            <motion.div
              key="login"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="py-8"
            >
              <LoginForm
                onLoginSuccess={handleLoginSuccess}
                onBackClick={() => setView('landing')}
              />
            </motion.div>
          )}

          {view === 'dashboard' && currentOfficer && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <OfficerDashboard
                currentOfficer={currentOfficer}
                guruList={teachers}
                artikelList={articles}
                onAddTeacher={handleAddOfficerTeacher}
                onUpdateStatus={handleUpdateTeacherStatus}
                onLogout={handleLogout}
              />

              {/* News Creator for admin within the workspace */}
              {currentOfficer.role === 'provinsi' && (
                <div className="mt-8 bg-white p-6 rounded-xl border border-gray-150 shadow-xs">
                  <NewsSection
                    articles={articles}
                    onAddArticle={handleAddArticle}
                    isAdmin={true}
                  />
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

    </div>
  );
}
