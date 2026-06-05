import { useState, useEffect } from 'react';
import { fetchNotifications } from '../api/notificationApi';
import Log from '../logging_middleware/logger';

export function useNotifications(filterType = '') {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [readIds, setReadIds] = useState(new Set());

  useEffect(() => {
    async function load() {
      await Log("frontend", "debug", "hook", `useNotifications triggered with filter: ${filterType}`);
      setLoading(true);
      try {
        const data = await fetchNotifications(null, null, filterType);
        setNotifications(data || []);
        await Log("frontend", "info", "hook", `Notifications loaded successfully`);
      } catch (err) {
        setError(err.message);
        await Log("frontend", "error", "hook", `Error loading notifications: ${err.message}`);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [filterType]);

  const markAsRead = async (id) => {
    await Log("frontend", "info", "hook", `Marking notification ${id} as read`);
    setReadIds(prev => new Set([...prev, id]));
  };

  return { notifications, loading, error, readIds, markAsRead };
}