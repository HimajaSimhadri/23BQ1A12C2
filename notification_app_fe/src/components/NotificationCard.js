import React from 'react';
import { Card, CardContent, Typography, Chip, Box } from '@mui/material';
import Log from '../logging_middleware/logger';

const TYPE_COLORS = {
  Placement: "success",
  Result: "primary",
  Event: "warning"
};

function NotificationCard({ notification, isRead, onRead }) {
  
  const handleClick = async () => {
    if (!isRead) {
      await Log("frontend", "info", "component", `User clicked notification ${notification.ID} of type ${notification.Type}`);
      onRead(notification.ID);
    }
  };

  return (
    <Card 
      onClick={handleClick}
      sx={{ 
        mb: 2, 
        opacity: isRead ? 0.6 : 1,
        cursor: isRead ? 'default' : 'pointer',
        border: isRead ? '1px solid #ddd' : '2px solid #1976d2',
        transition: 'all 0.2s ease'
      }}
    >
      <CardContent>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Typography variant="h6" fontWeight={isRead ? 'normal' : 'bold'}>
            {notification.Message}
          </Typography>
          <Chip 
            label={notification.Type} 
            color={TYPE_COLORS[notification.Type] || "default"}
            size="small"
          />
        </Box>
        <Typography variant="body2" color="text.secondary" mt={1}>
          {new Date(notification.Timestamp).toLocaleString()}
        </Typography>
        {!isRead && (
          <Chip label="NEW" color="error" size="small" sx={{ mt: 1 }} />
        )}
      </CardContent>
    </Card>
  );
}

export default NotificationCard;