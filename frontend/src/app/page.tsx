'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function Home() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const token = localStorage.getItem('accessToken');
    if (token) {
      const userData = localStorage.getItem('user');
      if (userData) {
        setUser(JSON.parse(userData));
      }
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-gray-800 mb-6">
            Welcome to E-Commerce Platform
          </h1>
          <p className="text-xl text-gray-600 mb-12">
            Manage your products and orders with ease
          </p>

          {user ? (
            <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
              <p className="text-lg text-gray-700 mb-4">
                Welcome back, <span className="font-semibold">{user.fullName}</span>!
              </p>
              <div className="flex gap-4 justify-center">
                <button
                  onClick={() => router.push('/products')}
                  className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg font-semibold transition"
                >
                  View Products
                </button>
                <button
                  onClick={() => router.push('/orders')}
                  className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition"
                >
                  View Orders
                </button>
              </div>
            </div>
          ) : (
            <div className="flex gap-4 justify-center">
              <button
                onClick={() => router.push('/login')}
                className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition"
              >
                Login
              </button>
              <button
                onClick={() => router.push('/signup')}
                className="bg-white hover:bg-gray-50 text-primary-600 border-2 border-primary-600 px-8 py-4 rounded-lg text-lg font-semibold transition"
              >
                Sign Up
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
