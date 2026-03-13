export interface Service {
  id: string;
  title: string;
  slug: string;
  description: string;
  longDescription: string;
  icon: string;
  image: string;
  features: string[];
}

export interface Location {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  neighborhoods: string[];
}

export interface Lead {
  name: string;
  email: string;
  phone: string;
  service: string;
  location: string;
  message: string;
}
