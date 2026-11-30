import axios from 'axios';

const refreshClient = axios.create({
  baseURL: '/',
  withCredentials: true
});

let refreshPromise: Promise<string> | null = null;

export function refreshAccessToken(): Promise<string> {
  if (!refreshPromise) {
    refreshPromise = refreshClient
      .post('/auth/refresh-token')
      .then(response => {
        const token = response.data?.data?.accessToken;

        if (typeof token !== 'string' || !token) {
          throw new Error('Invalid refresh token response');
        }

        return token;
      })
      .finally(() => {
        refreshPromise = null;
      });
  }

  return refreshPromise;
}
