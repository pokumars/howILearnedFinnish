import Image from "next/image";
import Link from "next/link";
import {
  CITIZENSHIP_WAITLIST_HEADING,
  CITIZENSHIP_WAITLIST_URL,
} from "@/components/CitizenshipWaitlist";

const hubLinks = [
  { href: "/", label: "Episodes" },
  { href: "/learn-finnish", label: "Learn Finnish" },
  { href: "/guests", label: "Guests" },
  { href: "/blog", label: "Blog" },
  { href: "/resources", label: "Resources" },
];

export default function Footer() {
  const socialLinks = [
    {
      icon: "/instagram.svg",
      href: "https://www.instagram.com/how_i_learned_finnish/",
      label: "Instagram",
    },
    {
      icon: "/Tiktok.svg",
      href: "https://www.tiktok.com/@how_i_learned_finnish",
      label: "TikTok",
    },
    {
      icon: "/LinkedIn.svg",
      href: "https://www.linkedin.com/company/how-i-learned-finnish-with-ohe/",
      label: "LinkedIn",
    },
    {
      icon: "/Facebook.svg",
      href: "https://www.facebook.com/profile.php?id=61577815680212",
      label: "Facebook",
    },
  ];

  return (
    <footer className="bg-gray-800 text-white">
      {/* Extra bottom padding lets the social links scroll clear of the floating feedback button */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-[calc(5.5rem+env(safe-area-inset-bottom))]">
        {/* Hub navigation */}
        <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-x-6 gap-y-2 mb-6">
          {hubLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-gray-300 hover:text-white transition-colors duration-200"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <p className="text-center text-sm text-gray-400 mb-6">
          {CITIZENSHIP_WAITLIST_HEADING} A separate app I&apos;m building:{" "}
          <a
            href={CITIZENSHIP_WAITLIST_URL}
            className="text-gray-200 underline underline-offset-2 hover:text-white transition-colors duration-200"
            data-umami-event="citizenship_waitlist_click"
            data-umami-event-source="footer"
          >
            Join the waitlist
          </a>
        </p>

        <div className="flex flex-col md:flex-row justify-between items-center border-t border-gray-700 pt-6">
          <div className="text-sm text-gray-300 mb-4 md:mb-0">
            © 2025 How I Learned Finnish with Ohe. All rights reserved.
          </div>

          <div className="flex space-x-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-white transition-colors duration-200"
                aria-label={social.label}
              >
                <Image
                  src={social.icon}
                  alt={social.label}
                  width={20}
                  height={20}
                  className="h-8 w-8"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
