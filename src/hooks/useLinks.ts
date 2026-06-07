import { useState, useEffect } from 'react';

export interface LinkItem {
  id: string;
  title: string;
  url: string;
  thumbnail: string;
  createdAt: number;
}

const STORAGE_KEY = 'one-point-links';

export function useLinks() {
  const [links, setLinks] = useState<LinkItem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage on mount and handle BFCache restore
  useEffect(() => {
    const loadLinks = () => {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed)) {
            setLinks(parsed);
          } else {
            console.warn("Invalid links data found, resetting.");
            setLinks([]);
          }
        }
      } catch (error) {
        console.error('Failed to parse links from localStorage', error);
      }
      setIsLoaded(true);
    };

    loadLinks();

    // Handle when user navigates back to the page (BFCache restore)
    const handlePageShow = (event: PageTransitionEvent) => {
      if (event.persisted) {
        loadLinks();
      }
    };

    window.addEventListener('pageshow', handlePageShow);
    return () => window.removeEventListener('pageshow', handlePageShow);
  }, []);

  // Sync to localStorage whenever links change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(links));
    }
  }, [links, isLoaded]);

  const addLink = (link: Omit<LinkItem, 'id' | 'createdAt'>) => {
    const newLink: LinkItem = {
      ...link,
      id: crypto.randomUUID(),
      createdAt: Date.now(),
    };
    setLinks((prev) => [newLink, ...prev]);
  };

  const updateLink = (id: string, updatedData: Partial<Omit<LinkItem, 'id' | 'createdAt'>>) => {
    setLinks((prev) =>
      prev.map((link) => (link.id === id ? { ...link, ...updatedData } : link))
    );
  };

  const deleteLink = (id: string) => {
    setLinks((prev) => prev.filter((link) => link.id !== id));
  };

  return { links, addLink, updateLink, deleteLink, isLoaded };
}
