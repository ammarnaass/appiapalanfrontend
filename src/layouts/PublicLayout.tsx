import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/common/Navbar';

const PublicLayout: React.FC = () => {
    return (
        <div className="min-h-screen bg-[#0f172a] text-white flex flex-col">
            <Navbar />
            <main className="flex-grow">
                <Outlet />
            </main>
            <footer className="border-t border-white/5 py-8 bg-[#0a0f1d]">
                <div className="container mx-auto px-4 text-center text-gray-400">
                    <p>© 2026 PlantGuard AI. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};

export default PublicLayout;
