# Campus Notification System

A modern and responsive web application designed to streamline campus communication by delivering real-time notifications related to placements, examination results, and campus events. The system prioritizes important notifications and provides an intuitive user experience across desktop and mobile devices.

---

## Overview

The Campus Notification System enables students to stay informed about critical updates through a centralized notification platform. The application categorizes notifications, tracks read/unread status, and intelligently ranks notifications based on importance and recency.

---

## Tech Stack

### Frontend

* React.js
* Material UI (MUI)
* React Router DOM

### Utilities

* Custom Logging Middleware
* Priority Ranking Engine

---

## Key Features

### Real-Time Notifications

* View all campus notifications in a single dashboard.
* Supports Placement, Result, and Event notifications.

### Smart Filtering

* Filter notifications by category:

  * All Notifications
  * Placements
  * Results
  * Events

### Priority Inbox

* Displays the most important unread notifications.
* Adjustable inbox size (Top N notifications).
* Notifications are automatically ranked using a custom priority algorithm.

### Read / Unread Tracking

* Mark notifications as read upon interaction.
* Unread notifications are highlighted with a "NEW" indicator.

### Responsive Design

* Optimized for desktop, tablet, and mobile devices.

### Logging Middleware Integration

* Tracks user actions, API requests, application events, and errors.
* Ensures complete observability across the application.

---

## Project Structure

```text
23BQ1A12C2
│
├── notification_app_fe
│   ├── public
│   ├── src
│   │   ├── api
│   │   │   └── notificationApi.js
│   │   ├── components
│   │   │   └── NotificationCard.js
│   │   ├── hooks
│   │   │   └── useNotifications.js
│   │   ├── logger_middleware
│   │   │   └── logger.js
│   │   ├── pages
│   │   │   ├── AllNotificationsPage.js
│   │   │   └── PriorityInboxPage.js
│   │   ├── utils
│   │   │   └── priorityUtils.js
│   │   ├── App.js
│   │   └── index.js
│
├── snippets
├── notification_system_design.md
├── .gitignore
└── README.md
```

---

## Priority Ranking Algorithm

Notifications are ranked based on a combination of notification type and recency.

### Notification Weights

| Notification Type | Weight |
| ----------------- | ------ |
| Placement         | 3      |
| Result            | 2      |
| Event             | 1      |

### Priority Score Formula

```text
Priority Score = (Type Weight × 10¹³) + Timestamp(ms)
```

Higher priority scores are displayed first in the Priority Inbox.

---

## Application Pages

### All Notifications

Features:

* Displays all available notifications.
* Category-based filtering.
* Read/Unread status tracking.
* Visual indicators for new notifications.

### Priority Inbox

Features:

* Displays top N unread notifications.
* User-configurable notification count.
* Placement notifications receive the highest priority.

---

## Logging Middleware

The application uses a reusable logging utility to record important events across the system.

### Function Signature

```javascript
Log(stack, level, packageName, message);
```

### Parameters

| Parameter   | Description                               |
| ----------- | ----------------------------------------- |
| stack       | frontend                                  |
| level       | debug, info, warn, error, fatal           |
| packageName | api, component, hook, page, utils, config |
| message     | Log message                               |

### Logged Events

* API Requests and Responses
* User Interactions
* Component Lifecycle Events
* Application Errors
* Priority Calculations

---

## Installation and Setup

### Clone Repository

```bash
git clone <repository-url>
```

### Navigate to Project Directory

```bash
cd 23BQ1A12C2/notification_app_fe
```

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm start
```

The application will be available at:

```text
http://localhost:3000
```

---

## Future Enhancements

* Push Notification Support
* Authentication and Authorization
* Admin Dashboard
* Notification Analytics
* WebSocket-Based Real-Time Updates
* Email and SMS Integration

---

## Developer

**Simhadri Himaja**
B.Tech – Information Technology
VVIT, Andhra Pradesh
Graduating Batch: 2027

---

## License

This project was developed as part of a campus technical evaluation and educational learning initiative.
