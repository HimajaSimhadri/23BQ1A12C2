import React, { useState, useEffect } from 'react';
import { 
  Container, Typography, TextField, CircularProgress, 
  Alert, Box, Chip 
} from '@mui/material';
import NotificationCard from '../components/NotificationCard';
import { useNotifications } from '../hooks/useNotifications';
import { getTopNPriority } from '../utils/priorityUtils';
import Log from '../logging_middleware/logger';

function PriorityInboxPage() {
  const [topN, setTopN] = useState(10);
  const [priorityList, setPriorityList] = useState([]);
  const { notifications, loading, error, readIds, markAsRead } = useNotifications('');

  useEffect(() => {
    async function computePriority() {
      if (notifications.length > 0) {
        await Log("frontend", "info", "page", `Computing priority inbox for top ${topN} notifications`);
        const top = await getTopNPriority(notifications, topN, readIds);
        setPriorityList(top);
      }
    }
    computePriority();
  }, [notifications, topN, readIds]);

  const handleNChange = async (e) => {
    const val = parseInt(e.target.value) || 10;
    await Log("frontend", "debug", "page", `User changed top-N to: ${val}`);
    setTopN(val);
  };

  if (loading) return (
    <Box display="flex" justifyContent="center" mt={4}>
      <CircularProgress />
    </Box>
  );
  
  if (error) return <Alert severity="error">{error}</Alert>;

  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Typography variant="h4" fontWeight="bold" mb={1}>
         Priority Inbox
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={3}>
        Shows your most important unread notifications first. Priority = Type Weight + Recency.
      </Typography>

      <Box display="flex" alignItems="center" gap={2} mb={3}>
        <Typography>Show top</Typography>
        <TextField
          type="number"
          value={topN}
          onChange={handleNChange}
          size="small"
          sx={{ width: 80 }}
          inputProps={{ min: 1, max: 50 }}
        />
        <Typography>notifications</Typography>
        <Chip label={`${priorityList.length} shown`} color="primary" size="small" />
      </Box>

      {priorityList.length === 0 ? (
        <Alert severity="success"> All caught up! No unread notifications.</Alert>
      ) : (
        priorityList.map((n, index) => (
          <Box key={n.ID} display="flex" alignItems="flex-start" gap={1}>
            <Typography 
              variant="h6" 
              color="text.secondary" 
              sx={{ mt: 2, minWidth: 30 }}
            >
              #{index + 1}
            </Typography>
            <Box flex={1}>
              <NotificationCard
                notification={n}
                isRead={readIds.has(n.ID)}
                onRead={markAsRead}
              />
            </Box>
          </Box>
        ))
      )}
    </Container>
  );
}

export default PriorityInboxPage;