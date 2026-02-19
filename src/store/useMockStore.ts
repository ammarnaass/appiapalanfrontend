import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, Plant, Disease, AIProvider } from '../types';
import { mockUsers, mockPlants, mockDiseases, mockAIProviders } from '../api/mockData';

export interface Subscription {
    id: string;
    user_email: string;
    plan: 'Basic' | 'Pro' | 'Enterprise';
    status: 'Active' | 'Expired' | 'Pending';
    renewal_date: string;
}

interface MockState {
    users: User[];
    plants: Plant[];
    diseases: Disease[];
    providers: AIProvider[];
    subscriptions: Subscription[];

    // Actions
    addPlant: (plant: Omit<Plant, 'id'>) => void;
    updatePlant: (plant: Plant) => void;
    deletePlant: (id: string) => void;

    addDisease: (disease: Omit<Disease, 'id'>) => void;
    updateDisease: (disease: Disease) => void;
    deleteDisease: (id: string) => void;

    updateSubscription: (sub: Subscription) => void;
}

const mockSubscriptions: Subscription[] = [
    { id: '1', user_email: 'user@plantguard.com', plan: 'Pro', status: 'Active', renewal_date: '2026-12-31' },
    { id: '2', user_email: 'farmer@example.com', plan: 'Basic', status: 'Expired', renewal_date: '2025-01-15' },
    { id: '3', user_email: 'enterprise@agricorp.com', plan: 'Enterprise', status: 'Active', renewal_date: '2027-06-30' },
];

export const useMockStore = create<MockState>()(
    persist(
        (set) => ({
            users: mockUsers,
            plants: mockPlants,
            diseases: mockDiseases,
            providers: mockAIProviders,
            subscriptions: mockSubscriptions,

            addPlant: (plant) => set((state) => ({
                plants: [...state.plants, { ...plant, id: Math.random().toString(36).substr(2, 9) }]
            })),
            updatePlant: (updatedPlant) => set((state) => ({
                plants: state.plants.map(p => p.id === updatedPlant.id ? updatedPlant : p)
            })),
            deletePlant: (id) => set((state) => ({
                plants: state.plants.filter(p => p.id !== id)
            })),

            addDisease: (disease) => set((state) => ({
                diseases: [...state.diseases, { ...disease, id: Math.random().toString(36).substr(2, 9) }]
            })),
            updateDisease: (updatedDisease) => set((state) => ({
                diseases: state.diseases.map(d => d.id === updatedDisease.id ? updatedDisease : d)
            })),
            deleteDisease: (id) => set((state) => ({
                diseases: state.diseases.filter(d => d.id !== id)
            })),

            updateSubscription: (updatedSub) => set((state) => ({
                subscriptions: state.subscriptions.map(s => s.id === updatedSub.id ? updatedSub : s)
            })),
        }),
        {
            name: 'plant-guard-mock-storage',
        }
    )
);
