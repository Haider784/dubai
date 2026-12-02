import { createApp } from 'vue';
import router from './router';
import store from './store';
import i18n from './i18n';
import Toast from 'vue-toastification';
import 'vue-toastification/dist/index.css';
import VueSimpleAlert from 'vue3-simple-alert';
import VueNextSelect from 'vue-next-select';
import 'vue-next-select/dist/index.css';
import VueApexCharts from 'vue3-apexcharts';
import LoadingComponent from './components/admin/components/LoadingComponent.vue';
import DefaultComponent from './components/DefaultComponent'; // Add this import
import axios from 'axios';
import ENV from './config/env';

const options = {
  timeout: 2000,
  closeOnClick: true,
  pauseOnFocusLoss: true,
  pauseOnHover: true,
  draggable: true,
  draggablePercent: 0.6,
  showCloseButtonOnHover: false,
  hideProgressBar: false,
  closeButton: 'button',
  icon: true,
  rtl: false,
};

/* Axios configuration */
const API_URL = ENV.API_URL;
const API_KEY = ENV.API_KEY;

axios.defaults.baseURL = API_URL + '/api';
axios.interceptors.request.use(
  config => {
    console.log('Loaded API_KEY:', API_KEY);
    config.headers['x-api-key'] = API_KEY;

    if (localStorage.getItem('vuex')) {
      const vuex = JSON.parse(localStorage.getItem('vuex'));
      console.log('Auth Token:', vuex?.auth?.authToken);
      console.log('Language:', vuex?.globalState?.lists?.language_code);

      const token = vuex?.auth?.authToken;
      const language = vuex?.globalState?.lists?.language_code;

      config.headers['Authorization'] = token ? `Bearer ${token}` : '';
      config.headers['x-localization'] = language;
    }

    return config;
  },
  error => Promise.reject(error),
);

const app = createApp(DefaultComponent); // Use DefaultComponent as the root
app.component('loading-component', LoadingComponent);
app.component('vue-select', VueNextSelect);
app.use(router);
app.use(store);
app.use(VueSimpleAlert);
app.use(VueApexCharts);
app.use(Toast, options);
app.use(i18n);
app.mount('#app');