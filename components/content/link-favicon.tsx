"use client";

import { useCallback, useState } from "react";
import { googleFavicon } from "@/lib/favicon-urls";

/** Small site icon drawn before the text of an external link. Removes
    itself when the icon fails to load, so no broken image shows. */
export function LinkFavicon({ host }: { host: string }) {
  const [failed, setFailed] = useState(false);
  // An image that failed before hydration never fires onError on the client
  const checkLoaded = useCallback((img: HTMLImageElement | null) => {
    if (img?.complete && img.naturalWidth === 0) {
      setFailed(true);
    }
  }, []);

  if (failed) {
    return null;
  }
  return (
    // biome-ignore lint/performance/noImgElement: tiny icon straight from Google
    <img
      alt=""
      aria-hidden="true"
      className="!my-0 !w-[1em] !h-[1em] mr-[0.3em] inline-block rounded-[3px] align-[-0.125em]"
      data-link-favicon=""
      decoding="async"
      height={16}
      loading="lazy"
      onError={() => setFailed(true)}
      ref={checkLoaded}
      src={googleFavicon(host, 32)}
      width={16}
    />
  );
}
