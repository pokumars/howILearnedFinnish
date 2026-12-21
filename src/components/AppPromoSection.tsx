import Image from "next/image";

const ALCOHOL_URL = "https://www.passipro.com/en/alcohol";
const HYGIENE_URL = "https://www.passipro.com/en/hygiene";
const BRAND_URL = "https://www.passipro.com";

const STORE_LINKS = {
  hygiene: {
    label: "Hygiene Pass",
    screenshot: "/passipro/phone-hygiene.png",
    googlePlay: "https://play.google.com/store/apps/details?id=com.passipro.app",
    appStore: "https://apps.apple.com/app/id6828440635",
    website: HYGIENE_URL,
  },
  alcohol: {
    label: "Alcohol Pass",
    screenshot: "/passipro/phone-alcohol.png",
    googlePlay: "https://play.google.com/store/apps/details?id=com.passipro.alcohol",
    appStore: "https://apps.apple.com/app/id6828564458",
    website: ALCOHOL_URL,
  },
} as const;

interface AppPromoSectionProps {
  /** Page/location sent to Umami so clicks can be traced back, e.g. "home" */
  source: string;
}

// Deliberately styled like a regular ad section (bordered box) rather than
// blended into the page, since it's promoting the author's own paid products.
export default function AppPromoSection({ source }: AppPromoSectionProps) {
  const eventProps = (product: "alcohol" | "hygiene" | "brand", extra?: string) => ({
    target: "_blank",
    rel: "noopener noreferrer",
    "data-umami-event": "app_promo_click",
    "data-umami-event-product": product,
    "data-umami-event-source": source,
    ...(extra ? { "data-umami-event-link": extra } : {}),
  });

  return (
    <div className="my-8 border border-[#FFD166] bg-[#FFD166]/15 rounded-lg overflow-hidden not-prose">
      <div className="px-3 py-4 sm:px-8 sm:py-8">
        <p className="text-sm sm:text-lg font-semibold text-gray-900 text-center">
          Looking for work? Improve your chances by getting the{" "}
          <a
            href={HYGIENE_URL}
            {...eventProps("hygiene")}
            className="underline decoration-[#FFD166] decoration-2 underline-offset-2 hover:decoration-[#E6B84D]"
          >
            hygiene pass
          </a>{" "}
          and{" "}
          <a
            href={ALCOHOL_URL}
            {...eventProps("alcohol")}
            className="underline decoration-[#FFD166] decoration-2 underline-offset-2 hover:decoration-[#E6B84D]"
          >
            alcohol pass
          </a>
          .
        </p>
        <p className="mt-2 text-sm text-gray-600 text-center">
          Support my ability to keep &quot;How I Learned Finnish&quot; free. These
          products were built by me (
          <a href={BRAND_URL} {...eventProps("brand")} className="font-semibold underline">
            PassiPRO
          </a>
          ).
        </p>

        <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-8">
          {(Object.keys(STORE_LINKS) as Array<keyof typeof STORE_LINKS>).map((key) => {
            const app = STORE_LINKS[key];
            return (
              <div key={key} className="flex flex-col items-center text-center">
                <Image
                  src={app.screenshot}
                  alt={`${app.label} app screenshot`}
                  width={180}
                  height={277}
                  className="w-24 sm:w-[180px] h-auto rounded-xl shadow-sm"
                />
                <p className="mt-2 sm:mt-3 text-xs sm:text-sm font-semibold text-gray-800">
                  {app.label}
                </p>
                <div className="mt-2 sm:mt-3 flex flex-col sm:flex-row items-center gap-1.5 sm:gap-2">
                  <a href={app.appStore} {...eventProps(key, "app_store")}>
                    <Image
                      src="/passipro/app-store-badge.svg"
                      alt="Download on the App Store"
                      width={120}
                      height={40}
                      className="w-24 sm:w-[120px] h-auto"
                    />
                  </a>
                  <a href={app.googlePlay} {...eventProps(key, "google_play")}>
                    <Image
                      src="/passipro/google-play-badge.png"
                      alt="Get it on Google Play"
                      width={135}
                      height={40}
                      className="w-24 sm:w-[135px] h-auto"
                    />
                  </a>
                </div>
                <a
                  href={app.website}
                  {...eventProps(key, "website")}
                  className="mt-2 text-[11px] sm:text-xs text-gray-600 underline hover:text-gray-900"
                >
                  Or sign up on the website for a better price
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
