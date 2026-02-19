import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Search, Plus, Edit2, Trash2, Bug, X } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { useTranslation } from 'react-i18next';
import apiClient from '../../api/apiClient';
import type { Disease } from '../../types';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Card from '../../components/ui/Card';
import { motion, AnimatePresence } from 'framer-motion';

const DiseasesManagement: React.FC = () => {
    const { t } = useTranslation();
    const queryClient = useQueryClient();
    const [searchTerm, setSearchTerm] = React.useState('');
    const [isModalOpen, setIsModalOpen] = React.useState(false);
    const [editingDisease, setEditingDisease] = React.useState<Disease | null>(null);

    const { data: diseases, isLoading } = useQuery<Disease[]>({
        queryKey: ['diseases'],
        queryFn: async () => {
            const { data } = await apiClient.get('/agri/diseases');
            return data;
        },
    });

    const createMutation = useMutation({
        mutationFn: (newDisease: Omit<Disease, 'id'>) => apiClient.post('/agri/diseases', newDisease),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['diseases'] });
            toast.success(t('admin.diseases.add_success', 'Article added successfully'));
            setIsModalOpen(false);
        }
    });

    const updateMutation = useMutation({
        mutationFn: (disease: Disease) => apiClient.put(`/agri/diseases/${disease.id}`, disease),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['diseases'] });
            toast.success(t('admin.diseases.update_success', 'Article updated successfully'));
            setIsModalOpen(false);
            setEditingDisease(null);
        }
    });

    const deleteMutation = useMutation({
        mutationFn: (id: string) => apiClient.delete(`/agri/diseases/${id}`),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['diseases'] });
            toast.success(t('admin.diseases.delete_success', 'Article deleted successfully'));
        }
    });

    const filteredDiseases = diseases?.filter(d =>
        d.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        d.description.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const diseaseData = {
            name: formData.get('name') as string,
            description: formData.get('description') as string,
            symptoms: formData.get('symptoms') as string,
            treatment: formData.get('treatment') as string,
            plant_id: formData.get('plant_id') as string,
            image_url: formData.get('image_url') as string,
            author: formData.get('author') as string,
            publish_date: new Date().toISOString().split('T')[0],
            read_time: formData.get('read_time') as string,
            content: formData.get('content') as string,
        };

        if (editingDisease) {
            updateMutation.mutate({ ...diseaseData, id: editingDisease.id } as Disease);
        } else {
            createMutation.mutate(diseaseData as Omit<Disease, 'id'>);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold">{t('admin.diseases.title', 'Article Management')}</h1>
                    <p className="text-gray-500">{t('admin.diseases.subtitle', 'Create and curate disease intelligence articles')}</p>
                </div>
                <Button
                    className="flex items-center gap-2"
                    onClick={() => {
                        setEditingDisease(null);
                        setIsModalOpen(true);
                    }}
                >
                    <Plus size={18} />
                    {t('admin.diseases.add_new', 'New Article')}
                </Button>
            </div>

            <Card className="p-4 border-white/5 bg-[#0f172a]">
                <div className="relative">
                    <Input
                        placeholder={t('admin.diseases.search_placeholder', 'Search articles...')}
                        className="pl-10 rtl:pr-10 rtl:pl-4"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <Search className="absolute left-3 rtl:right-3 rtl:left-auto top-2.5 text-gray-500" size={18} />
                </div>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {isLoading ? (
                    [...Array(6)].map((_, i) => (
                        <div key={i} className="h-64 rounded-2xl bg-white/5 animate-pulse"></div>
                    ))
                ) : (
                    filteredDiseases?.map((disease) => (
                        <Card key={disease.id} className="group overflow-hidden border-white/10 bg-[#0f172a] hover:border-red-500/50 transition-all">
                            <div className="h-40 relative">
                                <img src={disease.image_url} alt={disease.name} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                                    <Button
                                        variant="secondary"
                                        size="sm"
                                        className="rounded-full w-10 h-10 p-0"
                                        onClick={() => {
                                            setEditingDisease(disease);
                                            setIsModalOpen(true);
                                        }}
                                    >
                                        <Edit2 size={16} />
                                    </Button>
                                    <Button
                                        variant="danger"
                                        size="sm"
                                        className="rounded-full w-10 h-10 p-0"
                                        onClick={() => {
                                            if (window.confirm(t('admin.common.confirm_delete', 'Are you sure?'))) {
                                                deleteMutation.mutate(disease.id);
                                            }
                                        }}
                                    >
                                        <Trash2 size={16} />
                                    </Button>
                                </div>
                            </div>
                            <div className="p-4">
                                <div className="flex items-center gap-2 mb-1">
                                    <Bug size={14} className="text-red-500" />
                                    <h3 className="font-bold text-lg">{disease.name}</h3>
                                </div>
                                <p className="text-xs text-gray-500 mb-2">{disease.author} • {disease.publish_date}</p>
                                <p className="text-sm text-gray-400 line-clamp-2">{disease.description}</p>
                            </div>
                        </Card>
                    ))
                )}
            </div>

            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="w-full max-w-4xl bg-[#0f172a] border border-white/10 rounded-2xl overflow-hidden shadow-2xl overflow-y-auto max-h-[90vh]"
                        >
                            <div className="p-6 border-b border-white/5 flex items-center justify-between sticky top-0 bg-[#0f172a] z-10">
                                <h2 className="text-xl font-bold">
                                    {editingDisease ? t('admin.diseases.edit', 'Edit Article') : t('admin.diseases.add', 'New Article')}
                                </h2>
                                <button onClick={() => setIsModalOpen(false)} className="text-gray-500 hover:text-white">
                                    <X size={20} />
                                </button>
                            </div>
                            <form onSubmit={handleSubmit} className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-bold text-gray-400 mb-1">Title</label>
                                        <Input name="name" defaultValue={editingDisease?.name} required />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-gray-400 mb-1">Author Name</label>
                                        <Input name="author" defaultValue={editingDisease?.author} />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-gray-400 mb-1">Plant ID (Link to Plant)</label>
                                        <Input name="plant_id" defaultValue={editingDisease?.plant_id} />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-gray-400 mb-1">Image URL</label>
                                        <Input name="image_url" defaultValue={editingDisease?.image_url} />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-gray-400 mb-1">Read Time (e.g., 5 min)</label>
                                        <Input name="read_time" defaultValue={editingDisease?.read_time} />
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-bold text-gray-400 mb-1">Short Description</label>
                                        <textarea
                                            name="description"
                                            className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:ring-primary-500 h-20"
                                            defaultValue={editingDisease?.description}
                                        ></textarea>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-gray-400 mb-1">Symptoms (Short)</label>
                                        <textarea
                                            name="symptoms"
                                            className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:ring-primary-500 h-20"
                                            defaultValue={editingDisease?.symptoms}
                                        ></textarea>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-gray-400 mb-1">Treatment Plan</label>
                                        <textarea
                                            name="treatment"
                                            className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:ring-primary-500 h-24"
                                            defaultValue={editingDisease?.treatment}
                                        ></textarea>
                                    </div>
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-bold text-gray-400 mb-1">Long Content (Markdown Supported)</label>
                                    <textarea
                                        name="content"
                                        className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:ring-primary-500 h-48"
                                        defaultValue={editingDisease?.content}
                                    ></textarea>
                                </div>
                                <div className="md:col-span-2 flex justify-end gap-3 mt-4">
                                    <Button variant="ghost" type="button" onClick={() => setIsModalOpen(false)}>Cancel</Button>
                                    <Button type="submit">
                                        {editingDisease ? 'Save Article' : 'Publish Article'}
                                    </Button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default DiseasesManagement;
