import Log from '../logging_middleware/logger';

const BASE_URL = "/evaluation-service";
const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiIyM2JxMWExMmMyQHZ2aXQubmV0IiwiZXhwIjoxNzgwNjM4ODQ4LCJpYXQiOjE3ODA2Mzc5NDgsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiIyOWM3OTkxNy03NzY3LTQ1MTUtYWQzNi1hNjAyNWVkNTVkNTQiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJzaW1oYWRyaSBoaW1hamEiLCJzdWIiOiI0ZDY2MjAwZS03NDM3LTQzNzgtOWQ3ZS1mM2U0Y2JmODUzNDkifSwiZW1haWwiOiIyM2JxMWExMmMyQHZ2aXQubmV0IiwibmFtZSI6InNpbWhhZHJpIGhpbWFqYSIsInJvbGxObyI6IjIzYnExYTEyYzIiLCJhY2Nlc3NDb2RlIjoiUVFkRVl5IiwiY2xpZW50SUQiOiI0ZDY2MjAwZS03NDM3LTQzNzgtOWQ3ZS1mM2U0Y2JmODUzNDkiLCJjbGllbnRTZWNyZXQiOiJwcmJNRWJ5SlVScFh5VlR2In0.keQvlFcUQgQwRe-5ckrnygVauHMGM5K4fWiuvdSKJvs";

export async function fetchNotifications(limit, page, notification_type) {
  await Log("frontend", "info", "api", `Fetching notifications - type:${notification_type}`);

  try {
    let url = `${BASE_URL}/notifications`;
    const params = new URLSearchParams();

    if (limit) params.append("limit", limit);
    if (page) params.append("page", page);
    if (notification_type) params.append("notification_type", notification_type);

    const queryString = params.toString();
    if (queryString) url += `?${queryString}`;

    await Log("frontend", "debug", "api", `Calling URL: ${url}`);

    const response = await fetch(url, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${TOKEN}`
      }
    });

    await Log("frontend", "debug", "api", `Response status: ${response.status}`);

    if (!response.ok) {
      await Log("frontend", "error", "api", `Failed: ${response.status}`);
      throw new Error("Failed to fetch");
    }

    const data = await response.json();
    await Log("frontend", "info", "api", `Fetched ${data.notifications?.length} notifications`);
    return data.notifications;

  } catch (err) {
    await Log("frontend", "fatal", "api", `Exception: ${err.message}`);
    throw err;
  }
}