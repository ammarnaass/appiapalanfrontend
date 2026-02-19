import React from 'react';
import { useQuery } from '@tanstack/react-query';
import {
    Users,
    Leaf,
    Bug,
    Activity,
    ArrowUpRight,
    ArrowDownRight,
    TrendingUp
} from 'lucide-react';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell
} from 'recharts';
import { useTranslation } from 'react-i18next';
import apiClient from '../../api/apiClient';
import Card from '../../components/ui/Card';

const DashboardOverview: React.FC = () => {
    const { t } = useTranslation();
    const { data: stats } = useQuery({
        queryKey: ['admin-stats'],
        queryFn: async () => {
            const [users, plants, diseases, subs] = await Promise.all([
                apiClient.get('/users'),
                apiClient.get('/agri/plants'),
                apiClient.get('/agri/diseases'),
                apiClient.get('/admin/subscriptions'),
            ]);

            const totalRevenue = subs.data.reduce((acc: number, s: any) => {
                const prices = { 'Basic': 0, 'Pro': 29, 'Enterprise': 199 };
                return acc + (prices[s.plan as keyof typeof prices] || 0);
            }, 0);

            return {
                users: users.data.length,
                plants: plants.data.length,
                diseases: diseases.data.length,
                revenue: totalRevenue,
                predictions: 1240 // Sum of activity would be better but keeping simple for now
            };
        }
    });

    const chartData = [
        { name: 'Mon', value: 400 },
        { name: 'Tue', value: 300 },
        { name: 'Wed', value: 600 },
        { name: 'Thu', value: 800 },
        { name: 'Fri', value: 500 },
        { name: 'Sat', value: 900 },
        { name: 'Sun', value: 1100 },
    ];

    const pieData = [
        { name: t('admin.dashboard.healthy'), value: 45 },
        { name: t('admin.dashboard.infected'), value: 35 },
        { name: t('admin.dashboard.unknown'), value: 20 },
    ];

    const COLORS = ['#22c55e', '#ef4444', '#64748b'];

    const StatCard = ({ title, value, icon: Icon, trend, color }: any) => (
        <Card className="p-6">
            <div className="flex justify-between items-start mb-4">
                <div className={`p-3 rounded-xl ${color} bg-opacity-10 text-opacity-100`}>
                    <Icon size={24} className={color.replace('bg-', 'text-')} />
                </div>
                {trend && (
                    <div className={`flex items-center text-xs font-bold ${trend > 0 ? 'text-green-500' : 'text-red-500'}`}>
                        {trend > 0 ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                        {Math.abs(trend)}%
                    </div>
                )}
            </div>
            <p className="text-gray-500 text-sm font-medium">{title}</p>
            <h3 className="text-3xl font-bold mt-1">{value || '0'}</h3>
        </Card>
    );

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold mb-2">{t('admin.dashboard.title')}</h1>
                <p className="text-gray-500">{t('admin.dashboard.subtitle')}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title={t('admin.dashboard.total_users')} value={stats?.users} icon={Users} trend={12} color="bg-blue-500" />
                <StatCard title={t('admin.dashboard.plant_species')} value={stats?.plants} icon={Leaf} trend={5} color="bg-primary-500" />
                <StatCard title={t('admin.dashboard.disease_catalog')} value={stats?.diseases} icon={Bug} trend={-2} color="bg-red-500" />
                <StatCard title={t('admin.subscriptions.revenue')} value={`$${stats?.revenue}`} icon={Activity} trend={24} color="bg-purple-500" />
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
                <Card className="lg:col-span-2 p-6">
                    <div className="flex items-center justify-between mb-8">
                        <h3 className="text-lg font-bold flex items-center">
                            <TrendingUp size={20} className="mr-2 text-primary-500 rtl:ml-2 rtl:mr-0" />
                            {t('admin.dashboard.prediction_activity')}
                        </h3>
                        {/* Dropdown could be translated later */}
                        <select className="bg-white/5 border border-white/10 rounded-lg px-2 py-1 text-xs outline-none">
                            <option>{t('admin.dashboard.last_7_days')}</option>
                            <option>{t('admin.dashboard.last_30_days')}</option>
                        </select>
                    </div>
                    <div className="h-80 w-full" dir="ltr">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={chartData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                                <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px' }}
                                    itemStyle={{ color: '#22c55e' }}
                                />
                                <Line type="monotone" dataKey="value" stroke="#22c55e" strokeWidth={3} dot={{ fill: '#22c55e' }} activeDot={{ r: 6 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </Card>

                <Card className="p-6">
                    <h3 className="text-lg font-bold mb-8">{t('admin.dashboard.health_distribution')}</h3>
                    <div className="h-64 w-full" dir="ltr">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={pieData}
                                    cx="50%"
                                    cy="50%"
                                    outerRadius={80}
                                    fill="#8884d8"
                                    dataKey="value"
                                    label={({ name, percent }) => `${name} ${(percent ? percent * 100 : 0).toFixed(0)}%`}
                                >
                                    {pieData.map((_, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="space-y-3 mt-4">
                        {pieData.map((entry, index) => (
                            <div key={entry.name} className="flex items-center justify-between text-sm">
                                <div className="flex items-center">
                                    <div className="w-3 h-3 rounded-full mr-2 rtl:ml-2 rtl:mr-0" style={{ backgroundColor: COLORS[index] }}></div>
                                    <span className="text-gray-400">{entry.name}</span>
                                </div>
                                <span className="font-bold">{entry.value}%</span>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default DashboardOverview;
