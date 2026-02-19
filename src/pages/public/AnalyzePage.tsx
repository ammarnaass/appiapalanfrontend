import React from 'react';
import { Upload, Camera, AlertCircle, RefreshCw, CheckCircle2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-hot-toast';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import apiClient from '../../api/apiClient';
import type { PredictionResult } from '../../types';
import { motion, AnimatePresence } from 'framer-motion';

const AnalyzePage: React.FC = () => {
    const { t } = useTranslation();
    const [selectedImage, setSelectedImage] = React.useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = React.useState<string | null>(null);
    const [loading, setLoading] = React.useState(false);
    const [result, setResult] = React.useState<PredictionResult | null>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setSelectedImage(file);
            setPreviewUrl(URL.createObjectURL(file));
            setResult(null);
        }
    };

    const handleAnalyze = async () => {
        if (!selectedImage) return;

        setLoading(true);
        const formData = new FormData();
        formData.append('file', selectedImage);

        try {
            const response = await apiClient.post('/ai/analyze-image', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            setResult(response.data);
            toast.success(t('analyze.success_toast'));
        } catch (error: any) {
            toast.error(t('analyze.error_toast'));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mx-auto px-4 py-12 max-w-5xl">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold mb-4">{t('analyze.title')}</h1>
                <p className="text-gray-400">{t('analyze.subtitle')}</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 items-start">
                {/* Upload Section */}
                <Card className="p-8">
                    <div
                        className={`border-2 border-dashed rounded-2xl p-8 text-center transition-all ${previewUrl ? 'border-primary-500/50 bg-primary-500/5' : 'border-white/10 hover:border-primary-500/30'
                            }`}
                    >
                        {previewUrl ? (
                            <div className="space-y-4">
                                <img src={previewUrl} alt="Preview" className="max-h-64 mx-auto rounded-lg shadow-xl" />
                                <div className="flex justify-center space-x-2">
                                    <Button variant="outline" size="sm" onClick={() => { setSelectedImage(null); setPreviewUrl(null); }}>
                                        {t('common.delete')}
                                    </Button>
                                </div>
                            </div>
                        ) : (
                            <label className="cursor-pointer space-y-4 block">
                                <div className="w-16 h-16 bg-primary-500/10 rounded-full flex items-center justify-center text-primary-500 mx-auto">
                                    <Upload size={32} />
                                </div>
                                <div>
                                    <p className="text-lg font-medium">{t('analyze.drag_drop')}</p>
                                    <p className="text-sm text-gray-500 mt-1">{t('common.file_hint')}</p>
                                </div>
                                <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
                            </label>
                        )}
                    </div>

                    <Button
                        className="w-full mt-6"
                        disabled={!selectedImage || loading}
                        isLoading={loading}
                        onClick={handleAnalyze}
                    >
                        {loading ? t('analyze.analyzing') : t('analyze.run_analysis')}
                    </Button>
                </Card>

                {/* Result Section */}
                <AnimatePresence mode="wait">
                    {result ? (
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                        >
                            <Card className="p-8 border-primary-500/30 bg-primary-500/5 h-full">
                                <div className="flex items-center space-x-2 rtl:space-x-reverse text-primary-500 mb-6">
                                    <CheckCircle2 size={24} />
                                    <h2 className="text-2xl font-bold">{t('analyze.result_title')}</h2>
                                </div>

                                <div className="space-y-6">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="bg-white/5 p-4 rounded-xl">
                                            <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">{t('analyze.plant_species')}</p>
                                            <p className="text-lg font-bold">{result.plant_name}</p>
                                        </div>
                                        <div className="bg-white/5 p-4 rounded-xl">
                                            <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">{t('analyze.confidence')}</p>
                                            <p className="text-lg font-bold text-primary-400">{(result.confidence * 100).toFixed(1)}%</p>
                                        </div>
                                    </div>

                                    <div className="bg-red-500/10 border border-red-500/20 p-6 rounded-xl">
                                        <p className="text-xs text-red-400 uppercase tracking-wider mb-2 flex items-center">
                                            <AlertCircle size={14} className="mr-1" />
                                            {t('analyze.condition')}
                                        </p>
                                        <p className="text-xl font-bold text-red-500">{result.disease_name}</p>
                                    </div>

                                    <div>
                                        <h3 className="font-bold mb-2 flex items-center">
                                            <RefreshCw size={18} className="mr-2 text-primary-500" />
                                            {t('analyze.treatment')}
                                        </h3>
                                        <p className="text-gray-400 leading-relaxed bg-white/5 p-4 rounded-xl">
                                            {result.treatment}
                                        </p>
                                    </div>

                                    <Button variant="outline" className="w-full" onClick={() => { setResult(null); setSelectedImage(null); setPreviewUrl(null); }}>
                                        {t('analyze.analyze_another')}
                                    </Button>
                                </div>
                            </Card>
                        </motion.div>
                    ) : (
                        <div className="h-full flex items-center justify-center border-2 border-dashed border-white/5 rounded-2xl p-12 text-center">
                            <div className="max-w-xs">
                                <Camera size={48} className="text-gray-700 mx-auto mb-4" />
                                <p className="text-gray-500 italic">{t('analyze.placeholder')}</p>
                            </div>
                        </div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default AnalyzePage;
