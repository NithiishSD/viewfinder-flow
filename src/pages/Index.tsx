import { useState, useEffect } from "react";
import { toast } from "sonner";
import { SearchBar } from "@/components/SearchBar";
import { ImageGrid } from "@/components/ImageGrid";
import { ImageModal } from "@/components/ImageModal";
import { unsplashApi, UnsplashImage } from "@/services/unsplashApi";
import { Camera } from "lucide-react";

const Index = () => {
  const [images, setImages] = useState<UnsplashImage[]>([]);
  const [selectedImage, setSelectedImage] = useState<UnsplashImage | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [currentQuery, setCurrentQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [totalPages, setTotalPages] = useState(0);

  // Load featured images on mount
  useEffect(() => {
    loadFeaturedImages();
  }, []);

  const loadFeaturedImages = async () => {
    try {
      setIsLoading(true);
      // For demo purposes, we'll show a message about API key
      toast.error("Please add your Unsplash API key in src/services/unsplashApi.ts");
      setImages([]);
    } catch (error) {
      console.error("Error loading featured images:", error);
      toast.error("Failed to load images. Please check your API key.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = async (query: string) => {
    try {
      setIsLoading(true);
      setCurrentQuery(query);
      setCurrentPage(1);
      
      const response = await unsplashApi.searchPhotos(query, 1, 30);
      setImages(response.results);
      setTotalPages(response.total_pages);
      setHasMore(response.total_pages > 1);
      
      if (response.results.length === 0) {
        toast.info(`No images found for "${query}"`);
      }
    } catch (error) {
      console.error("Error searching images:", error);
      toast.error("Failed to search images. Please check your API key.");
      setImages([]);
    } finally {
      setIsLoading(false);
    }
  };

  const loadMoreImages = async () => {
    if (!hasMore || isLoading) return;

    try {
      setIsLoading(true);
      const nextPage = currentPage + 1;
      
      let newImages: UnsplashImage[];
      if (currentQuery) {
        const response = await unsplashApi.searchPhotos(currentQuery, nextPage, 30);
        newImages = response.results;
      } else {
        newImages = await unsplashApi.getFeaturedPhotos(nextPage, 30);
      }
      
      setImages(prev => [...prev, ...newImages]);
      setCurrentPage(nextPage);
      setHasMore(nextPage < totalPages);
    } catch (error) {
      console.error("Error loading more images:", error);
      toast.error("Failed to load more images");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-accent/10 rounded-full">
                <Camera className="h-8 w-8 text-accent" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-foreground">Gallery</h1>
                <p className="text-muted-foreground">Discover beautiful photography</p>
              </div>
            </div>
            <SearchBar onSearch={handleSearch} isLoading={isLoading} />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {!currentQuery && images.length === 0 && !isLoading && (
          <div className="text-center py-16">
            <div className="max-w-2xl mx-auto">
              <h2 className="text-2xl font-semibold text-foreground mb-4">
                Welcome to Gallery
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Search for stunning images from Unsplash's vast collection of high-quality photography.
              </p>
              <div className="bg-accent/5 border border-accent/20 rounded-lg p-6">
                <h3 className="font-semibold text-accent mb-2">Getting Started</h3>
                <p className="text-sm text-muted-foreground">
                  To use this gallery, you'll need to add your Unsplash API key in the 
                  <code className="mx-1 px-2 py-1 bg-muted rounded text-xs">src/services/unsplashApi.ts</code> 
                  file. Get your free API key at{" "}
                  <a 
                    href="https://unsplash.com/developers" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-accent hover:underline"
                  >
                    unsplash.com/developers
                  </a>
                </p>
              </div>
            </div>
          </div>
        )}

        <ImageGrid
          images={images}
          onImageClick={setSelectedImage}
          isLoading={isLoading}
          hasMore={hasMore}
          onLoadMore={loadMoreImages}
        />
      </main>

      {/* Image Modal */}
      <ImageModal
        image={selectedImage}
        isOpen={!!selectedImage}
        onClose={() => setSelectedImage(null)}
      />
    </div>
  );
};

export default Index;
