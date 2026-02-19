import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Search, Sprout, Info } from 'lucide-react';
import apiClient from '../../api/apiClient';
import type { Plant } from '../../types';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';

const PlantsPage: React.FC = () => {
    const { data: plants, isLoading } = useQuery<Plant[]>({
        queryKey: ['plants'],
        queryFn: async () => {
            const { data } = await apiClient.get('/agri/plants');
            return data;
        },
    });

    const [searchTerm, setSearchTerm] = React.useState('');

    const filteredPlants = plants?.filter(plant =>
        plant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        plant.scientific_name?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="container mx-auto px-4 py-12">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
                <div>
                    <h1 className="text-4xl font-bold mb-2">Plant Library</h1>
                    <p className="text-gray-400">Explore the species supported by our AI diagnostic engine</p>
                </div>
                <div className="w-full md:w-96 relative">
                    <Input
                        placeholder="Search plants..."
                        className="pl-10"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <Search className="absolute left-3 top-2.5 text-gray-500" size={18} />
                </div>
            </div>

            {isLoading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[...Array(8)].map((_, i) => (
                        <div key={i} className="h-64 rounded-2xl bg-white/5 animate-pulse border border-white/5"></div>
                    ))}
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {filteredPlants?.map((plant) => (
                        <Card key={plant.id} className="group overflow-hidden p-0 bg-[#0f172a] hover:border-primary-500/50 transition-all border-white/5">
                            <div className="h-48 overflow-hidden relative">
                                <img
                                    src={plant.image_url || 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&q=80&w=500'}
                                    alt={plant.name}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] to-transparent opacity-60"></div>
                            </div>
                            <div className="p-5">
                                <h3 className="text-xl font-bold mb-1">{plant.name}</h3>
                                <p className="text-sm text-primary-500 italic mb-3 font-medium">{plant.scientific_name}</p>
                                <p className="text-sm text-gray-400 line-clamp-2 mb-4">
                                    {plant.description || 'No description available for this plant species.'}
                                </p>
                                <Button variant="ghost" size="sm" className="w-full justify-between">
                                    View Details
                                    <Info size={16} />
                                </Button>
                            </div>
                        </Card>
                    ))}
                </div>
            )}

            {!isLoading && filteredPlants?.length === 0 && (
                <div className="text-center py-20">
                    <Sprout size={48} className="mx-auto text-gray-700 mb-4" />
                    <p className="text-gray-500 text-xl">No plants found matching your search.</p>
                </div>
            )}
        </div>
    );
};

export default PlantsPage;
