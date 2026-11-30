"use client";

import { useEffect } from "react";

const ADSENSE_SCRIPT_ID = "google-adsense";

export default function AdSenseScript() {
  useEffect(() => {
    if (document.getElementById(ADSENSE_SCRIPT_ID)) return;

    const script = document.createElement("script");
    script.id = ADSENSE_SCRIPT_ID;
    script.async = true;
    script.src =
      "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5062053966154652";
    script.crossOrigin = "anonymous";
    document.head.appendChild(script);
  }, []);

  return null;
}
