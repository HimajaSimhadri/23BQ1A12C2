import React, { useState } from 'react';
import { 
  Container, Typography, ToggleButton, 
  ToggleButtonGroup, CircularProgress, Alert, Box 
} from '@mui/material';
import NotificationCard from '../components/NotificationCard';
import { useNotifications } from '../hooks/useNotifications';
import Log from '../logging_middleware/logger';

function AllNotificationsPage() {
  const [filterType, setFilterType] = useState('');
  const { notifications, loading, error, readIds, markAsRead } = useNotifications(filterType);

  const handleFilterChange = async (event, newFilter) => {
    await Log("frontend", "info", "page", `Filter changed to: ${newFilter || 'All'}`);
    setFilterType(newFilter || '');
  };

  if (loading) return (
    <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
      <CircularProgress />
    </Box>
  );
  
  if (error) return <Alert severity="error">{error}</Alert>;

  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Typography variant="h4" fontWeight="bold" mb={3}>
        📬 All Notifications
      </Typography>

      <ToggleButtonGroup
        value={filterType}
        exclusive
        onChange={handleFilterChange}
        sx={{ mb: 3 }}
      >
        <ToggleButton value="">All</ToggleButton>
        <ToggleButton value="Placement">Placement</ToggleButton>
        <ToggleButton value="Result">Result</ToggleButton>
        <ToggleButton value="Event">Event</ToggleButton>
      </ToggleButtonGroup>

      <Typography variant="body2" color="text.secondary" mb={2}>
        {notifications.length} notifications | {notifications.filter(n => !readIds.has(n.ID)).length} unread
      </Typography>

      {notifications.length === 0 ? (
        <Alert severity="info">No notifications found.</Alert>
      ) : (
        notifications.map(n => (
          <NotificationCard
            key={n.ID}
            notification={n}
            isRead={readIds.has(n.ID)}
            onRead={markAsRead}
          />
        ))
      )}
    </Container>
  );
}

export default AllNotificationsPage;