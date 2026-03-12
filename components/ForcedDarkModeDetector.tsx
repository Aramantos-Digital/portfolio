"use client";

import { useState, useEffect } from "react";

export default function ForcedDarkModeDetector() {
  const [detected, setDetected] = useState(false);

  useEffect(() => {
    if (localStorage.getItem("forced-dark-mode-dismissed")) return;

    // Canvas-based detection: draw a white pixel and read it back
    // If the browser's forced dark mode intercepts the render,
    // the pixel will come back darker than white
    const canvas = document.createElement("canvas");
    canvas.width = 1;
    canvas.height = 1;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, 1, 1);
      const pixel = ctx.getImageData(0, 0, 1, 1).data;
      // If the pixel isn't white, the browser is manipulating colours
      if (pixel[0] < 240 || pixel[1] < 240 || pixel[2] < 240) {
        setDetected(true);
        return;
      }
    }

    // Fallback: Android + dark mode preference (canvas detection may not catch all cases)
    const isAndroid = /Android/i.test(navigator.userAgent);
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    if (isAndroid && prefersDark) {
      setDetected(true);
    }
  }, []);

  if (!detected) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[100] bg-gray-800 border-t border-gray-600 px-4 py-3">
      <div className="max-w-4xl mx-auto flex items-center justify-between gap-4">
        <p className="text-sm text-gray-300">
          If this site appears too dark, your browser may be applying <strong className="text-white">forced dark mode</strong>. Try disabling it in your browser settings for the best experience.
        </p>
        <button
          onClick={() => {
            localStorage.setItem("forced-dark-mode-dismissed", "true");
            setDetected(false);
          }}
          className="shrink-0 text-gray-400 hover:text-white text-lg leading-none px-2"
          aria-label="Dismiss"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
