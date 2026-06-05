

const AUTH_TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiIyM2JxMWExMmMyQHZ2aXQubmV0IiwiZXhwIjoxNzgwNjM4ODQ4LCJpYXQiOjE3ODA2Mzc5NDgsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiIyOWM3OTkxNy03NzY3LTQ1MTUtYWQzNi1hNjAyNWVkNTVkNTQiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJzaW1oYWRyaSBoaW1hamEiLCJzdWIiOiI0ZDY2MjAwZS03NDM3LTQzNzgtOWQ3ZS1mM2U0Y2JmODUzNDkifSwiZW1haWwiOiIyM2JxMWExMmMyQHZ2aXQubmV0IiwibmFtZSI6InNpbWhhZHJpIGhpbWFqYSIsInJvbGxObyI6IjIzYnExYTEyYzIiLCJhY2Nlc3NDb2RlIjoiUVFkRVl5IiwiY2xpZW50SUQiOiI0ZDY2MjAwZS03NDM3LTQzNzgtOWQ3ZS1mM2U0Y2JmODUzNDkiLCJjbGllbnRTZWNyZXQiOiJwcmJNRWJ5SlVScFh5VlR2In0.keQvlFcUQgQwRe-5ckrnygVauHMGM5K4fWiuvdSKJvs";

async function Log(stack, level, packageName, message) {
  try {
      const response = await fetch("/evaluation-service/logs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${AUTH_TOKEN}`
      },
      body: JSON.stringify({
        stack: stack,
        level: level,
        package: packageName,

        message: message
      })
    });
    const data = await response.json();
    console.log("Log sent:", data);
  } catch (err) {
    console.error("Logging failed:", err);
  }
}

export default Log;
