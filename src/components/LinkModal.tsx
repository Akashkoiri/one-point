"use client";

import { Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, Button, Input, Spinner } from "@nextui-org/react";
import { useState, useEffect } from "react";
import { LinkItem } from "@/hooks/useLinks";
import { SearchIcon } from "lucide-react";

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
    <Modal isOpen={isOpen} onOpenChange={onOpenChange} backdrop="blur" classNames={{
      base: "glass dark:bg-zinc-900/60",
      header: "border-b-[1px] border-white/10",
      footer: "border-t-[1px] border-white/10",
    }}>
      <ModalContent>
        {(onClose) => (
          <>
            <ModalHeader className="flex flex-col gap-1 text-xl font-bold">
              {editingLink ? "Edit Link" : "Add New Link"}
            </ModalHeader>
            <ModalBody className="py-6 gap-6 relative">
              <Input
                label="URL"
                placeholder="https://example.com"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                variant="bordered"
                type="url"
                classNames={{ inputWrapper: "border-white/20 dark:border-white/10" }}
                endContent={isFetching ? <Spinner size="sm" color="secondary" /> : null}
              />
              <Input
                label="Title"
                placeholder="e.g., My Portfolio"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                variant="bordered"
                classNames={{ inputWrapper: "border-white/20 dark:border-white/10" }}
              />
              <Input
                label="Thumbnail URL"
                placeholder="https://example.com/image.png"
                value={thumbnail}
                onChange={(e) => setThumbnail(e.target.value)}
                variant="bordered"
                type="url"
                classNames={{ inputWrapper: "border-white/20 dark:border-white/10" }}
              />
            </ModalBody>
            <ModalFooter>
              <Button color="danger" variant="light" onPress={onClose}>
                Cancel
              </Button>
              <Button color="primary" onPress={handleSubmit} className="font-medium bg-zinc-900 text-zinc-50 dark:bg-zinc-100 dark:text-zinc-900">
                Save Link
              </Button>
            </ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>
  );
}
