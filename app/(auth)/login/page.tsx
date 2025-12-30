'use client';

import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { FcGoogle } from 'react-icons/fc';

export default function LoginPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    try {
      await signIn('google', { callbackUrl: '/' });
    } catch (error) {
      console.error('Login error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full space-y-8 p-8 bg-white rounded-xl shadow-lg">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900">Masuk ke PenginapanTerUpdate</h2>
          <p className="mt-2 text-gray-600">
            Login untuk menyimpan favorit, beri ulasan, dan kelola properti Anda.
          </p>
        </div>

        <div className="mt-8 space-y-4">
          <button
            onClick={handleGoogleLogin}
            disabled={isLoading}
            className="w-full flex items-center justify-center gap-3 px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 transition-colors"
          >
            <FcGoogle className="w-5 h-5" />
            <span className="text-sm font-medium">
              {isLoading ? 'Loading...' : 'Continue with Google'}
            </span>
          </button>

          <div className="text-center">
            <p className="text-sm text-gray-600">
              Dengan login, Anda menyetujui{' '}
              <a href="/terms" className="text-primary-600 hover:underline">
                Terms of Service
              </a>{' '}
              dan{' '}
              <a href="/privacy" className="text-primary-600 hover:underline">
                Privacy Policy
              </a>
            </p>
          </div>

          <div className="text-center pt-4 border-t">
            <p className="text-gray-600">
              Tidak perlu login?{' '}
              <button
                onClick={() => router.push('/')}
                className="text-primary-600 hover:underline font-medium"
              >
                Lanjutkan sebagai guest
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}