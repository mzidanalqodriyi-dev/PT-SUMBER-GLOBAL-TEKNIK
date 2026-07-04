export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string; // Dipakai untuk mencari ikon Lucide secara dinamis
  details: string[];
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  image: string;
  client: string;
  date: string;
  description: string;
  results: string[];
}

export interface Advantage {
  id: string;
  title: string;
  description: string;
  iconName: string;
}
