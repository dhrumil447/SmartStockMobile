import axios from 'axios';

// 📝 For Android emulator, localhost ke jagah 10.0.2.2 use hota hai
const api = axios.create({
  // baseURL: 'http://10.0.2.2:5000/api',
  baseURL: 'http://192.168.1.33:5000/api'
  // Agar real device WiFi se connect hai to baseURL: 'http://YOUR_PC_IP:5000/api'
});

export default api;
