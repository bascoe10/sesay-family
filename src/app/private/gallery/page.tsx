"use client";

import { useState, useEffect, useCallback } from "react";
import { collection, getDocs, addDoc, Timestamp } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL, listAll } from "firebase/storage";
import { db, storage, ensureAnonymousAuth } from "@/lib/firebase";
import { PageHeader } from "@/components/shared/page-header";
import { Camera, Upload, ArrowLeft, X, Plus, Image as ImageIcon } from "lucide-react";

interface Album {
  id: string;
  title: string;
  description?: string;
  coverUrl?: string;
  createdAt: Date;
}

interface Photo {
  url: string;
  name: string;
}

export default function GalleryPage() {
  const [albums, setAlbums] = useState<Album[]>([]);
  const [selectedAlbum, setSelectedAlbum] = useState<Album | null>(null);
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [lightboxPhoto, setLightboxPhoto] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [showCreateAlbum, setShowCreateAlbum] = useState(false);
  const [newAlbumTitle, setNewAlbumTitle] = useState("");

  const loadAlbums = useCallback(async () => {
    try {
      await ensureAnonymousAuth();
      const snapshot = await getDocs(collection(db, "albums"));
      const albumList = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data().createdAt?.toDate() || new Date(),
      })) as Album[];
      setAlbums(albumList.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime()));
    } catch (err) {
      console.error("Failed to load albums:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadAlbums(); }, [loadAlbums]);

  const loadPhotos = async (album: Album) => {
    setSelectedAlbum(album);
    setPhotos([]);
    try {
      const listRef = ref(storage, `albums/${album.id}`);
      const result = await listAll(listRef);
      const urls = await Promise.all(
        result.items.map(async (item) => ({
          url: await getDownloadURL(item),
          name: item.name,
        }))
      );
      setPhotos(urls);
    } catch (err) {
      console.error("Failed to load photos:", err);
    }
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || !selectedAlbum) return;
    setUploading(true);
    try {
      await ensureAnonymousAuth();
      const files = Array.from(e.target.files);
      for (const file of files) {
        const storageRef = ref(storage, `albums/${selectedAlbum.id}/${Date.now()}-${file.name}`);
        await uploadBytes(storageRef, file);
      }
      await loadPhotos(selectedAlbum);
    } catch (err) {
      console.error("Upload failed:", err);
    } finally {
      setUploading(false);
    }
  };

  const handleCreateAlbum = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAlbumTitle.trim()) return;
    try {
      await ensureAnonymousAuth();
      await addDoc(collection(db, "albums"), {
        title: newAlbumTitle.trim(),
        createdAt: Timestamp.now(),
      });
      setNewAlbumTitle("");
      setShowCreateAlbum(false);
      await loadAlbums();
    } catch (err) {
      console.error("Failed to create album:", err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-text-secondary">Loading gallery...</div>
      </div>
    );
  }

  // Lightbox modal
  const lightbox = lightboxPhoto && (
    <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4" onClick={() => setLightboxPhoto(null)}>
      <button onClick={() => setLightboxPhoto(null)} className="absolute top-4 right-4 text-white hover:text-text-secondary">
        <X className="h-8 w-8" />
      </button>
      <img src={lightboxPhoto} alt="" className="max-h-[90vh] max-w-[90vw] object-contain rounded-lg" />
    </div>
  );

  // Album detail view
  if (selectedAlbum) {
    return (
      <div className="min-h-screen py-16 md:py-24">
        {lightbox}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => { setSelectedAlbum(null); setPhotos([]); }}
            className="flex items-center gap-2 text-text-secondary hover:text-text-primary mb-8 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Albums
          </button>
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-extrabold text-text-primary">{selectedAlbum.title}</h1>
            <label className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 cursor-pointer transition-all">
              <Upload className="h-4 w-4" />
              {uploading ? "Uploading..." : "Upload Photos"}
              <input type="file" multiple accept="image/*" onChange={handleUpload} className="hidden" disabled={uploading} />
            </label>
          </div>
          {photos.length === 0 ? (
            <div className="text-center py-16">
              <ImageIcon className="h-12 w-12 text-text-muted mx-auto mb-4" />
              <p className="text-text-secondary">No photos yet. Upload some!</p>
            </div>
          ) : (
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
              {photos.map((photo) => (
                <div
                  key={photo.name}
                  className="break-inside-avoid cursor-pointer group"
                  onClick={() => setLightboxPhoto(photo.url)}
                >
                  <img
                    src={photo.url}
                    alt={photo.name}
                    className="w-full rounded-xl border border-border group-hover:border-primary/30 transition-all duration-300"
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  // Album list view
  return (
    <div className="min-h-screen py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <PageHeader
          accent="Photo Gallery"
          title="Family Moments"
          description="Our favorite memories captured in photos."
        />
        <div className="flex justify-end mb-8">
          <button
            onClick={() => setShowCreateAlbum(!showCreateAlbum)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-all"
          >
            <Plus className="h-4 w-4" /> New Album
          </button>
        </div>
        {showCreateAlbum && (
          <form onSubmit={handleCreateAlbum} className="mb-8 p-4 rounded-xl bg-background-mid border border-border flex gap-3">
            <input
              type="text"
              value={newAlbumTitle}
              onChange={(e) => setNewAlbumTitle(e.target.value)}
              placeholder="Album name..."
              className="flex-1 px-4 py-2 rounded-lg bg-background-deep border border-border text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary/50"
              autoFocus
            />
            <button type="submit" className="px-4 py-2 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-all">
              Create
            </button>
          </form>
        )}
        {albums.length === 0 ? (
          <div className="text-center py-16">
            <Camera className="h-12 w-12 text-text-muted mx-auto mb-4" />
            <p className="text-text-secondary">No albums yet. Create one to get started!</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {albums.map((album) => (
              <button
                key={album.id}
                onClick={() => loadPhotos(album)}
                className="text-left group rounded-xl overflow-hidden bg-background-mid border border-border hover:border-primary/30 transition-all duration-300"
              >
                <div className="aspect-video bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center">
                  {album.coverUrl ? (
                    <img src={album.coverUrl} alt={album.title} className="w-full h-full object-cover" />
                  ) : (
                    <Camera className="h-10 w-10 text-primary/30" />
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-text-primary group-hover:text-primary transition-colors">{album.title}</h3>
                  {album.description && <p className="text-text-secondary text-sm mt-1">{album.description}</p>}
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
