

const AUTH_TOKEN = "Bearer"; 

async function Log(stack, level, packageName, message) {
  try {
    const response = await fetch("http://4.224.186.213/evaluation-service/logs", {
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

