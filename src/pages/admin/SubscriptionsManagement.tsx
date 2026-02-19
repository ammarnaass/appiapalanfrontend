import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { CreditCard, Search, Calendar, CheckCircle, XCircle, Clock } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import apiClient from '../../api/apiClient';
import type { Subscription } from '../../store/useMockStore';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';

const SubscriptionsManagement: React.FC = () => {
    const { t } = useTranslation();
    const [searchTerm, setSearchTerm] = React.useState('');

    const { data: subscriptions, isLoading } = useQuery<Subscription[]>({
        queryKey: ['subscriptions'],
        queryFn: async () => {
            const { data } = await apiClient.get('/admin/subscriptions');
            return data;
        }
    });

    const filteredSubs = subscriptions?.filter(s =>
        s.user_email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.plan.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'Active': return <CheckCircle className="text-green-500" size={16} />;
            case 'Expired': return <XCircle className="text-red-500" size={16} />;
            case 'Pending': return <Clock className="text-yellow-500" size={16} />;
            default: return null;
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold">{t('admin.subscriptions.title')}</h1>
                    <p className="text-gray-500">{t('admin.subscriptions.subtitle')}</p>
                </div>
                <div className="relative w-72">
                    <Input
                        placeholder={t('admin.subscriptions.search')}
                        className="pl-10 rtl:pr-10 rtl:pl-4"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <Search className="absolute left-3 rtl:right-3 rtl:left-auto top-2.5 text-gray-500" size={18} />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="p-6">
                    <div className="flex items-center space-x-4">
                        <div className="p-3 bg-green-500/10 text-green-500 rounded-xl">
                            <CreditCard size={24} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">{t('admin.subscriptions.revenue')}</p>
                            <p className="text-2xl font-bold">$12,450</p>
                        </div>
                    </div>
                </Card>
                <Card className="p-6">
                    <div className="flex items-center space-x-4">
                        <div className="p-3 bg-blue-500/10 text-blue-500 rounded-xl">
                            <CheckCircle size={24} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">{t('admin.subscriptions.active_pro')}</p>
                            <p className="text-2xl font-bold">142</p>
                        </div>
                    </div>
                </Card>
                <Card className="p-6">
                    <div className="flex items-center space-x-4">
                        <div className="p-3 bg-purple-500/10 text-purple-500 rounded-xl">
                            <Calendar size={24} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">{t('admin.subscriptions.pending')}</p>
                            <p className="text-2xl font-bold">18</p>
                        </div>
                    </div>
                </Card>
            </div>

            <Card className="p-0 overflow-hidden border-white/5 bg-[#0f172a]">
                <div className="overflow-x-auto">
                    <table className="w-full text-left rtl:text-right">
                        <thead>
                            <tr className="border-b border-white/5 bg-white/5">
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-500">{t('admin.subscriptions.columns.email')}</th>
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-500">{t('admin.subscriptions.columns.plan')}</th>
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-500">{t('admin.subscriptions.columns.status')}</th>
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-500 text-right rtl:text-left">{t('admin.subscriptions.columns.renewal')}</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {isLoading ? (
                                [...Array(5)].map((_, i) => (
                                    <tr key={i} className="animate-pulse">
                                        <td colSpan={4} className="px-6 py-6 h-16 bg-white/5"></td>
                                    </tr>
                                ))
                            ) : (
                                filteredSubs?.map((sub) => (
                                    <tr key={sub.id} className="hover:bg-white/5 transition-colors">
                                        <td className="px-6 py-4 font-medium text-gray-200">{sub.user_email}</td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2 py-1 rounded-lg text-xs font-bold ${sub.plan === 'Enterprise' ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20' :
                                                sub.plan === 'Pro' ? 'bg-primary-500/10 text-primary-400 border border-primary-500/20' :
                                                    'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                                                }`}>
                                                {t(`admin.subscriptions.tiers.${sub.plan}`)}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center space-x-2 rtl:space-x-reverse">
                                                {getStatusIcon(sub.status)}
                                                <span className="text-sm">{t(`admin.subscriptions.status.${sub.status}`)}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-right rtl:text-left text-sm text-gray-500">
                                            {sub.renewal_date}
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
};

export default SubscriptionsManagement;
