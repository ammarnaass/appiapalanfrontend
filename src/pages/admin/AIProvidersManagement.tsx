import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Plus, Edit2, Trash2, Cpu, CheckCircle2, ShieldAlert } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { useTranslation } from 'react-i18next';
import apiClient from '../../api/apiClient';
import type { AIProvider } from '../../types';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';

const AIProvidersManagement: React.FC = () => {
    const queryClient = useQueryClient();
    const { t } = useTranslation();

    const { data: providers, isLoading } = useQuery<AIProvider[]>({
        queryKey: ['ai-providers'],
        queryFn: async () => {
            const { data } = await apiClient.get('/ai');
            return data;
        }
    });

    const deleteMutation = useMutation({
        mutationFn: (id: string) => apiClient.delete(`/ai/${id}`),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['ai-providers'] });
            toast.success('Provider removed');
        }
    });

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold">{t('admin.ai.title')}</h1>
                    <p className="text-gray-500">{t('admin.ai.subtitle')}</p>
                </div>
                <Button>
                    <Plus size={18} className="mr-2 rtl:ml-2 rtl:mr-0" />
                    {t('admin.ai.add_engine')}
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {isLoading ? (
                    [...Array(2)].map((_, i) => <div key={i} className="h-40 rounded-2xl bg-white/5 animate-pulse"></div>)
                ) : (
                    providers?.map((provider) => (
                        <Card key={provider.id} className="p-6 border-white/10 bg-[#0f172a]">
                            <div className="flex justify-between items-start mb-6">
                                <div className="flex items-center space-x-4">
                                    <div className="p-3 rounded-xl bg-purple-500/10 text-purple-500">
                                        <Cpu size={28} />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold">{provider.name}</h3>
                                        <p className="text-sm text-gray-500">{provider.base_url}</p>
                                    </div>
                                </div>
                                <div className="flex space-x-2">
                                    <button className="p-2 text-gray-400 hover:text-white transition-colors"><Edit2 size={18} /></button>
                                    <button
                                        className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                                        onClick={() => deleteMutation.mutate(provider.id)}
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </div>

                            <div className="flex items-center justify-between pt-6 border-t border-white/5">
                                <div className="flex items-center space-x-4">
                                    <div className="flex items-center text-xs font-medium text-gray-400">
                                        <CheckCircle2 size={14} className="mr-1 text-green-500" />
                                        {t('admin.ai.status')}: <span className={provider.is_active ? 'text-green-500 ml-1' : 'text-gray-500 ml-1'}>
                                            {provider.is_active ? t('admin.ai.connected') : t('admin.ai.offline')}
                                        </span>
                                    </div>
                                    <div className="flex items-center text-xs font-medium text-gray-400">
                                        <ShieldAlert size={14} className="mr-1 text-primary-500" />
                                        {t('admin.ai.auth')}: <span className="text-primary-400 ml-1">{t('admin.ai.api_key_set')}</span>
                                    </div>
                                </div>
                                <Button variant="outline" size="sm">{t('admin.ai.test_connection')}</Button>
                            </div>
                        </Card>
                    ))
                )}
            </div>
        </div>
    );
};

export default AIProvidersManagement;
