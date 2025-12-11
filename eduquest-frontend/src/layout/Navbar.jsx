import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ThemeToggle from '../components/common/ThemeToggle';

const Navbar = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const { user, isAuthenticated, isAdmin, logout } = useAuth();

    const publicNavLinks = [
        { to: '/', label: 'Home' },
        { to: '/about', label: 'About' },
        { to: '/courses', label: 'Courses' },
        { to: '/team', label: 'Team' },
        { to: '/testimonials', label: 'Testimonials' },
        { to: '/pricing', label: 'Pricing' },
        { to: '/blog', label: 'Blog' },
        { to: '/contact', label: 'Contact' },
    ];

    const handleLogout = () => {
        logout();
        setIsMobileMenuOpen(false);
    };

    return (
        <nav className="bg-white shadow-md sticky top-0 z-40">
            <div className="container-custom">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-2 group">
                        <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300">
                            <span className="text-white font-bold text-xl">E</span>
                        </div>
                        <span className="font-serif font-bold text-2xl text-primary-900">
                            EduQuest
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center space-x-1">
                        {publicNavLinks.map((link) => (
                            <NavLink
                                key={link.to}
                                to={link.to}
                                className={({ isActive }) =>
                                    `px-4 py-2 rounded-lg font-medium transition-all duration-200 ${isActive
                                        ? 'text-primary-500 bg-primary-100'
                                        : 'text-neutral-700 hover:text-primary-500 hover:bg-primary-50'
                                    }`
                                }
                            >
                                {link.label}
                            </NavLink>
                        ))}
                    </div>

                    {/* Desktop Auth Section */}
                    <div className="hidden lg:flex items-center gap-3">
                        <ThemeToggle />
                        {isAuthenticated ? (
                            <>
                                {isAdmin() && (
                                    <Link to="/admin/dashboard" className="btn-outline">
                                        Admin
                                    </Link>
                                )}
                                <button onClick={handleLogout} className="btn-accent">
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="btn-outline">
                                    Login
                                </Link>
                                <Link to="/register" className="btn-accent">
                                    Get Started
                                </Link>
                            </>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="lg:hidden p-2 rounded-lg text-neutral-700 hover:bg-primary-50 transition-colors"
                        aria-label="Toggle mobile menu"
                    >
                        {isMobileMenuOpen ? (
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        ) : (
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        )}
                    </button>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className="lg:hidden py-4 animate-slide-down">
                        <div className="flex flex-col space-y-2">
                            {publicNavLinks.map((link) => (
                                <NavLink
                                    key={link.to}
                                    to={link.to}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className={({ isActive }) =>
                                        `px-4 py-3 rounded-lg font-medium transition-all duration-200 ${isActive
                                            ? 'text-primary-500 bg-primary-100'
                                            : 'text-neutral-700 hover:text-primary-500 hover:bg-primary-50'
                                        }`
                                    }
                                >
                                    {link.label}
                                </NavLink>
                            ))}

                            {/* Mobile Auth Section */}
                            <div className="border-t border-neutral-200 dark:border-neutral-700 pt-4 mt-4">
                                <div className="px-4 mb-4">
                                    <ThemeToggle />
                                </div>
                                {isAuthenticated ? (
                                    <>
                                        <div className="px-4 py-2 flex items-center gap-2 mb-2">
                                            <img
                                                src={user?.avatar || 'https://i.pravatar.cc/150'}
                                                alt={user?.name}
                                                className="w-8 h-8 rounded-full"
                                            />
                                            <span className="text-neutral-700 font-medium">{user?.name}</span>
                                        </div>
                                        {isAdmin() && (
                                            <Link
                                                to="/admin/dashboard"
                                                onClick={() => setIsMobileMenuOpen(false)}
                                                className="block px-4 py-3 text-neutral-700 hover:bg-primary-50 rounded-lg"
                                            >
                                                Admin Dashboard
                                            </Link>
                                        )}

                                        <button
                                            onClick={handleLogout}
                                            className="w-full text-left px-4 py-3 text-neutral-700 hover:bg-primary-50 rounded-lg"
                                        >
                                            Logout
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <Link
                                            to="/login"
                                            onClick={() => setIsMobileMenuOpen(false)}
                                            className="block btn-outline mb-2"
                                        >
                                            Login
                                        </Link>
                                        <Link
                                            to="/register"
                                            onClick={() => setIsMobileMenuOpen(false)}
                                            className="block btn-accent"
                                        >
                                            Get Started
                                        </Link>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
