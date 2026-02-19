import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { MoreVertical, Search, Edit2, Trash2, Shield, User as UserIcon } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { useTranslation } from 'react-i18next';
import apiClient from '../../api/apiClient';
import type { User } from '../../types';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Card from '../../components/ui/Card';

const UsersManagement: React.FC = () => {
    const queryClient = useQueryClient();
    const [searchTerm, setSearchTerm] = React.useState('');
    const { t } = useTranslation();

    const { data: users, isLoading } = useQuery<User[]>({
        queryKey: ['users'],
        queryFn: async () => {
            const { data } = await apiClient.get('/users');
            return data;
        }
    });

    const deleteMutation = useMutation({
        mutationFn: (userId: string) => apiClient.delete(`/users/${userId}`),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['users'] });
            toast.success('User deleted successfully');
        },
        onError: () => toast.error('Failed to delete user')
    });

    const filteredUsers = users?.filter(u =>
        u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        u.full_name?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold">{t('admin.users.title')}</h1>
                    <p className="text-gray-500">{t('admin.users.subtitle')}</p>
                </div>
                <div className="flex items-center space-x-4">
                    <div className="relative w-72">
                        <Input
                            placeholder={t('admin.users.search_placeholder')}
                            className="pl-10 rtl:pr-10 rtl:pl-4"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <Search className="absolute left-3 rtl:right-3 rtl:left-auto top-2.5 text-gray-500" size={18} />
                    </div>
                    <Button>{t('admin.users.add_user')}</Button>
                </div>
            </div>

            <Card className="p-0 overflow-hidden border-white/5 bg-[#0f172a]">
                <div className="overflow-x-auto">
                    <table className="w-full text-left rtl:text-right">
                        <thead>
                            <tr className="border-b border-white/5 bg-white/5">
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-500">{t('admin.users.columns.user')}</th>
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-500">{t('admin.users.columns.role')}</th>
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-500">{t('admin.users.columns.status')}</th>
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-500 text-right rtl:text-left">{t('admin.users.columns.actions')}</th>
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
                                filteredUsers?.map((user) => (
                                    <tr key={user.id} className="hover:bg-white/5 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center space-x-3 rtl:space-x-reverse">
                                                <div className="w-10 h-10 rounded-full bg-primary-500/10 flex items-center justify-center text-primary-500 font-bold border border-primary-500/20">
                                                    {user.full_name?.[0] || <UserIcon size={18} />}
                                                </div>
                                                <div>
                                                    <p className="font-semibold">{user.full_name || 'Anonymous'}</p>
                                                    <p className="text-xs text-gray-500">{user.email}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${user.role === 'admin' ? 'bg-purple-500/10 text-purple-400' : 'bg-blue-500/10 text-blue-400'
                                                }`}>
                                                {user.role === 'admin' && <Shield size={12} className="mr-1 rtl:ml-1 rtl:mr-0" />}
                                                {user.role}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center">
                                                <div className={`w-2 h-2 rounded-full mr-2 rtl:ml-2 rtl:mr-0 ${user.is_active ? 'bg-green-500' : 'bg-gray-500'}`}></div>
                                                <span className="text-sm">{user.is_active ? t('admin.users.status.active') : t('admin.users.status.inactive')}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-right rtl:text-left">
                                            <div className="flex items-center justify-end rtl:justify-start space-x-2">
                                                <button className="p-2 text-gray-400 hover:text-white transition-colors">
                                                    <Edit2 size={16} />
                                                </button>
                                                <button
                                                    className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                                                    onClick={() => {
                                                        if (window.confirm('Delete this user?')) deleteMutation.mutate(user.id);
                                                    }}
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                                <button className="p-2 text-gray-400">
                                                    <MoreVertical size={16} />
                                                </button>
                                            </div>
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

export default UsersManagement;
