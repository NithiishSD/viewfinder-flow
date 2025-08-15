import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { X, Download, Heart, Calendar, Camera } from "lucide-react";

interface ImageModalProps {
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
    created_at: string;
    exif?: {
      make?: string;
      model?: string;
      focal_length?: string;
      aperture?: string;
      iso?: number;
    };
  } | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ImageModal = ({ image, isOpen, onClose }: ImageModalProps) => {
  if (!image) return null;

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = image.urls.full;
    link.download = `unsplash-${image.id}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[90vh] p-0 border-0 bg-transparent shadow-modal">
        <div className="relative bg-card rounded-lg overflow-hidden animate-fade-in">
          {/* Header */}
          <div className="absolute top-0 left-0 right-0 z-10 bg-gradient-to-b from-gallery-backdrop/50 to-transparent p-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <img
                  src={image.user.profile_image.small}
                  alt={image.user.name}
                  className="w-10 h-10 rounded-full border-2 border-gallery-hover/20"
                />
                <div>
                  <h3 className="text-gallery-hover font-semibold">{image.user.name}</h3>
                  <p className="text-gallery-hover/70 text-sm">@{image.user.username}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={handleDownload}
                  className="bg-gallery-hover/90 hover:bg-gallery-hover backdrop-blur-sm"
                >
                  <Download className="h-4 w-4 mr-1" />
                  Download
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={onClose}
                  className="bg-gallery-hover/90 hover:bg-gallery-hover backdrop-blur-sm"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <img
              src={image.urls.regular}
              alt={image.alt_description || `Photo by ${image.user.name}`}
              className="w-full h-auto max-h-[70vh] object-contain"
            />
          </div>

          {/* Footer with details */}
          <div className="p-6 bg-card border-t border-border">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <h4 className="font-semibold text-foreground mb-2">Stats</h4>
                <div className="space-y-1 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Heart className="h-4 w-4" />
                    <span>{image.likes} likes</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Download className="h-4 w-4" />
                    <span>{image.downloads || 0} downloads</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    <span>{formatDate(image.created_at)}</span>
                  </div>
                </div>
              </div>

              {image.exif && (
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Camera Info</h4>
                  <div className="space-y-1 text-sm text-muted-foreground">
                    {image.exif.make && (
                      <div className="flex items-center gap-2">
                        <Camera className="h-4 w-4" />
                        <span>{image.exif.make} {image.exif.model}</span>
                      </div>
                    )}
                    {image.exif.focal_length && (
                      <div>Focal Length: {image.exif.focal_length}</div>
                    )}
                    {image.exif.aperture && (
                      <div>Aperture: f/{image.exif.aperture}</div>
                    )}
                    {image.exif.iso && (
                      <div>ISO: {image.exif.iso}</div>
                    )}
                  </div>
                </div>
              )}

              <div>
                <h4 className="font-semibold text-foreground mb-2">Description</h4>
                <p className="text-sm text-muted-foreground">
                  {image.alt_description || "No description available"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};