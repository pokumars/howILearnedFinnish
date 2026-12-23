import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import {
  ArrowRight,
  FileText,
  BookOpen,
  Headphones,
} from "lucide-react";
import Image from "next/image";
import { buildMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import AppPromoSection from "@/components/AppPromoSection";

export const metadata: Metadata = buildMetadata({
  title: "Quick Links | How I Learned Finnish",
  description:
    "Find all How I Learned Finnish links in one place — podcast platforms, social media, blog, and Finnish learning resources.",
  path: "/quick-links",
});
// Same waitlist page as CITIZENSHIP_WAITLIST_URL, tagged so FinlandCitizenshipTest.fi
// can tell bio-link (Instagram/TikTok) visitors apart from other referrals.
const CITIZENSHIP_BIO_URL =
  "https://www.finlandcitizenshiptest.fi/en?utm_source=howilearnedfinnish&utm_medium=quick_links&utm_campaign=bio_link#waitlist";

const width = 24;
const height = 24;

const socialMediaLinks = [
  {
    icon: (
      <Image
        src="/instagram.svg"
        alt="Instagram"
        width={width}
        height={height}
        className="w-12 h-12"
      />
    ),

    title: "Instagram",
    href: "https://www.instagram.com/how_i_learned_finnish/",
  },
  {
    icon: (
      <Image
        src="/Tiktok.svg"
        alt="TikTok"
        width={width}
        height={height}
        className="w-12 h-12"
      />
    ),
    title: "TikTok",
    href: "https://www.tiktok.com/@how_i_learned_finnish",
  },
  {
    icon: (
      <Image
        src="/LinkedIn.svg"
        alt="LinkedIn"
        width={width}
        height={height}
        className="w-12 h-12"
      />
    ),
    title: "LinkedIn",
    href: "https://www.linkedin.com/company/how-i-learned-finnish-with-ohe/",
  },
  {
    icon: (
      <Image
        src="/Facebook.svg"
        alt="Facebook"
        width={width}
        height={height}
        className="w-11 h-11"
      />
    ),
    title: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61577815680212",
  },
];

interface QuickLink {
  icon: React.ReactNode;
  title: string;
  description: string;
  href: string;
  color?: string;
}

const quickLinks: QuickLink[] = [
  {
    icon: (
      <Image
        src="/youtube.svg"
        alt="YouTube"
        width={width}
        height={height}
        className="w-12 h-12"
      />
    ),
    title: "YouTube Channel",
    description: "Watch episodes on YouTube",
    href: "https://www.youtube.com/@HowILearnedFinnish",
  },
  {
    icon: (
      <Image
        src="/Spotify.svg"
        alt="Spotify"
        width={width}
        height={height}
        className="w-12 h-12"
      />
    ),
    title: "Spotify",
    description: "Listen to all episodes on Spotify",
    href: "https://open.spotify.com/show/266bYZrif8U0I1OJnOTTgU?si=bc6664cb5a2b4b51",
  },
  {
    icon: (
      <Image
        src="/Apple.svg"
        alt="Apple Podcasts"
        width={width}
        height={height}
        className="w-12 h-12"
      />
    ),
    title: "Apple Podcasts",
    description: "Subscribe and listen on Apple Podcasts",
    href: "https://apple.co/4kEDw4K",
  },
  {
    icon: <FileText className="w-6 h-6 text-white" />,
    title: "Blog/Articles",
    description: "Read in-depth Finnish learning articles",
    href: "/blog",
    color: "bg-green-600",
  },
  {
    icon: <BookOpen className="w-6 h-6 text-white" />,
    title: "Resources",
    description: "Finnish learning materials and guides",
    href: "/resources",
    color: "bg-orange-500",
  },
];

// Kept short so each row stays at two lines on phones
// Images are unoptimized because Next's compression blurs them at this size
const waitlists: QuickLink[] = [
  {
    icon: (
      <Image
        src="/finland-citizenship-test.png"
        alt=""
        unoptimized
        width={48}
        height={48}
        className="w-12 h-12 object-contain"
      />
    ),
    title: "Finnish citizenship test",
    description: "Join my study app waitlist",
    href: CITIZENSHIP_BIO_URL,
  },
  {
    icon: (
      <Image
        src="/ring-your-friends.png"
        alt=""
        unoptimized
        width={48}
        height={48}
        className="w-12 h-12 rounded-lg"
      />
    ),
    title: "Ring Your Friends",
    description: "Friend reminder app waitlist",
    href: "https://www.ringyourfriends.com/?utm_source=howilearnedfinnish&utm_medium=quick_links&utm_campaign=waitlist#join",
  },
];

function QuickLinkRow({ link, section }: { link: QuickLink; section: string }) {
  return (
    <a
      href={link.href}
      className="bg-white rounded-lg p-4 sm:p-6 shadow-sm hover:shadow-md transition-shadow duration-200 flex items-center justify-between gap-4 group"
      data-umami-event="quick_link_click"
      data-umami-event-link-title={link.title}
      data-umami-event-destination={link.href}
      data-umami-event-link-section={section}
    >
      <div className="flex items-center gap-4">
        <div
          className={`w-12 h-12 ${link.color ?? ""} rounded-lg flex items-center justify-center flex-shrink-0`}
        >
          {link.icon}
        </div>
        <div>
          <h3 className="font-semibold text-gray-800 group-hover:text-purple-600 transition-colors duration-200">
            {link.title}
          </h3>
          <p className="text-gray-600 text-sm">{link.description}</p>
        </div>
      </div>
      <ArrowRight className="w-5 h-5 flex-shrink-0 text-gray-400 group-hover:text-purple-600 transition-colors duration-200" />
    </a>
  );
}

export default function QuickLinks() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Waitlists, then the way in to the podcast */}
      <section className="pt-6 pb-8 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="sr-only">
            How I Learned Finnish - with Ohe
          </h1>
          <h2 className="sr-only">Apps I&apos;m building</h2>
          <div className="grid gap-4">
            {waitlists.map((link) => (
              <QuickLinkRow key={link.title} link={link} section="waitlist" />
            ))}
            <a
              href="#podcast"
              className="bg-purple-600 text-white rounded-xl p-4 sm:p-6 shadow-md hover:shadow-lg hover:brightness-110 transition duration-200 flex items-center justify-between gap-4 group"
              data-umami-event="quick_link_click"
              data-umami-event-link-title="Want to learn Finnish?"
              data-umami-event-destination="#podcast"
              data-umami-event-link-section="choice"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Headphones className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h2 className="font-bold text-lg leading-snug">
                    Want to learn Finnish?
                  </h2>
                  <p className="text-white/90 text-sm mt-1">
                    Listen to the How I Learned Finnish podcast
                  </p>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 flex-shrink-0 group-hover:translate-x-1 transition-transform duration-200" />
            </a>
          </div>
        </div>
      </section>

      {/* Social Media Links Section */}
      <section className="py-8 bg-pink-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center">
            <div className="bg-pink-200 rounded-lg p-4">
              <div className="flex gap-6">
                {socialMediaLinks.map((link) => (
                  <a
                    key={link.title}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center gap-2 hover:scale-110 transition-transform duration-200"
                    data-umami-event="quick_link_click"
                    data-umami-event-link-title={link.title}
                    data-umami-event-destination={link.href}
                    data-umami-event-link-section="social"
                  >
                    <div className=" w-12 h-12 rounded-lg flex items-center justify-center shadow-sm">
                      {link.icon}
                    </div>
                    <span className="text-xs font-medium text-gray-700">
                      {link.title}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Links Grid */}
      <section id="podcast" className="py-12 bg-gray-50 scroll-mt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-bold text-gray-800 mb-4">
            Listen to the podcast
          </h2>
          <div className="grid gap-4">
            {quickLinks.map((link) => (
              <QuickLinkRow key={link.title} link={link} section="primary" />
            ))}
          </div>
        </div>
      </section>

      <section className="py-4 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AppPromoSection source="quick-links" />
        </div>
      </section>
      {/* About Ohe Section */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-lg p-8 -mt-8 relative z-10">
            <div className="flex flex-col md:flex-row items-start gap-6">
              <div className="w-20 h-20 bg-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white text-2xl font-bold">O</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">
                  About Ohe
                </h2>
                <p className="text-gray-600 leading-relaxed">
                  I pretended not to speak English for an entire year in order
                  to reach fluency in Finnish.
                  <br />
                  <br />
                  Now, through this limited podcast series &quot;How I Learned
                  Finnish – with Ohe&quot;, I and my guests share exactly what
                  we did to learn the Finnish language fluently.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
