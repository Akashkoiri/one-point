"use client";

import { useLinks, LinkItem } from "@/hooks/useLinks";
import { Header } from "@/components/Header";
import { LinkCard } from "@/components/LinkCard";
import { LinkModal } from "@/components/LinkModal";
import { PlusIcon, Loader2 } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "@/components/ui/button";

export default function Home() {
  const { links, addLink, updateLink, deleteLink, isLoaded } = useLinks();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingLink, setEditingLink] = useState<LinkItem | null>(null);

  const handleOpenModal = (link?: LinkItem) => {
    if (link) {
      setEditingLink(link);
    } else {
      setEditingLink(null);
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (linkData: Omit<LinkItem, "id" | "createdAt">) => {
    if (editingLink) {
      updateLink(editingLink.id, linkData);
    } else {
      addLink(linkData);
    }
  };

  return (
    <main className="min-h-screen pb-24 relative overflow-hidden">
      <Header />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
          <div>
            <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100">Your Links</h2>
            <p className="text-zinc-500 dark:text-zinc-400 mt-1 text-sm">Manage and access your favorite websites from one point.</p>
          </div>
          <Button
            onClick={() => handleOpenModal()}
            className="flex-shrink-0 font-medium bg-zinc-900 text-zinc-50 hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            <PlusIcon size={18} className="mr-2" />
            Add New Link
          </Button>
        </div>

        {!isLoaded ? (
          <div className="flex justify-center items-center h-64">
            <Loader2 className="w-10 h-10 animate-spin text-zinc-400" />
          </div>
        ) : !links || links.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center text-center p-12 glass rounded-3xl border-dashed border-2 border-slate-300 dark:border-white/10"
          >
            <div className="w-20 h-20 bg-slate-100 dark:bg-zinc-800 rounded-full flex items-center justify-center mb-4">
              <PlusIcon size={32} className="text-slate-400 dark:text-zinc-500" />
            </div>
            <h3 className="text-xl font-bold mb-2">No links added yet</h3>
            <p className="text-default-500 max-w-md">Click the button above to add your first link and start building your personalized dashboard.</p>
          </motion.div>
        ) : (
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            <AnimatePresence>
              {links.map((link) => (
                <LinkCard
                  key={link.id}
                  link={link}
                  onEdit={handleOpenModal}
                  onDelete={deleteLink}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      <LinkModal
        isOpen={isModalOpen}
        onOpenChange={setIsModalOpen}
        onSubmit={handleSubmit}
        editingLink={editingLink}
      />
    </main>
  );
}
