import { useState, useEffect } from 'react';

export const useImage = (url: string) => {
  const [image, setImage] = useState<HTMLImageElement | null>(null);

  useEffect(() => {
    if (!url) return;

    const img = new window.Image();
    img.src = url;

    // We need to enable cross-origin loading for some image sources
    img.crossOrigin = 'Anonymous';

    const handleLoad = () => {
      setImage(img);
    };

    img.addEventListener('load', handleLoad);

    // Cleanup function to remove the event listener
    return () => {
      img.removeEventListener('load', handleLoad);
    };
  }, [url]); // Rerun effect if the URL changes

  return image;
};