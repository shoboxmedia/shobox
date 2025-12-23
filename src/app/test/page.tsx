'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import type { Database } from '@/lib/database.types';

export default function TestPage() {
  const [isConnected, setIsConnected] = useState<boolean | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    const testConnection = async () => {
      try {
        const supabase = createClient<Database>(
          process.env.NEXT_PUBLIC_SUPABASE_URL!,
          process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
        );
        
        const { data: testData, error: testError } = await supabase
          .from('creators')
          .select('*')
          .limit(1);

        if (testError) throw testError;
        
        setData(testData);
        setIsConnected(true);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
        setIsConnected(false);
      }
    };

    testConnection();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow">
        <h1 className="text-2xl font-bold mb-6">Supabase Connection Test</h1>
        
        {error ? (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
            <strong className="font-bold">Error connecting to Supabase:</strong>
            <span className="block sm:inline"> {error}</span>
          </div>
        ) : isConnected === true ? (
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative" role="alert">
            <strong className="font-bold">Success!</strong>
            <span className="block sm:inline"> Connected to Supabase successfully.</span>
          </div>
        ) : (
          <div>Connecting to Supabase...</div>
        )}
        
        <div className="mt-6">
          <h2 className="text-lg font-semibold mb-2">Environment Variables:</h2>
          <div className="bg-gray-50 p-4 rounded">
            <p><span className="font-mono">NEXT_PUBLIC_SUPABASE_URL:</span> {process.env.NEXT_PUBLIC_SUPABASE_URL ? '✅ Set' : '❌ Not set'}</p>
            <p><span className="font-mono">NEXT_PUBLIC_SUPABASE_ANON_KEY:</span> {process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? '✅ Set' : '❌ Not set'}</p>
          </div>
        </div>
        
        {data && (
          <div className="mt-6">
            <h2 className="text-lg font-semibold mb-2">Sample Data:</h2>
            <pre className="bg-gray-50 p-4 rounded overflow-auto">
              {JSON.stringify(data, null, 2)}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}