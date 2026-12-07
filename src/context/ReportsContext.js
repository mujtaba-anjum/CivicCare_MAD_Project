import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { SAMPLE_REPORTS } from '../data/sampleData';

// Set to true to show the error screen with its Retry button.
export const SIMULATE_ERROR = false;

// Short wait so the loading spinner is visible, like a real network call.
const LOAD_DELAY_MS = 700;

const ReportsContext = createContext(null);

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

export function ReportsProvider({ children }) {
  const [reports, setReports] = useState([]);
  const [loadState, setLoadState] = useState('loading'); // 'loading' | 'ready' | 'error'

  const loadReports = useCallback(() => {
    setLoadState('loading');
    setTimeout(() => {
      if (SIMULATE_ERROR) {
        setLoadState('error');
        return;
      }
      setReports(SAMPLE_REPORTS);
      setLoadState('ready');
    }, LOAD_DELAY_MS);
  }, []);

  useEffect(() => {
    loadReports();
  }, [loadReports]);

  const addReport = useCallback((fields) => {
    const report = {
      id: `r${Date.now()}`,
      status: 'Pending',
      department: null,
      adminNote: '',
      hasPhoto: false,
      createdAt: todayISO(),
      ...fields,
    };
    setReports((prev) => [report, ...prev]);
  }, []);

  const updateReport = useCallback((id, changes) => {
    setReports((prev) => prev.map((report) => (report.id === id ? { ...report, ...changes } : report)));
  }, []);

  const value = useMemo(
    () => ({
      reports,
      loadState,
      loadReports,
      addReport,
      updateReport,
      getReport: (id) => reports.find((report) => report.id === id),
    }),
    [reports, loadState, loadReports, addReport, updateReport]
  );

  return <ReportsContext.Provider value={value}>{children}</ReportsContext.Provider>;
}

export function useReports() {
  const context = useContext(ReportsContext);
  if (!context) {
    throw new Error('useReports must be used inside ReportsProvider');
  }
  return context;
}
