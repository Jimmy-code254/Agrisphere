import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface AssetManagerContextType {
  isLoaded: boolean;
  progress: number;
}

const AssetManagerContext = createContext<AssetManagerContextType>({ isLoaded: true, progress: 100 });

// Assets that need to be preloaded for critical modules to ensure 60fps
const PRELOAD_IMAGES = [
  'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=2940&auto=format&fit=crop'
];

export function AssetPreloader({ children }: { children: ReactNode }) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let loadedCount = 0;
    // We add +1 to totalAssets for the simulated 3D shader compilation
    const totalAssets = PRELOAD_IMAGES.length + 1;

    const updateProgress = () => {
      loadedCount++;
      setProgress(Math.round((loadedCount / totalAssets) * 100));
    };

    const loadTexture = (url: string) => {
      return new Promise<void>((resolve) => {
        const img = new Image();
        img.src = url;
        img.onload = () => {
          updateProgress();
          resolve();
        };
        img.onerror = () => {
          console.warn(`Failed to preload: ${url}`);
          updateProgress();
          resolve();
        };
      });
    };

    const compileThreeJSShaders = () => {
      return new Promise<void>((resolve) => {
        // Simulating Three.js shader compilation time for procedural 3d models
        setTimeout(() => {
          updateProgress();
          resolve();
        }, 600);
      });
    };

    Promise.all([
      ...PRELOAD_IMAGES.map(loadTexture),
      compileThreeJSShaders()
    ]).then(() => {
      // Artificial delay to ensure smooth transition
      setTimeout(() => setIsLoaded(true), 400);
    });
  }, []);

  return (
    <AssetManagerContext.Provider value={{ isLoaded, progress }}>
      {!isLoaded && (
        <div className="fixed inset-0 bg-[#0f172a] flex flex-col items-center justify-center z-[1000] pointer-events-none">
          <div className="w-64 max-w-[80vw]">
            <div className="flex justify-between text-emerald-400 mb-2 font-mono text-[10px] tracking-widest">
              <span>AGRISPHERE_OS</span>
              <span>{progress}%</span>
            </div>
            <div className="h-0.5 w-full bg-slate-800 overflow-hidden">
              <div 
                className="h-full bg-emerald-500 transition-all duration-300 ease-out shadow-[0_0_10px_rgba(16,185,129,0.5)]" 
                style={{ width: `${progress}%` }} 
              />
            </div>
            <p className="text-slate-500 mt-4 text-[10px] tracking-widest font-mono text-center animate-pulse">
              LOADING CRITICAL ASSETS...
            </p>
          </div>
        </div>
      )}
      <div className={!isLoaded ? "opacity-0 invisible h-0 overflow-hidden" : "opacity-100 visible transition-opacity duration-700 contents"}>
        {children}
      </div>
    </AssetManagerContext.Provider>
  );
}

export const useAssetManager = () => useContext(AssetManagerContext);
