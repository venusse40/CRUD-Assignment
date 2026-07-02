import axios from "axios";
const hosts = [
  "https://sms-express-app-1-production-a843.up.railway.app",
  "https://sms-express-app-1-production.up.railway.app"
];
for (const host of hosts) {
  try {
    const res = await axios.post(`${host}/api/auth/login`, {
      email: "venusseooganze40@gmail.com",
      password: "password123"
    }, { validateStatus: false });
    console.log(host, res.status, JSON.stringify(res.data));
  } catch (err) {
    console.error(host, "ERR", err.message);
    if (err.response) {
      console.error("status", err.response.status, "data", JSON.stringify(err.response.data));
    }
  }
}
