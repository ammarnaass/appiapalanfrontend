import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ShieldCheck, Zap, BarChart3, ArrowRight, Sprout } from 'lucide-react';
import Button from '../../components/ui/Button';
import { motion } from 'framer-motion';

const HomePage: React.FC = () => {
    const navigate = useNavigate();
    const { t } = useTranslation();

    return (
        <div className="relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-primary-500/10 blur-[120px] rounded-full -z-10"></div>

            <section className="container mx-auto px-4 pt-20 pb-32">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center max-w-4xl mx-auto"
                >
                    <div className="inline-flex items-center space-x-2 rtl:space-x-reverse bg-primary-500/10 border border-primary-500/20 px-4 py-2 rounded-full text-primary-400 font-medium mb-8">
                        <ShieldCheck size={18} />
                        <span>PlantGuard AI</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-white to-primary-400 bg-clip-text text-transparent leading-tight">
                        {t('home.hero_title')}
                    </h1>

                    <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
                        {t('home.hero_subtitle')}
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4 rtl:sm:space-x-reverse">
                        <Button size="lg" onClick={() => navigate('/analyze')} className="w-full sm:w-auto">
                            {t('home.cta_analyze')}
                            <ArrowRight size={20} className="ml-2 rtl:mr-2 rtl:ml-0" />
                        </Button>
                        <Button size="lg" variant="outline" onClick={() => navigate('/diseases')} className="w-full sm:w-auto">
                            {t('home.cta_browse')}
                        </Button>
                    </div>
                </motion.div>

                {/* Features Preview */}
                <div className="grid md:grid-cols-3 gap-8 mt-32">
                    {[
                        { icon: Zap, title: t('home.feature_instant'), desc: t('home.feature_instant_desc') },
                        { icon: BarChart3, title: t('home.feature_deep'), desc: t('home.feature_deep_desc') },
                        { icon: Sprout, title: t('home.feature_treatment'), desc: t('home.feature_treatment_desc') }
                    ].map((feature, i) => (
                        <motion.div
                            key={i}
                            whileHover={{ y: -5 }}
                            className="p-8 rounded-2xl border border-white/5 bg-white/5 hover:bg-white/10 transition-all"
                        >
                            <div className="w-12 h-12 bg-primary-500/20 rounded-xl flex items-center justify-center text-primary-500 mb-6 font-bold">
                                <feature.icon size={24} />
                            </div>
                            <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                            <p className="text-gray-400">{feature.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default HomePage;
