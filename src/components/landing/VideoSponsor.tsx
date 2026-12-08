"use client";

import { useState } from "react";
import { VIDEO_LANDING } from "@/lib/landing-content";

/** Satu pemutar: setiap sponsor selesai, lanjut ke video berikutnya. */
export function VideoSponsor() {
  const [aktif, setAktif] = useState(0);
  const video = VIDEO_LANDING.videos[aktif];

  return (
    <div className="flex w-full flex-col items-center gap-4">
      <div role="group" aria-label="Pilih video sponsor" className="flex flex-wrap justify-center gap-2">
        {VIDEO_LANDING.videos.map((item, index) => (
          <button
            key={item.url}
            type="button"
            aria-pressed={index === aktif}
            onClick={() => setAktif(index)}
            className={`rounded-full px-4 py-2 font-body text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bkui-teks ${index === aktif ? "bg-bkui-kuning-bingkai text-bkui-teks" : "bg-bkui-krem-kartu text-bkui-teks hover:bg-bkui-kuning-bingkai"}`}
          >
            {item.nama}
          </button>
        ))}
      </div>
      <div className="w-full rounded-xl border-[10px] border-bkui-kuning-bingkai shadow-[0_6px_18px_rgba(0,0,0,0.18)] sm:border-[14px]">
        <div className="aspect-video w-full overflow-hidden rounded-sm bg-bkui-krem-kartu">
          <video
            src={video.url}
            aria-label={`${VIDEO_LANDING.judul}: ${video.nama}`}
            autoPlay
            muted
            playsInline
            controls
            preload="metadata"
            onEnded={() => setAktif((index) => (index + 1) % VIDEO_LANDING.videos.length)}
            className="h-full w-full object-contain"
          />
        </div>
      </div>
    </div>
  );
}
