import React from 'react';
import { Outlet } from 'react-router-dom';
import AdminSidebar from '../components/common/AdminSidebar';
import { Search, Bell, User } from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';

import LanguageSwitcher from '../components/common/LanguageSwitcher';
import { useTranslation } from 'react-i18next';

const AdminLayout: React.FC = () => {
    const user = useAuthStore((state) => state.user);
    const { t } = useTranslation();

    return (
        <div className="flex min-h-screen bg-[#0f172a] text-white font-inter" dir={t('dir') || 'ltr'}>
            <AdminSidebar />
            <div className="flex-grow flex flex-col">
                {/* Topbar */}
                <header className="h-16 border-b border-white/5 glass px-8 flex items-center justify-between">
                    <div className="flex items-center bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 w-96">
                        <Search size={18} className="text-gray-400 mr-2 rtl:ml-2 rtl:mr-0" />
                        <input
                            type="text"
                            placeholder={t('admin.search_placeholder')}
                            className="bg-transparent border-none outline-none text-sm w-full rtl:text-right"
                        />
                    </div>

                    <div className="flex items-center space-x-6 rtl:space-x-reverse">
                        <LanguageSwitcher />

                        <button className="text-gray-400 hover:text-white transition-colors relative">
                            <Bell size={20} />
                            <span className="absolute -top-1 -right-1 rtl:-left-1 rtl:right-auto w-2 h-2 bg-red-500 rounded-full"></span>
                        </button>
                        <div className="flex items-center space-x-3 rtl:space-x-reverse pl-6 rtl:pl-0 rtl:pr-6 border-l rtl:border-l-0 rtl:border-r border-white/10">
                            <div className="text-right rtl:text-left">
                                <p className="text-sm font-semibold">{user?.full_name || 'Admin'}</p>
                                <p className="text-xs text-gray-500 capitalize">{user?.role}</p>
                            </div>
                            <div className="w-10 h-10 rounded-full bg-primary-500/20 flex items-center justify-center text-primary-500 border border-primary-500/30">
                                <User size={20} />
                            </div>
                        </div>
                    </div>
                </header>

                {/* Content */}
                <main className="flex-grow p-8 overflow-y-auto">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;
