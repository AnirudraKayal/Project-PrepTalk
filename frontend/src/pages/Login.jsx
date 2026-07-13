import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            await login(email, password);
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to login');
        }
    };

    return (
        <div className="min-h-[80vh] flex items-center justify-center px-4">
            <div className="glass-panel p-8 rounded-2xl w-full max-w-md">
                <h2 className="text-3xl font-bold mb-6 text-center text-gray-100">Welcome Back</h2>
                {error && <div className="bg-red-500/20 text-red-600 font-medium p-3 rounded mb-4">{error}</div>}
                
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">Email</label>
                        <input 
                            type="email" 
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-4 py-2 bg-white/5 border border-gray-600 rounded-lg focus:outline-none focus:border-amber-500 text-gray-100 placeholder-gray-400"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">Password</label>
                        <input 
                            type="password" 
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-4 py-2 bg-white/5 border border-gray-600 rounded-lg focus:outline-none focus:border-amber-500 text-gray-100 placeholder-gray-400"
                        />
                    </div>
                    <button type="submit" className="w-full bg-gray-900 hover:bg-black text-white font-semibold py-2 rounded-lg transition-colors">
                        Log In
                    </button>
                </form>
                
                <p className="mt-6 text-center text-gray-300">
                    Don't have an account? <Link to="/register" className="text-amber-500 hover:text-amber-400 font-semibold">Sign up</Link>
                </p>
            </div>
        </div>
    );
};

export default Login;
