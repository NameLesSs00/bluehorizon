"use client";

import { useEffect } from "react";
import Script from "next/script";
import { captureUtmAttribution } from "@/shared/utils/utmTracker";

const PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID;

export default function MetaPixelProvider() {
  useEffect(() => {
    captureUtmAttribution();
  }, []);

  if (!PIXEL_ID) {
    return null;
  }

  return (
    <Script id="meta-pixel-init" strategy="afterInteractive">
      {`
        !function(f,b,e,v,n,t,s)
        {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
        n.callMethod.apply(n,arguments):n.queue.push(arguments)};
        if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
        n.queue=[];t=b.createElement(e);t.async=!0;
        t.src=v;s=b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t,s)}(window, document,'script',
        'https://connect.facebook.net/en_US/fbevents.js');
        fbq('init', '${PIXEL_ID}');
        (function(){
          var keys=['utm_source','utm_medium','utm_campaign','utm_term','utm_content','utm_id','fbclid','gclid'];
          var custom={};
          try {
            var stored=JSON.parse(window.localStorage.getItem('bh_landing_utm_attribution')||window.sessionStorage.getItem('bh_landing_utm_attribution')||'{}');
            keys.forEach(function(k){if(stored&&stored[k])custom[k]=stored[k];});
          } catch(e) {}
          try {
            var sp=new URLSearchParams(window.location.search);
            keys.forEach(function(k){var v=sp.get(k);if(v&&v.trim())custom[k]=v.trim();});
          } catch(e) {}
          if(Object.keys(custom).length>0){
            fbq('track','PageView',custom);
          } else {
            fbq('track','PageView');
          }
        })();
      `}
    </Script>
  );
}
