import { ImageCard } from "./ImageCard";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface Image {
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

interface ImageGridProps {
  images: Image[];
  onImageClick: (image: Image) => void;
  isLoading?: boolean;
  hasMore?: boolean;
  onLoadMore?: () => void;
}

export const ImageGrid = ({ 
  images, 
  onImageClick, 
  isLoading, 
  hasMore, 
  onLoadMore 
}: ImageGridProps) => {
  return (
    <div className="w-full">
      {images.length > 0 ? (
        <>
          <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
            {images.map((image, index) => (
              <div
                key={image.id}
                className={cn(
                  "break-inside-avoid",
                  "animate-slide-up"
                )}
                style={{ animationDelay: `${(index % 8) * 100}ms` }}
              >
                <ImageCard 
                  image={image} 
                  onClick={() => onImageClick(image)} 
                />
              </div>
            ))}
          </div>

          {/* Load More / Loading */}
          <div className="flex justify-center mt-8">
            {isLoading ? (
              <div className="flex items-center gap-2 text-muted-foreground">
                <Loader2 className="h-5 w-5 animate-spin" />
                <span>Loading beautiful images...</span>
              </div>
            ) : hasMore ? (
              <button
                onClick={onLoadMore}
                className="px-6 py-3 bg-accent hover:bg-accent/90 text-accent-foreground rounded-lg font-medium transition-smooth hover:shadow-hover"
              >
                Load More Images
              </button>
            ) : images.length > 0 ? (
              <p className="text-muted-foreground">You've reached the end of the gallery</p>
            ) : null}
          </div>
        </>
      ) : !isLoading ? (
        <div className="text-center py-12">
          <div className="max-w-md mx-auto">
            <h3 className="text-xl font-semibold text-foreground mb-2">
              No images found
            </h3>
            <p className="text-muted-foreground">
              Try searching for something else or browse our featured collections
            </p>
          </div>
        </div>
      ) : null}
    </div>
  );
};