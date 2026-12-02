"use client";

import { useEffect, useRef } from "react";
import { ButtonPesanTiket } from "@/components/ui/ButtonPesanTiket";

const SESSION_KEY = "bkui-ticket-popup-seen";

/** Muncul sekali per sesi tab; Escape dan tombol tutup tetap tersedia. */
export function PopupTiket() {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        if (sessionStorage.getItem(SESSION_KEY)) return;
      } catch { /* Popup tetap tersedia ketika storage dibatasi. */ }
      dialog.current?.showModal();
      try { sessionStorage.setItem(SESSION_KEY, "1"); } catch { /* Tidak menghalangi halaman. */ }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const tutup = () => dialog.current?.close();
  return (
    <dialog ref={dialog} aria-labelledby="judul-popup-tiket" onClick={(e) => { if (e.target === e.currentTarget) tutup(); }} className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100vw-2rem)] max-w-[520px] overflow-y-auto rounded-3xl bg-bkui-krem-kartu p-6 text-bkui-teks shadow-xl backdrop:bg-black/50 sm:p-8">
      <div className="flex flex-col items-center gap-5 text-center">
        <button type="button" onClick={tutup} aria-label="Tutup popup tiket" className="inline-flex size-11 items-center justify-center self-end rounded-full border border-bkui-coklat/30 text-2xl focus-visible:outline-2 focus-visible:outline-bkui-hijau">×</button>
        <h2 id="judul-popup-tiket" className="font-display text-3xl leading-snug sm:text-4xl">Beli tiket BKUI <span className="font-ui font-extrabold">2026</span> di sini!</h2>
        <p className="font-body text-base">Yuk, ikut petualangan di Puncak Acara BKUI 2026!</p>
        <div onClick={tutup}><ButtonPesanTiket /></div>
        <button type="button" onClick={tutup} className="min-h-11 rounded-full px-4 font-ui text-sm underline">Lihat website dulu</button>
      </div>
    </dialog>
  );
}
