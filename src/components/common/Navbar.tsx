import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sprout, Menu, X, LogIn } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useAuthStore } from '../../store/useAuthStore';
import Button from '../ui/Button';
import LanguageSwitcher from './LanguageSwitcher';

const Navbar: React.FC = () => {
    const [isOpen, setIsOpen] = React.useState(false);
    const { isAuthenticated, logout, user } = useAuthStore();
    const navigate = useNavigate();
    const { t } = useTranslation();

    const navLinks = [
        { name: t('nav.home'), path: '/' },
        { name: t('nav.analyze'), path: '/analyze' },
        { name: t('nav.plants'), path: '/plants' },
        { name: t('nav.diseases'), path: '/diseases' },
    ];

    return (
        <nav className="sticky top-0 z-50 w-full border-b border-white/10 glass-dark px-4 py-3">
            <div className="container mx-auto flex items-center justify-between">
                <Link to="/" className="flex items-center space-x-2 text-primary-500">
                    <Sprout size={32} />
                    <span className="text-xl font-bold text-white">PlantGuard AI</span>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center space-x-8 rtl:space-x-reverse">
                    {navLinks.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            className="text-gray-300 hover:text-primary-400 transition-colors font-medium"
                        >
                            {link.name}
                        </Link>
                    ))}
                    <LanguageSwitcher />
                    {isAuthenticated ? (
                        <div className="flex items-center space-x-4 rtl:space-x-reverse">
                            {user?.role === 'admin' && (
                                <Link to="/admin" className="text-gray-300 hover:text-primary-400">{t('nav.dashboard')}</Link>
                            )}
                            <Button variant="outline" size="sm" onClick={logout}>{t('nav.logout')}</Button>
                        </div>
                    ) : (
                        <Button size="sm" onClick={() => navigate('/login')}>
                            <LogIn size={18} className="mr-2 rtl:ml-2 rtl:mr-0" />
                            {t('nav.login')}
                        </Button>
                    )}
                </div>

                {/* Mobile Toggle */}
                <div className="flex items-center gap-4 md:hidden">
                    <LanguageSwitcher />
                    <button className="text-white" onClick={() => setIsOpen(!isOpen)}>
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden mt-4 space-y-4 pb-4 px-2">
                    {navLinks.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            onClick={() => setIsOpen(false)}
                            className="block text-gray-300 hover:text-primary-500 py-2"
                        >
                            {link.name}
                        </Link>
                    ))}
                    {isAuthenticated ? (
                        <Button variant="outline" className="w-full" onClick={logout}>{t('nav.logout')}</Button>
                    ) : (
                        <Button className="w-full" onClick={() => navigate('/login')}>{t('nav.login')}</Button>
                    )}
                </div>
            )}
        </nav>
    );
};

export default Navbar;
