"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronDown, ChevronUp } from "lucide-react";

interface GalleryImage {
  src: string;
  alt: string;
}

interface Props {
  images: GalleryImage[];
  limit?: number;
}

export default function PropertyGallery({ images, limit = 6 }: Props) {
  const [expanded, setExpanded] = useState(false);

  const visible = expanded ? images : images.slice(0, limit);
  const hasMore = images.length > limit;

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {visible.map((img) => (
          <div key={img.src} className="relative h-64 rounded-xl overflow-hidden group">
            <Image
              src={img.src}
              alt={img.alt}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          </div>
        ))}
      </div>

      {hasMore && (
        <div className="text-center mt-6">
          <button
            onClick={() => setExpanded((e) => !e)}
            className="inline-flex items-center gap-2 bg-white border border-[#8B4513] text-[#8B4513] hover:bg-[#8B4513] hover:text-white font-semibold px-6 py-3 rounded-xl transition-colors"
          >
            {expanded ? (
              <>
                <ChevronUp size={18} /> Prikaži manje
              </>
            ) : (
              <>
                <ChevronDown size={18} /> Prikaži još ({images.length - limit})
              </>
            )}
          </button>
        </div>
      )}
    </>
  );
}
