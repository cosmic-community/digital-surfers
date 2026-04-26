export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

export interface Service extends CosmicObject {
  type: 'services';
  metadata: {
    name?: string;
    description?: string;
    icon?: string;
    starting_price?: string;
    features?: string[];
  };
}

export interface Project extends CosmicObject {
  type: 'projects';
  metadata: {
    title?: string;
    client_name?: string;
    description?: string;
    category?: string;
    featured_image?: {
      url: string;
      imgix_url: string;
    };
    gallery?: Array<{
      url: string;
      imgix_url: string;
    }>;
    project_url?: string;
    related_services?: Service[];
  };
}

export interface TeamMember extends CosmicObject {
  type: 'team-members';
  metadata: {
    name?: string;
    role?: string;
    bio?: string;
    photo?: {
      url: string;
      imgix_url: string;
    };
    social_links?: {
      twitter?: string;
      linkedin?: string;
      github?: string;
      instagram?: string;
      [key: string]: string | undefined;
    };
  };
}

export interface Testimonial extends CosmicObject {
  type: 'testimonials';
  metadata: {
    client_name?: string;
    company?: string;
    quote?: string;
    photo?: {
      url: string;
      imgix_url: string;
    };
    rating?: number;
    related_project?: Project;
  };
}

export interface BlogPost extends CosmicObject {
  type: 'blog-posts';
  metadata: {
    excerpt?: string;
    content?: string;
    featured_image?: {
      url: string;
      imgix_url: string;
    };
    author?: TeamMember;
    category?: string;
    tags?: string;
    read_time?: string;
    meta_title?: string;
    meta_description?: string;
    social_teaser?: string;
  };
}

export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}