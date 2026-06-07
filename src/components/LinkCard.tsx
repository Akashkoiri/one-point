"use client";

import { useState } from "react";
import { MoreVerticalIcon, Edit2Icon, Trash2Icon, ExternalLinkIcon } from "lucide-react";
import { LinkItem } from "@/hooks/useLinks";
import { motion } from "motion/react";
import { useTranslation } from "react-i18next";

import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

interface LinkCardProps {
  link: LinkItem;
  onEdit: (link: LinkItem) => void;
  onDelete: (id: string) => void;
}

export function LinkCard({ link, onEdit, onDelete }: LinkCardProps) {
  const { t } = useTranslation();
  const [imgSrc, setImgSrc] = useState(link.thumbnail);

  const handleCardClick = () => {
    if (link.url.trim().toLowerCase().startsWith("javascript:")) {
      console.warn("Blocked navigation to javascript: URI");
      return;
    }
    window.location.href = link.url;
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
    >
      <Card
        className="glass w-full border-white/20 dark:border-white/10 hover:shadow-2xl transition-all duration-300 overflow-visible group cursor-pointer border-0 rounded-xl"
        onClick={handleCardClick}
      >
        <CardContent className="p-0 relative h-48 w-full overflow-hidden rounded-t-xl">
          <img
            alt={link.title}
            className="z-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            src={imgSrc || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop"}
            onError={() => setImgSrc("https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop")}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          <div className="absolute top-2 right-2 z-20 flex gap-2" onClick={(e) => e.stopPropagation()}>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  className="w-8 h-8 flex items-center justify-center rounded-md bg-white/20 hover:bg-white/40 dark:bg-black/40 dark:hover:bg-black/60 backdrop-blur-md text-white border border-white/20 transition-colors focus:outline-none"
                >
                  <MoreVerticalIcon size={16} />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="glass dark:bg-zinc-900/80">
                <DropdownMenuItem onClick={() => onEdit(link)}>
                  <Edit2Icon size={16} className="mr-2" />
                  {t('Edit')}
                </DropdownMenuItem>
                <DropdownMenuItem
                  className="text-red-500 focus:text-red-600 focus:bg-red-50 dark:focus:bg-red-950/50"
                  onClick={() => onDelete(link.id)}
                >
                  <Trash2Icon size={16} className="mr-2" />
                  {t('Delete')}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </CardContent>
        <CardFooter className="justify-between bg-white/40 dark:bg-zinc-900/60 backdrop-blur-md border-t border-white/20 dark:border-white/10 py-4 h-20 rounded-b-xl px-4">
          <div className="flex flex-col items-start truncate w-full pr-4">
            <h4 className="text-lg font-bold truncate w-full text-left text-slate-800 dark:text-zinc-100">{link.title}</h4>
            <p className="text-sm text-slate-500 dark:text-zinc-400 truncate w-full text-left">{link.url}</p>
          </div>
          <div className="shrink-0 relative z-20" onClick={(e) => e.stopPropagation()}>
            <Button
              size="icon"
              variant="ghost"
              className="rounded-full bg-blue-500/10 text-blue-500 hover:bg-blue-500/20 hover:text-blue-600 dark:bg-blue-500/20 dark:text-blue-300 dark:hover:text-blue-200"
              onClick={() => {
                if (link.url.trim().toLowerCase().startsWith("javascript:")) {
                  console.warn("Blocked navigation to javascript: URI");
                  return;
                }
                window.location.href = link.url;
              }}
            >
              <ExternalLinkIcon size={16} />
            </Button>
          </div>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
