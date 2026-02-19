import React from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, Link } from 'react-router-dom';
import { Sprout, Mail, Lock } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-hot-toast';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Card from '../../components/ui/Card';
import { useAuthStore } from '../../store/useAuthStore';
import apiClient from '../../api/apiClient';

const LoginPage: React.FC = () => {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const [loading, setLoading] = React.useState(false);
    const navigate = useNavigate();
    const setAuth = useAuthStore((state) => state.setAuth);
    const { t } = useTranslation();

    const onSubmit = async (data: any) => {
        setLoading(true);
        try {
            const formData = new FormData();
            formData.append('username', data.email);
            formData.append('password', data.password);

            const response = await apiClient.post('/auth/login/access-token', formData);
            const { access_token } = response.data;

            // Fetch user profile
            const userRes = await apiClient.get('/users/me', {
                headers: { Authorization: `Bearer ${access_token}` }
            });

            setAuth(userRes.data, access_token);
            toast.success('Successfully logged in!');
            navigate(userRes.data.role === 'admin' ? '/admin' : '/');
        } catch (error: any) {
            toast.error(error.response?.data?.detail || 'Login failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-[80vh] flex items-center justify-center px-4">
            <Card className="w-full max-w-md p-8 glass-dark shadow-2xl">
                <div className="text-center mb-10">
                    <div className="inline-flex p-3 rounded-2xl bg-primary-500/20 text-primary-500 mb-4">
                        <Sprout size={32} />
                    </div>
                    <h2 className="text-3xl font-bold">{t('auth.welcome')}</h2>
                    <p className="text-gray-400 mt-2">{t('auth.sign_in_subtitle')}</p>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div className="relative">
                        <Input
                            label={t('auth.email')}
                            type="email"
                            placeholder="name@example.com"
                            {...register('email', { required: 'Email is required' })}
                            error={errors.email?.message as string}
                            className="pl-10 rtl:pr-10 rtl:pl-4"
                        />
                        <Mail className="absolute left-3 rtl:right-3 rtl:left-auto top-[38px] text-gray-500" size={18} />
                    </div>

                    <div className="relative">
                        <Input
                            label={t('auth.password')}
                            type="password"
                            placeholder="••••••••"
                            {...register('password', { required: 'Password is required' })}
                            error={errors.password?.message as string}
                            className="pl-10 rtl:pr-10 rtl:pl-4"
                        />
                        <Lock className="absolute left-3 rtl:right-3 rtl:left-auto top-[38px] text-gray-500" size={18} />
                    </div>

                    <div className="flex items-center justify-between text-sm">
                        <label className="flex items-center text-gray-400 cursor-pointer">
                            <input type="checkbox" className="mr-2 accent-primary-500" />
                            {t('auth.remember_me')}
                        </label>
                        <Link to="#" className="text-primary-500 hover:text-primary-400 transition-colors">
                            {t('auth.forgot_password')}
                        </Link>
                    </div>

                    <Button type="submit" className="w-full" isLoading={loading}>
                        {t('auth.sign_in')}
                    </Button>
                </form>

                <p className="text-center text-gray-400 text-sm mt-8">
                    {t('auth.no_account')}{' '}
                    <Link to="#" className="text-primary-500 hover:text-primary-400 font-medium">
                        {t('auth.register')}
                    </Link>
                </p>
            </Card>
        </div>
    );
};

export default LoginPage;
