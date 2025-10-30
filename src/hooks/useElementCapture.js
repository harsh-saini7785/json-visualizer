import { useRef } from "react";
import { toPng } from "html-to-image";

export const useElementCapture = () => {
  const ref = useRef(null);

  const capture = async () => {
    if (!ref.current) return null;

    try {
      await document.fonts.ready;

      const images = Array.from(ref.current.querySelectorAll("img"));
      await Promise.all(
        images.map(
          (img) =>
            img.complete ||
            new Promise((resolve) => {
              img.onload = resolve;
              img.onerror = resolve;
            })
        )
      );

      const dataUrl = await toPng(ref.current, {
        cacheBust: true,
        backgroundColor: "#ffffff",
        pixelRatio: 2,
      });

      return dataUrl;
    } catch (error) {
      console.error("Image capture failed:", error);
      return null;
    }
  };

  return { ref, capture };
};
