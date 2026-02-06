import { type PhotoMeta } from '../backend';

interface GalleryGridProps {
  photos: PhotoMeta[];
  onImageClick: (url: string) => void;
}

export default function GalleryGrid({ photos, onImageClick }: GalleryGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {photos.map((photo) => {
        const imageUrl = photo.blob.getDirectURL();
        
        return (
          <div
            key={photo.id}
            className="group relative aspect-square overflow-hidden rounded-lg bg-muted cursor-pointer border border-border hover:border-accent transition-all"
            onClick={() => onImageClick(imageUrl)}
          >
            <img
              src={imageUrl}
              alt={`Gallery image ${photo.id}`}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
              <p className="text-sm text-foreground">Click to view larger</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
