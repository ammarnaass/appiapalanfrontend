import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Search, Plus, Edit2, Trash2, Leaf, X } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { useTranslation } from 'react-i18next';
import apiClient from '../../api/apiClient';
import type { Plant } from '../../types';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Card from '../../components/ui/Card';
import { motion, AnimatePresence } from 'framer-motion';

const PlantsManagement: React.FC = () => {
    const { t } = useTranslation();
    const queryClient = useQueryClient();
    const [searchTerm, setSearchTerm] = React.useState('');
    const [isModalOpen, setIsModalOpen] = React.useState(false);
    const [editingPlant, setEditingPlant] = React.useState<Plant | null>(null);

    const { data: plants, isLoading } = useQuery<Plant[]>({
        queryKey: ['plants'],
        queryFn: async () => {
            const { data } = await apiClient.get('/agri/plants');
            return data;
        },
    });

    const createMutation = useMutation({
        mutationFn: (newPlant: Omit<Plant, 'id'>) => apiClient.post('/agri/plants', newPlant),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['plants'] });
            toast.success(t('admin.plants.add_success', 'Plant added successfully'));
            setIsModalOpen(false);
        }
    });

    const updateMutation = useMutation({
        mutationFn: (plant: Plant) => apiClient.put(`/agri/plants/${plant.id}`, plant),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['plants'] });
            toast.success(t('admin.plants.update_success', 'Plant updated successfully'));
            setIsModalOpen(false);
            setEditingPlant(null);
        }
    });

    const deleteMutation = useMutation({
        mutationFn: (id: string) => apiClient.delete(`/agri/plants/${id}`),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['plants'] });
            toast.success(t('admin.plants.delete_success', 'Plant deleted successfully'));
        }
    });

    const filteredPlants = plants?.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.scientific_name?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const plantData = {
            name: formData.get('name') as string,
            scientific_name: formData.get('scientific_name') as string,
            description: formData.get('description') as string,
            image_url: formData.get('image_url') as string,
        };

        if (editingPlant) {
            updateMutation.mutate({ ...plantData, id: editingPlant.id });
        } else {
            createMutation.mutate(plantData);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold">{t('admin.plants.title', 'Plant Catalog Management')}</h1>
                    <p className="text-gray-500">{t('admin.plants.subtitle', 'Manage the species available in the identification engine')}</p>
                </div>
                <Button
                    className="flex items-center gap-2"
                    onClick={() => {
                        setEditingPlant(null);
                        setIsModalOpen(true);
                    }}
                >
                    <Plus size={18} />
                    {t('admin.plants.add_new', 'Add New Species')}
                </Button>
            </div>

            <Card className="p-4 border-white/5 bg-[#0f172a]">
                <div className="relative">
                    <Input
                        placeholder={t('admin.plants.search_placeholder', 'Search species...')}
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
                    filteredPlants?.map((plant) => (
                        <Card key={plant.id} className="group overflow-hidden border-white/10 bg-[#0f172a] hover:border-primary-500/50 transition-all">
                            <div className="h-40 relative">
                                <img src={plant.image_url} alt={plant.name} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                                    <Button
                                        variant="secondary"
                                        size="sm"
                                        className="rounded-full w-10 h-10 p-0"
                                        onClick={() => {
                                            setEditingPlant(plant);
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
                                            if (window.confirm(t('admin.plants.delete_confirm', 'Are you sure?'))) {
                                                deleteMutation.mutate(plant.id);
                                            }
                                        }}
                                    >
                                        <Trash2 size={16} />
                                    </Button>
                                </div>
                            </div>
                            <div className="p-4">
                                <div className="flex items-center gap-2 mb-1">
                                    <Leaf size={14} className="text-primary-500" />
                                    <h3 className="font-bold text-lg">{plant.name}</h3>
                                </div>
                                <p className="text-xs text-gray-500 italic mb-2">{plant.scientific_name}</p>
                                <p className="text-sm text-gray-400 line-clamp-2">{plant.description}</p>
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
                            className="w-full max-w-lg bg-[#0f172a] border border-white/10 rounded-2xl overflow-hidden shadow-2xl"
                        >
                            <div className="p-6 border-b border-white/5 flex items-center justify-between">
                                <h2 className="text-xl font-bold">
                                    {editingPlant ? t('admin.plants.edit', 'Edit Plant') : t('admin.plants.add', 'Add New Plant')}
                                </h2>
                                <button onClick={() => setIsModalOpen(false)} className="text-gray-500 hover:text-white">
                                    <X size={20} />
                                </button>
                            </div>
                            <form onSubmit={handleSubmit} className="p-6 space-y-4">
                                <div>
                                    <label className="block text-sm font-bold text-gray-400 mb-1">{t('admin.plants.label_name', 'Name')}</label>
                                    <Input name="name" defaultValue={editingPlant?.name} required />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-gray-400 mb-1">{t('admin.plants.label_scientific', 'Scientific Name')}</label>
                                    <Input name="scientific_name" defaultValue={editingPlant?.scientific_name} />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-gray-400 mb-1">{t('admin.plants.label_image', 'Image URL')}</label>
                                    <Input name="image_url" defaultValue={editingPlant?.image_url} />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-gray-400 mb-1">{t('admin.plants.label_desc', 'Description')}</label>
                                    <textarea
                                        name="description"
                                        className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:ring-primary-500 focus:border-primary-500 h-32"
                                        defaultValue={editingPlant?.description}
                                    ></textarea>
                                </div>
                                <div className="flex justify-end gap-3 mt-6">
                                    <Button variant="ghost" type="button" onClick={() => setIsModalOpen(false)}>{t('admin.common.cancel', 'Cancel')}</Button>
                                    <Button type="submit" isLoading={createMutation.isPending || updateMutation.isPending}>
                                        {editingPlant ? t('admin.common.save', 'Save Changes') : t('admin.common.create', 'Create Plant')}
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

export default PlantsManagement;
