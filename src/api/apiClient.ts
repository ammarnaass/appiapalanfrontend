import axios from 'axios';
import { useAuthStore } from '../store/useAuthStore';

const apiClient = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1',
    headers: {
        'Content-Type': 'application/json',
    },
});

// Mock API Logic
const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true';

if (USE_MOCK) {
    console.warn('⚠️ USING MOCK API - Backend requests are intercepted');

    // Lazy import mock data to avoid bundling unless needed (though dynamic import might be complex here, using static for now)
    // For simplicity in this dev phase, we'll assume the mockData is bundled or we handle it in the interceptor
}

import { mockAnalysisResult } from './mockData';
import { useMockStore } from '../store/useMockStore';

apiClient.interceptors.request.use(
    async (config: any) => {
        const token = useAuthStore.getState().token;
        if (token && config.headers) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        if (USE_MOCK) {
            // Simulate network delay
            await new Promise(resolve => setTimeout(resolve, 600));
            const mockState = useMockStore.getState();

            // -- Auth Routes --
            if (config.url === '/auth/login/access-token') {
                throw {
                    response: {
                        status: 200,
                        data: {
                            access_token: 'mock-jwt-token-12345',
                            token_type: 'bearer',
                        }
                    }
                };
            }

            // -- Resource Routes (GET) --
            if (config.method === 'get') {
                if (config.url === '/agri/plants') {
                    throw { response: { status: 200, data: mockState.plants } };
                }
                if (config.url === '/agri/diseases') {
                    throw { response: { status: 200, data: mockState.diseases } };
                }
                if (config.url === '/admin/subscriptions') {
                    throw { response: { status: 200, data: mockState.subscriptions } };
                }
                if (config.url === '/users') {
                    throw { response: { status: 200, data: mockState.users } };
                }
                if (config.url === '/users/me') {
                    throw { response: { status: 200, data: mockState.users[0] } };
                }
                if (config.url === '/ai') {
                    throw { response: { status: 200, data: mockState.providers } };
                }
            }

            // -- Plant CRUD (POST/PUT/DELETE) --
            if (config.url?.startsWith('/agri/plants')) {
                if (config.method === 'post') {
                    mockState.addPlant(config.data);
                    throw { response: { status: 201, data: { message: 'Created' } } };
                }
                if (config.method === 'put') {
                    mockState.updatePlant(config.data);
                    throw { response: { status: 200, data: { message: 'Updated' } } };
                }
                if (config.method === 'delete') {
                    const id = config.url.split('/').pop();
                    if (id) mockState.deletePlant(id);
                    throw { response: { status: 200, data: { message: 'Deleted' } } };
                }
            }

            // -- Disease CRUD (POST/PUT/DELETE) --
            if (config.url?.startsWith('/agri/diseases')) {
                if (config.method === 'post') {
                    mockState.addDisease(config.data);
                    throw { response: { status: 201, data: { message: 'Created' } } };
                }
                if (config.method === 'put') {
                    mockState.updateDisease(config.data);
                    throw { response: { status: 200, data: { message: 'Updated' } } };
                }
                if (config.method === 'delete') {
                    const id = config.url.split('/').pop();
                    if (id) mockState.deleteDisease(id);
                    throw { response: { status: 200, data: { message: 'Deleted' } } };
                }
            }

            // -- AI Analysis --
            if (config.method === 'post' && config.url === '/ai/analyze-image') {
                throw { response: { status: 200, data: mockAnalysisResult } };
            }

            // -- Generic Delete --
            if (config.method === 'delete') {
                throw { response: { status: 200, data: { message: 'Deleted successfully (Mock)' } } };
            }
        }

        return config;
    },
    (error: any) => Promise.reject(error)
);

apiClient.interceptors.response.use(
    (response: any) => response,
    (error: any) => {
        // Handle Mock "Success" errors (since we throw objects to bypass actual network request)
        if (USE_MOCK && error.response && error.response.status === 200) {
            return Promise.resolve(error.response);
        }

        if (error.response?.status === 401) {
            useAuthStore.getState().logout();
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

export default apiClient;
