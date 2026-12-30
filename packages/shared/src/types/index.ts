export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  timestamp?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  description: string;
  content?: string | null;
  icon?: string | null;
  imageUrl?: string | null;
  sortOrder: number;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  clientName?: string | null;
  description: string;
  content?: string | null;
  thumbnail?: string | null;
  technologies: string[];
  projectUrl?: string | null;
  featured: boolean;
}

export interface ProductItem {
  id: string;
  slug: string;
  name: string;
  description: string;
  logoUrl?: string | null;
  websiteUrl?: string | null;
}

export interface TeamMemberItem {
  id: string;
  fullName: string;
  position: string;
  biography?: string | null;
  photoUrl?: string | null;
  linkedinUrl?: string | null;
}

export interface BlogPostItem {
  id: string;
  slug: string;
  title: string;
  excerpt?: string | null;
  content: string;
  coverImage?: string | null;
  publishedAt?: string | null;
  categoryName?: string | null;
}

export interface CareerItem {
  id: string;
  slug: string;
  title: string;
  department: string;
  description: string;
  location?: string | null;
}
