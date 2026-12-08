import { MERCH_DEKOR_SVG, MERCH_POHON_SVG } from "./merch-dekor.svg";

/** Pohon mengikuti tepi atas; gunung dan bunga mengikuti dasar katalog yang responsif. */
export function HiasanMerch() {
  return (
    <>
      <svg viewBox="0 0 1512 1774" fill="none" preserveAspectRatio="xMidYMin meet" aria-hidden focusable="false"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-auto w-full min-w-[1100px]"
        dangerouslySetInnerHTML={{ __html: MERCH_POHON_SVG }} />
      <svg viewBox="0 0 1512 1774" fill="none" preserveAspectRatio="xMidYMax meet" aria-hidden focusable="false"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-auto w-full min-w-[1100px]"
        dangerouslySetInnerHTML={{ __html: MERCH_DEKOR_SVG }} />
    </>
  );
}
