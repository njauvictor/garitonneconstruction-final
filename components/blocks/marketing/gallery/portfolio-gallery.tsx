"use client";

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Eye, Tag } from 'lucide-react';

interface PortfolioImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  category: string;
  size: 'small' | 'medium' | 'large';
}

export default function PortfolioGallery() {
  const [filter, setFilter] = React.useState<string | null>(null);

  // Company site photography from public/
  const images = React.useMemo<PortfolioImage[]>(
    () => [
      {
        src: '/Building on Construction.webp',
        alt: 'Multi-storey general building construction works',
        width: 1470,
        height: 980,
        category: 'Building Works',
        size: 'large',
      },
      {
        src: '/tall building under construction.webp',
        alt: 'High-rise commercial & residential structural frame',
        width: 1470,
        height: 980,
        category: 'Building Works',
        size: 'medium',
      },
      {
        src: '/road.webp',
        alt: 'Road construction, grading & carriageway surfacing',
        width: 1475,
        height: 983,
        category: 'Civil & Roads',
        size: 'medium',
      },
      {
        src: '/concrete drainage pipesat 13.13.58.webp',
        alt: 'Concrete stormwater drainage pipes & culvert installation',
        width: 1470,
        height: 980,
        category: 'Civil & Roads',
        size: 'small',
      },
      {
        src: '/reinforce building steel rebar.webp',
        alt: 'Reinforced concrete steel rebar & column caging',
        width: 1470,
        height: 980,
        category: 'Structural',
        size: 'small',
      },
      {
        src: '/eart movers- caterpilla.webp',
        alt: 'Heavy earthmovers & excavators for site preparation',
        width: 1470,
        height: 980,
        category: 'Plant & Equipment',
        size: 'large',
      },
      {
        src: '/interior construction finishing.webp',
        alt: 'Interior construction finishing & ceiling fit-outs',
        width: 1470,
        height: 980,
        category: 'Finishes & Fit-Outs',
        size: 'medium',
      },
      {
        src: '/kitchen cabinets.webp',
        alt: 'Custom kitchen cabinets & residential interior joinery',
        width: 1374,
        height: 916,
        category: 'Finishes & Fit-Outs',
        size: 'medium',
      },
      {
        src: '/roller-compactor.webp',
        alt: 'Vibratory roller compactor on civil roadworks',
        width: 1632,
        height: 1088,
        category: 'Plant & Equipment',
        size: 'small',
      },
      {
        src: '/construction worker layin tiles on driveway.webp',
        alt: 'Driveway tiling & cabro paving workmanship',
        width: 1474,
        height: 983,
        category: 'Finishes & Fit-Outs',
        size: 'medium',
      },
    ],
    []
  );

  // Extract all unique categories
  const categories = React.useMemo(() => {
    const categorySet = new Set<string>();
    images.forEach((image) => categorySet.add(image.category));
    return Array.from(categorySet);
  }, [images]);

  // Filter images based on selected category
  const filteredImages = React.useMemo(() => {
    if (!filter) return images;
    return images.filter((image) => image.category === filter);
  }, [images, filter]);

  return (
    <div id="gallery" className="container mx-auto px-4 md:px-8 py-16 md:py-20 border border-b w-full p-4 md:p-6">
      {/* Category filter */}
      <div className="mb-8 flex flex-col items-start">
        <h2 className="mb-6 text-3xl sm:text-4xl md:text-5xl lg:text:6xl font-bold">
          Garitonne Site &amp; Project Gallery
        </h2>
        <div className="flex flex-wrap justify-center gap-2">
          <Button
            variant={filter === null ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilter(null)}
            className="gap-1.5 rounded-full"
          >
            <Tag className="h-3.5 w-3.5" />
            <span>All Projects</span>
          </Button>
          {categories.map((category) => (
            <Button
              key={category}
              variant={filter === category ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilter(category)}
              className="gap-1.5 rounded-full"
            >
              <Tag className="h-3.5 w-3.5" />
              <span>{category}</span>
            </Button>
          ))}
        </div>
      </div>

      {/* Portfolio grid with varying image sizes */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredImages.map((image, index) => {
          // Set different spans for different sized images
          const spanClasses = {
            small: '',
            medium: 'sm:col-span-1 md:col-span-1',
            large: 'sm:col-span-2 md:col-span-2',
          };

          return (
            <div
              key={index}
              className={`group relative overflow-hidden rounded-md ${spanClasses[image.size]}`}
            >
              <div className="relative aspect-square sm:aspect-auto sm:h-64 md:h-80">
                <img
                  src={image.src}
                  alt={image.alt}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Overlay with details */}
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 p-4 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                  <h3 className="mb-2 text-center text-xl font-bold text-white">
                    {image.alt}
                  </h3>

                  <span className="mb-4 rounded-full bg-white/20 px-3 py-1 text-xs text-white">
                    {image.category}
                  </span>

                  <Button
                    size="sm"
                    variant="secondary"
                    className="mt-2 gap-1.5"
                  >
                    <Eye className="h-4 w-4" />
                    <span>View Project</span>
                  </Button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
