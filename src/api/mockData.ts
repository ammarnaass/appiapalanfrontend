import type { User, Plant, Disease, AIProvider } from '../types';

export const mockUsers: User[] = [
    {
        id: '1',
        email: 'admin@plantguard.com',
        full_name: 'Admin User',
        is_active: true,
        is_superuser: true,
        role: 'admin'
    },
    {
        id: '2',
        email: 'user@plantguard.com',
        full_name: 'Regular User',
        is_active: true,
        is_superuser: false,
        role: 'user'
    }
];

export const mockPlants: Plant[] = [
    {
        id: '1',
        name: 'Tomato',
        scientific_name: 'Solanum lycopersicum',
        description: 'The tomato is the edible berry of the plant Solanum lycopersicum, commonly known as the tomato plant.',
        image_url: 'https://images.unsplash.com/photo-1592841200221-a6898f307baa?auto=format&fit=crop&q=80&w=1000'
    },
    {
        id: '2',
        name: 'Potato',
        scientific_name: 'Solanum tuberosum',
        description: 'The potato is a starchy root vegetable native to the Americas that is consumed as a staple food in many parts of the world.',
        image_url: 'https://images.unsplash.com/photo-1518977676605-dc56fe611179?auto=format&fit=crop&q=80&w=1000'
    },
    {
        id: '3',
        name: 'Corn',
        scientific_name: 'Zea mays',
        description: 'Maize, also known as corn, is a cereal grain first domesticated by indigenous peoples in southern Mexico about 10,000 years ago.',
        image_url: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&q=80&w=1000'
    }
];

export const mockDiseases: Disease[] = [
    {
        id: '1',
        name: 'Tomato Late Blight',
        description: 'Late blight is a potentially devastating disease of tomato and potato, caused by the oomycete pathogen Phytophthora infestans.',
        symptoms: 'Large, dark-brown blotches on leaves with grayish mold on the underside; firm, dark-brown, decay on stems and fruit.',
        treatment: 'Apply fungicides containing copper or chlorothalonil. Remove and destroy infected plants immediately.',
        plant_id: '1', // Tomato
        image_url: 'https://images.unsplash.com/photo-1592841200221-a6898f307baa?auto=format&fit=crop&q=80&w=1000',
        author: 'Dr. Sarah Green',
        publish_date: '2024-03-15',
        read_time: '5 min',
        content: '## Understanding Late Blight\n\nLate blight is one of the most destructive diseases of tomatoes worldwide. It is caused by the water mold *Phytophthora infestans*. Under favorable conditions, it can destroy an entire patch within days.\n\n### Identification\nLook for water-soaked spots on leaves that quickly enlarge into dark, greasy-looking blotches. In humid weather, a white downy growth may appear on the undersides of leaves.\n\n### Management Strategies\n1. **Resistant Varieties:** Plant cultivars with known resistance.\n2. **Sanitation:** Remove volunteer plants and debris.\n3. **Fungicides:** Regular application during high-risk periods.'
    },
    {
        id: '2',
        name: 'Potato Early Blight',
        description: 'Early blight of potato is caused by the fungus Alternaria solani. It is a common disease found in most potato growing regions.',
        symptoms: 'Brown to black spots on lower leaves with concentric rings (target board effect). Leaves may turn yellow and drop excessively.',
        treatment: 'Improve air circulation, use drip irrigation, and apply fungicides such as azoxystrobin or mancozeb.',
        plant_id: '2', // Potato
        image_url: 'https://images.unsplash.com/photo-1518977676605-dc56fe611179?auto=format&fit=crop&q=80&w=1000',
        author: 'John Miller, Agronomist',
        publish_date: '2024-02-10',
        read_time: '4 min',
        content: '## Early Blight: A Growing Concern\n\nEarly blight is a common foliage disease of potatoes that can cause significant yield loss if left unchecked. Unlike Late Blight, it typically starts on older leaves first.\n\n### Symptoms and Development\nThe disease is characterized by dark, circular spots with concentric rings, often called "target spots". As these spots merge, the leaf tissue dies, reducing the plant\'s ability to photosynthesize.'
    }
];

export const mockAIProviders: AIProvider[] = [
    {
        id: '1',
        name: 'AppiaPalan Core',
        base_url: 'https://api.appiapalan.com/v1',
        is_active: true
    },
    {
        id: '2',
        name: 'TensorFlow Edge',
        base_url: 'https://edge-ai.plantguard.com',
        is_active: false
    }
];

export const mockAnalysisResult = {
    plant_name: 'Tomato',
    disease_name: 'Late Blight',
    confidence: 0.965,
    treatment: 'Fungicides containing copper or chlorothalonil are effective. Remove infected leaves immediately to prevent spread.',
    image_url: ''
};
