import axios from 'axios';
import {StatusCodes} from 'http-status-codes';

const ApiSettings = {
  Url: 'https://14.design.htmlacademy.pro/six-cities',
  Timeout: 5000,
} as const;

export const createAPI = () => axios.create({
  baseURL: ApiSettings.Url,
  timeout: ApiSettings.Timeout,
});

export const TOKEN_KEY = 'six-cities-token';

export const ApiRoute = {
  Offers: '/offers',
  Favorite: '/favorite',
  Comments: '/comments',
  Login: '/login',
  Logout: '/logout',
} as const;

const api = createAPI();

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) {
    config.headers.set('X-Token', token);
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    if (axios.isAxiosError(error) && error.response?.status === StatusCodes.UNAUTHORIZED) {
      localStorage.removeItem(TOKEN_KEY);
    }
    return Promise.reject(error);
  }
);

export default api;
