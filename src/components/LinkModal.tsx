"use client";

import { useState, useEffect } from "react";
import { LinkItem } from "@/hooks/useLinks";
import { Loader2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface LinkModalProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onSubmit: (link: Omit<LinkItem, "id" | "createdAt">) => void;
  editingLink?: LinkItem | null;
}

export function LinkModal({ isOpen, onOpenChange, onSubmit, editingLink }: LinkModalProps) {
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [thumbnail, setThumbnail] = useState("");
  const [isFetching, setIsFetching] = useState(false);

  useEffect(() => {
    if (editingLink && isOpen) {
      setTitle(editingLink.title);
      setUrl(editingLink.url);
      setThumbnail(editingLink.thumbnail);
    } else if (!isOpen) {
      setTimeout(() => {
        setTitle("");
        setUrl("");
        setThumbnail("");
        setIsFetching(false);
      }, 200);
    }
  }, [editingLink, isOpen]);

  // Debounced auto-fetch metadata
  useEffect(() => {
    const handler = setTimeout(async () => {
      if (url && isValidUrl(url) && !editingLink && (!title || !thumbnail)) {
        setIsFetching(true);
        try {
          const res = await fetch(`/api/fetch-metadata?url=${encodeURIComponent(url)}`);
          if (res.ok) {
            const data = await res.json();
            if (data.title && !title) setTitle(data.title);
            if (data.thumbnail && !thumbnail) setThumbnail(data.thumbnail);
          }
        } catch (error) {
          console.error("Failed to fetch metadata:", error);
        } finally {
          setIsFetching(false);
        }
      }
    }, 800);

    return () => clearTimeout(handler);
  }, [url, editingLink, title, thumbnail]);

  const isValidUrl = (string: string) => {
    try {
      new URL(string);
      return true;
    } catch (_) {
      return false;  
    }
  };

  const handleSubmit = () => {
    if (!title || !url || !thumbnail) return;
    onSubmit({ title, url, thumbnail });
    onOpenChange(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="glass dark:bg-zinc-900/90 border-white/20 sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold">
            {editingLink ? "Edit Link" : "Add New Link"}
          </DialogTitle>
        </DialogHeader>
        
        <div className="flex flex-col gap-6 py-4">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium">URL</label>
            <div className="relative">
              <Input
                placeholder="https://example.com"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                type="url"
                className="pr-10 bg-white/50 dark:bg-black/20"
              />
              {isFetching && (
                <div className="absolute right-3 top-1/2 -translate-y-1/2">
                  <Loader2 className="h-4 w-4 animate-spin text-zinc-500" />
                </div>
              )}
            </div>
          </div>
          
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium">Title</label>
            <Input
              placeholder="e.g., My Portfolio"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="bg-white/50 dark:bg-black/20"
            />
          </div>
          
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium">Thumbnail URL</label>
            <Input
              placeholder="https://example.com/image.png"
              value={thumbnail}
              onChange={(e) => setThumbnail(e.target.value)}
              type="url"
              className="bg-white/50 dark:bg-black/20"
            />
          </div>
        </div>
        
        <DialogFooter className="gap-2 sm:gap-0">
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} className="bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200">
            Save Link
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
