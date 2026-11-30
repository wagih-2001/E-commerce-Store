'use client';

import { useEffect, useState } from 'react';
import api from '@/shared/api/client';
export default function ApiTestPage() {
  const [result, setResult] = useState('Testing API...');

  useEffect(() => {
    async function testConnection() {
      try {
        const response = await api.get('/category');

        console.log('API Response:', response.data.data);
        setResult('API Connected Successfully!');
      } catch (error) {
        console.error('API Error:', error);
        setResult('API Connection Failed. Check console.');
      }
    }

    testConnection();
  }, []);

  return (
    <main className="p-10">
      <h1>API Connection Test</h1>
      <p>{result}</p>
    </main>
  );
}
