const axios = require('axios');
(async () => {
  try {
    const res = await axios.post('https://sms-express-app-1-production-a843.up.railway.app/api/auth/login', {
      email: 'venusseooganze40@gmail.com',
      password: 'password123'
    }, { validateStatus: false });
    console.log('status', res.status);
    console.log('data', JSON.stringify(res.data));
  } catch (err) {
    console.error('error', err.message);
    if (err.response) {
      console.error('status', err.response.status);
      console.error('data', JSON.stringify(err.response.data));
    }
  }
})();
