import { HiasanVideo } from "@/components/landing/HiasanVideo";
import { DekorBendera, SectionLangit } from "@/components/landing/SectionLangit";
import { JudulSticker } from "@/components/ui/JudulSticker";
import { Muncul } from "@/components/ui/Muncul";
import { VIDEO_LANDING } from "@/lib/landing-content";
import { VideoSponsor } from "./VideoSponsor";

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
        <Muncul jeda={120} className="w-full max-w-[996px]">
          <VideoSponsor />
        </Muncul>
      </div>
    </SectionLangit>
  );
}
