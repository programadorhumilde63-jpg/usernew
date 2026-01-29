import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';

const SignUp: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirm: '' });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (formData.password !== formData.confirm) {
      setError('Passwords do not match.');
      return;
    }
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setLoading(true);

    try {
      const { error } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          data: {
            full_name: formData.name,
          },
        },
      });

      if (error) {
        throw error;
      }

      // If successful, redirect or show message. 
      // Note: If email confirmation is enabled, session might be null. 
      // We'll assume for now we redirect to login or home. 
      // If we got a session, we go to home.
      navigate('/');
    } catch (err: any) {
      setError(err.message || 'Failed to sign up');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex flex-col md:flex-row-reverse animate-in slide-in-from-bottom duration-500">
      <div className="hidden md:block w-1/2 relative h-full min-h-[80vh]">
        <img
          src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=1000"
          className="absolute inset-0 w-full h-full object-cover grayscale"
          alt="Chef hands"
        />
        <div className="absolute inset-0 bg-[#0C1B33]/40"></div>
      </div>

      <div className="w-full md:w-1/2 flex items-center justify-center p-8 md:p-16 bg-[#FAF9F6]">
        <div className="max-w-md w-full">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold serif text-[#0C1B33] mb-4">Join The Circle</h2>
            <p className="text-gray-400 text-xs tracking-widest uppercase">Exclusive Access to Aura Events</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-[10px] font-bold tracking-[0.2em] text-gray-400 mb-2 uppercase">Full Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="John Doe"
                className="w-full border border-gray-200 px-4 py-3 focus:outline-none focus:border-[#C5A059]"
                required
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold tracking-[0.2em] text-gray-400 mb-2 uppercase">Email Address</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="example@email.com"
                className="w-full border border-gray-200 px-4 py-3 focus:outline-none focus:border-[#C5A059]"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold tracking-[0.2em] text-gray-400 mb-2 uppercase">Password</label>
                <input
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full border border-gray-200 px-4 py-3 focus:outline-none focus:border-[#C5A059]"
                  required
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold tracking-[0.2em] text-gray-400 mb-2 uppercase">Confirm</label>
                <input
                  type="password"
                  value={formData.confirm}
                  onChange={(e) => setFormData({ ...formData, confirm: e.target.value })}
                  className="w-full border border-gray-200 px-4 py-3 focus:outline-none focus:border-[#C5A059]"
                  required
                />
              </div>
            </div>

            {error && <p className="text-xs text-red-500 italic">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#0C1B33] text-white py-4 text-xs font-bold tracking-[0.2em] hover:bg-[#1A2E4B] transition-all uppercase disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          <p className="mt-12 text-center text-xs text-gray-400 font-bold tracking-widest uppercase">
            Already have an account? <Link to="/login" className="text-[#C5A059] hover:underline">Log In</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
