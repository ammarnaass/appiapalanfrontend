import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Search, X, Bug, Calendar, User, Clock, ChevronRight, Share2, Printer } from 'lucide-react';
import apiClient from '../../api/apiClient';
import type { Disease } from '../../types';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import { motion, AnimatePresence } from 'framer-motion';

const DiseasesPage: React.FC = () => {
    const [selectedDisease, setSelectedDisease] = React.useState<Disease | null>(null);
    const [searchTerm, setSearchTerm] = React.useState('');

    const { data: diseases, isLoading } = useQuery<Disease[]>({
        queryKey: ['diseases'],
        queryFn: async () => {
            const { data } = await apiClient.get('/agri/diseases');
            return data;
        },
    });

    const filteredDiseases = diseases?.filter(d =>
        d.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        d.description.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-[#050912]">
            {/* Hero Section */}
            <div className="relative py-24 overflow-hidden">
                <div className="absolute inset-0 bg-primary-500/5 blur-[120px] rounded-full -top-24 -left-24"></div>
                <div className="container mx-auto px-4 relative z-10">
                    <div className="max-w-3xl">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-red-500/10 text-red-500 text-xs font-bold uppercase tracking-wider mb-6"
                        >
                            <Bug size={14} />
                            <span>Knowledge Base</span>
                        </motion.div>
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-5xl md:text-6xl font-bold mb-6 text-white leading-tight"
                        >
                            Agricultural <br />
                            <span className="text-primary-500">Disease Intelligence</span>
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="text-xl text-gray-400 mb-10 leading-relaxed"
                        >
                            Explore our comprehensive library of plant diseases, prevention strategies, and professional treatment protocols.
                        </motion.p>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <div className="relative flex-grow max-w-xl">
                                <Input
                                    placeholder="Search articles, symptoms, or treatments..."
                                    className="pl-12 h-14 bg-white/5 border-white/10 text-lg rounded-2xl focus:ring-primary-500/50"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                                <Search className="absolute left-4 top-4.5 text-gray-500" size={20} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 pb-24">
                {isLoading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[...Array(6)].map((_, i) => (
                            <div key={i} className="h-96 rounded-3xl bg-white/5 animate-pulse border border-white/5"></div>
                        ))}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredDiseases?.map((disease, idx) => (
                            <motion.div
                                key={disease.id}
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: idx * 0.05 }}
                            >
                                <Card
                                    className="group h-full flex flex-col overflow-hidden border-white/5 bg-[#0f172a] hover:border-primary-500/30 transition-all duration-500 rounded-3xl"
                                    onClick={() => setSelectedDisease(disease)}
                                >
                                    <div className="relative h-56 overflow-hidden">
                                        <img
                                            src={disease.image_url}
                                            alt={disease.name}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-transparent to-transparent"></div>
                                        <div className="absolute bottom-4 left-4">
                                            <span className="px-3 py-1 rounded-lg bg-primary-500 text-white text-[10px] font-bold uppercase">
                                                Article
                                            </span>
                                        </div>
                                    </div>

                                    <div className="p-6 flex-grow flex flex-col">
                                        <div className="flex items-center space-x-4 text-xs text-gray-500 mb-4">
                                            <div className="flex items-center">
                                                <Calendar size={14} className="mr-1" />
                                                {disease.publish_date}
                                            </div>
                                            <div className="flex items-center">
                                                <Clock size={14} className="mr-1" />
                                                {disease.read_time}
                                            </div>
                                        </div>

                                        <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-primary-400 transition-colors">
                                            {disease.name}
                                        </h3>

                                        <p className="text-gray-400 line-clamp-3 mb-6 text-sm leading-relaxed">
                                            {disease.description}
                                        </p>

                                        <div className="mt-auto flex items-center justify-between">
                                            <div className="flex items-center space-x-2">
                                                <div className="w-6 h-6 rounded-full bg-primary-500/20 flex items-center justify-center text-[10px] text-primary-400 font-bold border border-primary-500/20">
                                                    {disease.author?.[0]}
                                                </div>
                                                <span className="text-xs text-gray-500 font-medium">{disease.author}</span>
                                            </div>
                                            <div className="text-primary-500 group-hover:translate-x-1 transition-transform">
                                                <ChevronRight size={20} />
                                            </div>
                                        </div>
                                    </div>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>

            {/* Disease Article Viewer */}
            <AnimatePresence>
                {selectedDisease && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] bg-[#050912] overflow-y-auto"
                    >
                        {/* Header Navigation */}
                        <div className="sticky top-0 z-20 bg-[#050912]/80 backdrop-blur-xl border-b border-white/5 py-4">
                            <div className="container mx-auto px-4 flex items-center justify-between">
                                <button
                                    onClick={() => setSelectedDisease(null)}
                                    className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors"
                                >
                                    <X size={20} />
                                    <span className="font-medium">Close Article</span>
                                </button>

                                <div className="flex items-center space-x-4">
                                    <button className="p-2 text-gray-400 hover:text-white transition-colors"><Share2 size={20} /></button>
                                    <button className="p-2 text-gray-400 hover:text-white transition-colors"><Printer size={20} /></button>
                                </div>
                            </div>
                        </div>

                        <div className="container mx-auto px-4 py-12">
                            <div className="max-w-4xl mx-auto">
                                <header className="mb-12">
                                    <div className="flex items-center space-x-4 text-primary-500 mb-6 font-bold uppercase tracking-widest text-sm">
                                        <Bug size={20} />
                                        <span>Pathological Intelligence Report</span>
                                    </div>
                                    <h1 className="text-4xl md:text-6xl font-bold mb-8 text-white leading-tight">
                                        {selectedDisease.name}
                                    </h1>

                                    <div className="flex flex-wrap items-center gap-6 p-6 rounded-3xl bg-white/5 border border-white/10">
                                        <div className="flex items-center space-x-3">
                                            <div className="w-12 h-12 rounded-full bg-primary-500/10 flex items-center justify-center text-primary-500">
                                                <User size={24} />
                                            </div>
                                            <div>
                                                <p className="text-xs text-gray-500 uppercase font-bold tracking-tighter">Author</p>
                                                <p className="font-bold text-white">{selectedDisease.author}</p>
                                            </div>
                                        </div>
                                        <div className="h-10 w-px bg-white/10 hidden md:block"></div>
                                        <div>
                                            <p className="text-xs text-gray-500 uppercase font-bold tracking-tighter">Date Published</p>
                                            <p className="font-bold text-white">{selectedDisease.publish_date}</p>
                                        </div>
                                        <div className="h-10 w-px bg-white/10 hidden md:block"></div>
                                        <div>
                                            <p className="text-xs text-gray-500 uppercase font-bold tracking-tighter">Reading Time</p>
                                            <p className="font-bold text-white">{selectedDisease.read_time}</p>
                                        </div>
                                    </div>
                                </header>

                                <div className="relative h-[400px] mb-12 rounded-[40px] overflow-hidden border border-white/10 shadow-2xl">
                                    <img
                                        src={selectedDisease.image_url}
                                        alt={selectedDisease.name}
                                        className="w-full h-full object-cover"
                                    />
                                </div>

                                <div className="grid lg:grid-cols-3 gap-12">
                                    <div className="lg:col-span-2 prose prose-invert max-w-none">
                                        <div className="text-gray-300 text-lg leading-relaxed space-y-6">
                                            {selectedDisease.content?.split('\n').map((line, i) => {
                                                if (line.startsWith('##')) return <h2 key={i} className="text-3xl font-bold text-white mt-12 mb-6">{line.replace('## ', '')}</h2>;
                                                if (line.startsWith('###')) return <h3 key={i} className="text-2xl font-bold text-primary-400 mt-8 mb-4">{line.replace('### ', '')}</h3>;
                                                return <p key={i}>{line}</p>;
                                            })}
                                        </div>
                                    </div>

                                    <aside className="space-y-8">
                                        <Card className="p-8 bg-red-500/5 border-red-500/20 rounded-3xl">
                                            <h4 className="text-red-400 font-bold mb-4 uppercase text-xs tracking-widest">Crucial Symptoms</h4>
                                            <p className="text-sm text-gray-300 leading-relaxed italic">
                                                "{selectedDisease.symptoms}"
                                            </p>
                                        </Card>

                                        <Card className="p-8 bg-primary-500/5 border-primary-500/20 rounded-3xl">
                                            <h4 className="text-primary-400 font-bold mb-4 uppercase text-xs tracking-widest">Treatment Protocol</h4>
                                            <p className="text-sm text-gray-300 leading-relaxed">
                                                {selectedDisease.treatment}
                                            </p>
                                            <Button className="w-full mt-6" variant="outline" size="sm">Download PDF Guide</Button>
                                        </Card>

                                        <div className="p-8 rounded-3xl border border-white/5 bg-white/5 flex flex-col items-center text-center">
                                            <div className="w-16 h-16 rounded-full bg-primary-500 flex items-center justify-center mb-4 shadow-lg shadow-primary-500/20">
                                                <Bug size={32} className="text-white" />
                                            </div>
                                            <h5 className="font-bold mb-2">Need Expert Analysis?</h5>
                                            <p className="text-xs text-gray-500 mb-6 leading-relaxed">
                                                Upload a photo of your plant for an immediate AI-powered diagnostic.
                                            </p>
                                            <Button className="w-full whitespace-nowrap" onClick={() => window.location.href = '/analyze'}>Run AI Diagnostic</Button>
                                        </div>
                                    </aside>
                                </div>

                                <div className="mt-24 pt-12 border-t border-white/5 text-center">
                                    <Button variant="ghost" onClick={() => setSelectedDisease(null)}>Back to Database</Button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default DiseasesPage;
