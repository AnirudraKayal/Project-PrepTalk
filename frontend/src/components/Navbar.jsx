import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { LogOut, LayoutDashboard, FileText } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();

    return (
        <nav className="glass-panel sticky top-0 z-50" style={{ background: 'rgba(215, 215, 220, 0.6)', borderColor: 'rgba(190, 190, 200, 0.5)' }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center">
                        <Link to="/" className="text-xl font-extrabold bg-gradient-to-r from-purple-900 to-purple-600 bg-clip-text text-transparent">
                            P R E P T A L K
                        </Link>
                    </div>
                    <div className="flex items-center gap-4">
                        {user ? (
                            <>
                                <Link to="/dashboard" className="text-gray-700 hover:text-gray-900 font-semibold flex items-center gap-2 transition-colors">
                                    <LayoutDashboard size={18} />
                                    <span>Dashboard</span>
                                </Link>
                                <button 
                                    onClick={logout}
                                    className="text-gray-700 hover:text-red-600 font-semibold flex items-center gap-2 transition-colors ml-4"
                                >
                                    <LogOut size={18} />
                                    <span>Logout</span>
                                </button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="text-gray-700 hover:text-gray-900 font-semibold transition-colors">Login</Link>
                                <Link to="/register" className="bg-gray-900 hover:bg-black text-white px-4 py-2 rounded-md font-semibold transition-colors shadow-lg">Sign Up</Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
