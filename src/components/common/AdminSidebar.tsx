import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    Users,
    Leaf,
    Bug,
    Database,
    LogOut,
    Sprout,
    CreditCard
} from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';
import { cn } from '../../utils/cn';

import { useTranslation } from 'react-i18next';

const AdminSidebar: React.FC = () => {
    const logout = useAuthStore((state) => state.logout);
    const { t } = useTranslation();

    const menuItems = [
        { name: t('nav.dashboard'), icon: LayoutDashboard, path: '/admin' },
        { name: t('nav.users'), icon: Users, path: '/admin/users' },
        { name: t('nav.plants'), icon: Leaf, path: '/admin/plants' },
        { name: t('nav.diseases'), icon: Bug, path: '/admin/diseases' },
        { name: t('nav.ai_providers'), icon: Database, path: '/admin/ai' },
        { name: t('nav.subscriptions'), icon: CreditCard, path: '/admin/subscriptions' },
    ];

    return (
        <aside className="w-64 min-h-screen border-r rtl:border-r-0 rtl:border-l border-white/10 glass-dark flex flex-col p-4">
            <div className="flex items-center space-x-3 rtl:space-x-reverse text-primary-500 mb-10 px-2">
                <Sprout size={32} />
                <span className="text-xl font-bold text-white">{t('nav.admin_panel')}</span>
            </div>

            <nav className="flex-grow space-y-2">
                {menuItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            cn(
                                'flex items-center space-x-3 rtl:space-x-reverse px-4 py-3 rounded-xl transition-all duration-200',
                                isActive
                                    ? 'bg-primary-500/20 text-primary-400 border border-primary-500/30'
                                    : 'text-gray-400 hover:bg-white/5 hover:text-white'
                            )
                        }
                    >
                        <item.icon size={20} />
                        <span className="font-medium">{item.name}</span>
                    </NavLink>
                ))}
            </nav>

            <button
                onClick={logout}
                className="mt-auto flex items-center space-x-3 rtl:space-x-reverse px-4 py-3 text-gray-400 hover:text-red-400 hover:bg-red-400/10 rounded-xl transition-all"
            >
                <LogOut size={20} />
                <span className="font-medium">{t('nav.logout')}</span>
            </button>
        </aside>
    );
};

export default AdminSidebar;
