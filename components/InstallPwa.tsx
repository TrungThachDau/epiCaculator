'use client';

import React, { useEffect, useState } from 'react';
import { Download, Share, PlusSquare, X, Check } from 'lucide-react';
import { sound } from '@/utils/sound';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export const InstallPwa: React.FC<{ soundEnabled?: boolean }> = ({ soundEnabled = true }) => {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstallable, setIsInstallable] = useState(false);
  const [isIos, setIsIos] = useState(false);
  const [isStandalone, setIsStandalone] = useState(false);
  const [showIosGuide, setShowIosGuide] = useState(false);
  const [installedSuccessfully, setInstalledSuccessfully] = useState(false);

  useEffect(() => {
    // 1. Register Service Worker
    if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
      navigator.serviceWorker
        .register('/sw.js')
        .then((reg) => {
          console.log('Service Worker registered with scope:', reg.scope);
        })
        .catch((err) => {
          console.error('Service Worker registration failed:', err);
        });
    }

    // 2. Check standalone mode (already installed & running as standalone app)
    const isRunningStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;
    setIsStandalone(isRunningStandalone);

    // 3. Detect iOS device
    const userAgent = window.navigator.userAgent.toLowerCase();
    const isIosDevice = /iphone|ipad|ipod/.test(userAgent);
    setIsIos(isIosDevice);

    // 4. Listen for Chrome/Android beforeinstallprompt event
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      setIsInstallable(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    // 5. Listen for successful install
    window.addEventListener('appinstalled', () => {
      setIsInstallable(false);
      setDeferredPrompt(null);
      setInstalledSuccessfully(true);
      if (soundEnabled) sound.playSuccess();
    });

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, [soundEnabled]);

  const handleInstallClick = async () => {
    if (soundEnabled) sound.playClick();

    if (isIos) {
      setShowIosGuide(true);
      return;
    }

    if (!deferredPrompt) {
      // If browser doesn't support direct trigger, guide user
      setShowIosGuide(true);
      return;
    }

    try {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === 'accepted') {
        setIsInstallable(false);
      }
      setDeferredPrompt(null);
    } catch (err) {
      console.error('Installation error:', err);
    }
  };

  // If already running as standalone installed app, don't show install button
  if (isStandalone) {
    return null;
  }

  return (
    <>
      {/* Install Button Bar / Widget */}
      <div className="flex items-center justify-between gap-3 bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-3.5 py-2.5 rounded-2xl shadow-md border-b-4 border-emerald-700">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center text-lg">
            📲
          </div>
          <div>
            <p className="font-extrabold text-xs sm:text-sm leading-tight">
              Cài Đặt App Vào Màn Hình Chính
            </p>
            <p className="text-[10px] sm:text-[11px] text-emerald-100 font-medium">
              Dùng mượt mà offline không cần mạng
            </p>
          </div>
        </div>

        <button
          onClick={handleInstallClick}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-white hover:bg-emerald-50 text-emerald-700 font-black text-xs rounded-xl shadow-sm active:scale-95 transition-all cursor-pointer shrink-0"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Cài Đặt</span>
        </button>
      </div>

      {/* iOS / Manual Installation Instructions Modal */}
      {showIosGuide && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-3xl p-5 sm:p-6 max-w-sm w-full border-2 border-gray-200 shadow-2xl relative text-gray-800 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-2xl">📲</span>
                <h3 className="text-base sm:text-lg font-black text-gray-800">
                  {isIos ? 'Cài Đặt Trên iPhone (iOS)' : 'Cài Đặt Ứng Dụng'}
                </h3>
              </div>
              <button
                onClick={() => setShowIosGuide(false)}
                className="p-1 rounded-full text-gray-400 hover:text-gray-600 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs sm:text-sm text-gray-600">
              <div className="flex items-start gap-2.5 p-2.5 bg-gray-50 rounded-xl">
                <div className="w-6 h-6 rounded-lg bg-sky-100 text-sky-700 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                  1
                </div>
                <p>
                  Bấm vào biểu tượng <strong>Chia sẻ</strong> (<Share className="w-3.5 h-3.5 inline text-sky-600 mb-0.5" />) ở thanh dưới cùng Safari hoặc menu trình duyệt.
                </p>
              </div>

              <div className="flex items-start gap-2.5 p-2.5 bg-gray-50 rounded-xl">
                <div className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                  2
                </div>
                <p>
                  Cuộn xuống và chọn mục <strong>&ldquo;Thêm vào MH chính&rdquo;</strong> (<PlusSquare className="w-3.5 h-3.5 inline text-emerald-600 mb-0.5" /> <em>Add to Home Screen</em>).
                </p>
              </div>

              <div className="flex items-start gap-2.5 p-2.5 bg-gray-50 rounded-xl">
                <div className="w-6 h-6 rounded-lg bg-purple-100 text-purple-700 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                  3
                </div>
                <p>
                  Bấm <strong>&ldquo;Thêm&rdquo; (Add)</strong> ở góc trên bên phải để hoàn tất!
                </p>
              </div>
            </div>

            <button
              onClick={() => setShowIosGuide(false)}
              className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-black rounded-xl border-b-2 border-emerald-700 active:border-b-0 active:translate-y-0.5 transition-all text-xs sm:text-sm cursor-pointer"
            >
              Đã Hiểu
            </button>
          </div>
        </div>
      )}

      {/* Installed Successfully Toast */}
      {installedSuccessfully && (
        <div className="fixed bottom-4 right-4 z-50 bg-emerald-600 text-white px-4 py-3 rounded-2xl shadow-xl flex items-center gap-2 text-xs sm:text-sm font-bold animate-bounce-subtle">
          <Check className="w-4 h-4" />
          <span>Đã cài đặt EpiCaculator thành công!</span>
        </div>
      )}
    </>
  );
};
