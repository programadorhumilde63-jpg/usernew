import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        throw error;
      }

      navigate('/');
    } catch (err: any) {
      setError(err.message || 'Failed to login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex flex-col md:flex-row animate-in slide-in-from-bottom duration-500">
      {/* Left side - Image */}
      <div className="hidden md:block w-1/2 relative h-full min-h-[80vh]">
        <img
          src="https://images.unsplash.com/photo-1550966842-2849a2202768?auto=format&fit=crop&q=80&w=1000"
          className="absolute inset-0 w-full h-full object-cover"
          alt="Aura culinary atmosphere"
        />
        <div className="absolute inset-0 bg-[#0C1B33]/20"></div>
      </div>

      {/* Right side - Form */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-8 md:p-16 bg-white">
        <div className="max-w-md w-full">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold serif text-[#0C1B33] mb-4">Welcome Back</h2>
            <p className="text-gray-400 text-xs tracking-widest uppercase">Experience Artistry Reimagined</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-[10px] font-bold tracking-[0.2em] text-gray-400 mb-2 uppercase">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="example@email.com"
                className="w-full border border-gray-200 px-4 py-3 focus:outline-none focus:border-[#C5A059] transition-colors"
                required
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-[10px] font-bold tracking-[0.2em] text-gray-400 uppercase">Password</label>
                <a href="#" className="text-[10px] font-bold tracking-[0.2em] text-[#C5A059] uppercase hover:underline">Forgot?</a>
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className={`w-full border px-4 py-3 focus:outline-none transition-colors ${error ? 'border-red-500' : 'border-gray-200 focus:border-[#C5A059]'}`}
                required
              />
              {error && <p className="mt-2 text-xs text-red-500 italic">{error}</p>}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#C5A059] text-[#0C1B33] py-4 text-xs font-bold tracking-[0.2em] hover:brightness-110 transition-all uppercase disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>

            <div className="relative py-4">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-100"></div></div>
              <div className="relative flex justify-center text-[10px] font-bold tracking-widest uppercase">
                <span className="bg-white px-4 text-gray-400">Or continue with</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              {['G', 'F', 'A'].map(p => (
                <button key={p} type="button" className="border border-gray-200 py-3 flex justify-center hover:bg-gray-50 transition-colors">
                  <span className="font-bold text-[#0C1B33]">{p}</span>
                </button>
              ))}
            </div>
          </form>

          <p className="mt-12 text-center text-xs text-gray-400 font-bold tracking-widest uppercase">
            Don't have an account? <Link to="/signup" className="text-[#C5A059] hover:underline">Sign Up</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
