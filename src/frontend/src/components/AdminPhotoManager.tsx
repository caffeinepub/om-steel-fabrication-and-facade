import { useState } from 'react';
import { X, Trash2, Upload as UploadIcon } from 'lucide-react';
import { useGetAllPhotos, useDeletePhoto } from '../hooks/useQueries';
import PhotoUploader from './PhotoUploader';

interface AdminPhotoManagerProps {
  onClose: () => void;
}

export default function AdminPhotoManager({ onClose }: AdminPhotoManagerProps) {
  const { data: photos = [], isLoading } = useGetAllPhotos();
  const deletePhotoMutation = useDeletePhoto();
  const [showUploader, setShowUploader] = useState(false);

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this photo?')) {
      try {
        await deletePhotoMutation.mutateAsync(id);
      } catch (error) {
        console.error('Failed to delete photo:', error);
        alert('Failed to delete photo. Please try again.');
      }
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-bold">Manage Gallery</h3>
        <button
          onClick={onClose}
          className="p-2 hover:bg-accent/10 rounded-lg transition-colors"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="mb-6">
        <button
          onClick={() => setShowUploader(!showUploader)}
          className="flex items-center gap-2 px-4 py-2 bg-accent text-accent-foreground rounded-md font-medium hover:bg-accent/90 transition-colors"
        >
          <UploadIcon className="h-4 w-4" />
          {showUploader ? 'Hide Uploader' : 'Upload New Photo'}
        </button>
      </div>

      {showUploader && (
        <div className="mb-8">
          <PhotoUploader onUploadComplete={() => setShowUploader(false)} />
        </div>
      )}

      <div className="space-y-4">
        <h4 className="text-lg font-semibold">Current Photos ({photos.length})</h4>
        
        {isLoading ? (
          <div className="text-center py-8">
            <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-accent border-r-transparent"></div>
          </div>
        ) : photos.length === 0 ? (
          <p className="text-muted-foreground py-8 text-center">No photos uploaded yet.</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {photos.map((photo) => {
              const imageUrl = photo.blob.getDirectURL();
              
              return (
                <div key={photo.id} className="relative group">
                  <img
                    src={imageUrl}
                    alt={`Photo ${photo.id}`}
                    className="w-full aspect-square object-cover rounded-lg border border-border"
                  />
                  <button
                    onClick={() => handleDelete(photo.id)}
                    disabled={deletePhotoMutation.isPending}
                    className="absolute top-2 right-2 p-2 bg-destructive text-destructive-foreground rounded-md opacity-0 group-hover:opacity-100 transition-opacity disabled:opacity-50"
                    aria-label="Delete photo"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
