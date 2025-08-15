// Unsplash API service
const UNSPLASH_ACCESS_KEY = "YOUR_UNSPLASH_ACCESS_KEY"; // Replace with your actual API key
const BASE_URL = "https://api.unsplash.com";

export interface UnsplashImage {
  id: string;
  urls: {
    small: string;
    regular: string;
    full: string;
  };
  alt_description: string | null;
  user: {
    name: string;
    username: string;
    profile_image: {
      small: string;
    };
  };
  likes: number;
  downloads: number;
  created_at: string;
  exif?: {
    make?: string;
    model?: string;
    focal_length?: string;
    aperture?: string;
    iso?: number;
  };
}

export interface UnsplashResponse {
  results: UnsplashImage[];
  total: number;
  total_pages: number;
}

class UnsplashApi {
  private accessKey: string;

  constructor(accessKey: string) {
    this.accessKey = accessKey;
  }

  private async makeRequest(endpoint: string): Promise<any> {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      headers: {
        Authorization: `Client-ID ${this.accessKey}`,
      },
    });

    if (!response.ok) {
      throw new Error(`Unsplash API error: ${response.status}`);
    }

    return response.json();
  }

  async searchPhotos(query: string, page = 1, perPage = 30): Promise<UnsplashResponse> {
    const endpoint = `/search/photos?query=${encodeURIComponent(query)}&page=${page}&per_page=${perPage}&order_by=relevant`;
    return this.makeRequest(endpoint);
  }

  async getFeaturedPhotos(page = 1, perPage = 30): Promise<UnsplashImage[]> {
    const endpoint = `/photos?page=${page}&per_page=${perPage}&order_by=popular`;
    return this.makeRequest(endpoint);
  }

  async getPhoto(id: string): Promise<UnsplashImage> {
    const endpoint = `/photos/${id}`;
    return this.makeRequest(endpoint);
  }
}

export const unsplashApi = new UnsplashApi(UNSPLASH_ACCESS_KEY);