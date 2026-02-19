export interface User {
  id: string;
  email: string;
  full_name?: string;
  is_active: boolean;
  is_superuser: boolean;
  role: 'admin' | 'user';
}

export interface Plant {
  id: string;
  name: string;
  description?: string;
  image_url?: string;
  scientific_name?: string;
}

export interface Disease {
  id: string;
  name: string;
  description: string;
  symptoms: string;
  treatment: string;
  plant_id: string;
  image_url?: string;
  author?: string;
  publish_date?: string;
  read_time?: string;
  content?: string; // Markdown or long text
}

export interface PredictionResult {
  plant_name: string;
  disease_name: string;
  confidence: number;
  treatment: string;
  image_url: string;
}

export interface AIProvider {
  id: string;
  name: string;
  base_url: string;
  api_key?: string;
  is_active: boolean;
}
