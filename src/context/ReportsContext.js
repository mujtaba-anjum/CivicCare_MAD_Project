import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useSession } from './SessionContext';

const ReportsContext = createContext(null);

function mapRow(row) {
  return {
    id: row.id,
    userId: row.user_id,
    userName: row.user_name,
    society: row.society,
    category: row.category,
    description: row.description,
    location: row.location,
    status: row.status,
    department: row.department,
    adminNote: row.admin_note ?? '',
    photoUrl: row.photo_url ?? null,
    createdAt: row.created_at,
  };
}

export function ReportsProvider({ children }) {
  const { user } = useSession();
  const [reports, setReports] = useState([]);
  const [loadState, setLoadState] = useState('loading');

  const loadReports = useCallback(async () => {
    setLoadState('loading');
    const { data, error } = await supabase
      .from('reports')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) {
      setLoadState('error');
      return;
    }
    setReports((data ?? []).map(mapRow));
    setLoadState('ready');
  }, []);

  useEffect(() => {
    if (user) {
      loadReports();
    } else {
      setReports([]);
      setLoadState('loading');
    }
  }, [user, loadReports]);

  const addReport = useCallback(
    async (fields) => {
      const { error } = await supabase.from('reports').insert({
        user_id: fields.userId,
        user_name: fields.userName,
        society: fields.society,
        category: fields.category,
        description: fields.description,
        location: fields.location,
        photo_url: fields.photoUrl ?? null,
      });
      if (error) return { ok: false, error: error.message };
      await loadReports();
      return { ok: true };
    },
    [loadReports]
  );

  const updateReport = useCallback(
    async (id, changes) => {
      const patch = {};
      if ('status' in changes) patch.status = changes.status;
      if ('department' in changes) patch.department = changes.department;
      if ('adminNote' in changes) patch.admin_note = changes.adminNote;

      const { error } = await supabase.from('reports').update(patch).eq('id', id);
      if (error) return { ok: false, error: error.message };
      await loadReports();
      return { ok: true };
    },
    [loadReports]
  );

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
