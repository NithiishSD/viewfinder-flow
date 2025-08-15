import { useState } from "react";
import { Heart, Download, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ImageCardProps {
  image: {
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
  };
  onClick: () => void;
}

export const ImageCard = ({ image, onClick }: ImageCardProps) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleDownload = (e: React.MouseEvent) => {
    e.stopPropagation();
    const link = document.createElement('a');
    link.href = image.urls.full;
    link.download = `unsplash-${image.id}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div 
      className={cn(
        "group relative cursor-pointer overflow-hidden rounded-lg bg-card shadow-card transition-all duration-300",
        "hover:shadow-hover hover:-translate-y-1",
        isLoaded && "animate-fade-in"
      )}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative">
        <img
          src={image.urls.small}
          alt={image.alt_description || `Photo by ${image.user.name}`}
          className={cn(
            "w-full h-auto object-cover transition-all duration-500",
            "group-hover:scale-105",
            !isLoaded && "opacity-0"
          )}
          onLoad={() => setIsLoaded(true)}
          loading="lazy"
        />
        
        {/* Overlay */}
        <div className={cn(
          "absolute inset-0 bg-gradient-overlay opacity-0 transition-opacity duration-300",
          isHovered && "opacity-100"
        )}>
          {/* Actions */}
          <div className="absolute top-3 right-3 flex gap-2">
            <Button
              size="sm"
              variant="secondary"
              className="bg-gallery-hover/90 hover:bg-gallery-hover backdrop-blur-sm"
              onClick={handleDownload}
            >
              <Download className="h-4 w-4" />
            </Button>
          </div>

          {/* Stats */}
          <div className="absolute bottom-3 left-3 right-3">
            <div className="flex items-center gap-3 text-gallery-hover text-sm">
              <div className="flex items-center gap-1">
                <Heart className="h-4 w-4" />
                <span>{image.likes}</span>
              </div>
              <div className="flex items-center gap-1">
                <Eye className="h-4 w-4" />
                <span>{image.downloads || 0}</span>
              </div>
            </div>
            
            {/* User */}
            <div className="flex items-center gap-2 mt-2">
              <img
                src={image.user.profile_image.small}
                alt={image.user.name}
                className="w-6 h-6 rounded-full border border-gallery-hover/20"
              />
              <span className="text-gallery-hover text-sm font-medium truncate">
                {image.user.name}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};