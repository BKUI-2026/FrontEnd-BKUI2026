import { HiasanVideo } from "@/components/landing/HiasanVideo";
import { DekorBendera, SectionLangit } from "@/components/landing/SectionLangit";
import { JudulSticker } from "@/components/ui/JudulSticker";
import { Muncul } from "@/components/ui/Muncul";
import { VIDEO_LANDING } from "@/lib/landing-content";

/** Video dan judul memakai sumber konten yang sama agar dapat diganti bersama. */
export function VideoBKUI() {
  return (
    <SectionLangit tanpaAwan className="min-h-[58.53vw] pb-16 pt-[max(150px,10.85vw)] sm:pb-24">
      <DekorBendera />
      <HiasanVideo />
      <div className="relative mx-auto flex w-full max-w-[1144px] flex-col items-center gap-6 px-5 sm:px-8">
        <Muncul className="relative z-10 w-full text-center">
          <JudulSticker as="h2" ukuran="title" className="text-center">
            {VIDEO_LANDING.judul}
          </JudulSticker>
        </Muncul>
        <Muncul jeda={120} className="w-full max-w-[996px] rounded-xl border-[10px] border-bkui-kuning-bingkai shadow-[0_6px_18px_rgba(0,0,0,0.18)] sm:border-[14px]">
          <div className="aspect-video w-full overflow-hidden rounded-sm bg-bkui-krem-kartu">
            {VIDEO_LANDING.url ? (
              <iframe
                src={VIDEO_LANDING.url}
                title={VIDEO_LANDING.judul}
                loading="lazy"
                allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
                allowFullScreen
                className="h-full w-full"
              />
            ) : <p className="flex h-full items-center justify-center font-display text-3xl">Coming Soon</p>}
          </div>
        </Muncul>
        <a href="https://drive.google.com/file/d/1kdI6OU40mfCPt0gif81rYN5owN-aJpys/view" target="_blank" rel="noopener noreferrer" className="relative z-10 rounded-full bg-bkui-krem-kartu px-5 py-3 text-center font-ui text-sm font-semibold text-bkui-teks underline">
          Video tidak tampil? Tonton di Google Drive
        </a>
      </div>
    </SectionLangit>
  );
}
