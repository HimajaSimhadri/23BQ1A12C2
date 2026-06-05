# Notification System Design

## Stage 1: Priority Inbox

### Problem

Users lose track of important notifications due to high volume.
The system must always display the top 'n' most important unread notifications first.

### Priority Algorithm

Priority is determined by a combination of:

- **Type Weight** (Placement > Result > Event)
- **Recency** (newer notifications rank higher)

### Type Weights

| Type      | Weight      |
| --------- | ----------- |
| Placement | 3 (highest) |
| Result    | 2           |
| Event     | 1 (lowest)  |

### Priority Formula

Priority Score = (Type Weight × 10^13) + Timestamp (in milliseconds)

### Approach

1. Fetch all notifications from the API
2. Filter out already-read notifications
3. Score each unread notification using the formula above
4. Sort in descending order (highest score first)
5. Return top N notifications

### Why This Works

- Placement notifications (job hiring) are most critical for students
- Results (exams/grades) are second priority
- Events (fests, talks) are lowest priority
- Within the same type, newer notifications rank higher
- As new notifications arrive, re-sorting happens automatically

### Maintaining Top N Efficiently

- Re-run sort on every new fetch
- Read/unread state is tracked in React state using notification ID
- Once marked as read, notification drops out of priority list
- Can be extended with a max-heap/priority queue for very large datasets

---

## Stage 2: Frontend Application

### Tech Stack

- React.js (Create React App)
- Material UI for styling
- React Router for navigation

### Architecture

src/
├── logging_middleware/ → Log() function for all API logging
├── api/ → fetchNotifications() API calls
├── components/ → NotificationCard UI component
├── hooks/ → useNotifications() data + state
├── pages/ → AllNotificationsPage, PriorityInboxPage
└── utils/ → priorityUtils (scoring + sorting)

### Pages

1. **All Notifications Page** (`/`)
   - Displays all notifications from API
   - Filter by type: All, Placement, Result, Event
   - Shows read/unread status
   - Click to mark as read

2. **Priority Inbox Page** (`/priority`)
   - Shows top N unread notifications
   - N is user-configurable (default: 10)
   - Sorted by priority score (type weight + recency)
   - Placement notifications always appear first

### Logging Strategy

- Every function call logs to the test server
- Uses stack: "frontend", appropriate level and package
- Logs: page loads, filter changes, API calls, errors, user actions

### Read/Unread Tracking

- Tracked in React state using a Set of notification IDs
- Click on a card marks it as read
- Read cards show reduced opacity
- Unread cards show "NEW" badge and blue border

### Error Handling

- API failures show error alert to user
- All errors logged with level "error" or "fatal"
- Token auto-refreshes when expired
