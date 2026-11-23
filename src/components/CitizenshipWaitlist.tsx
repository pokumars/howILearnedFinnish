import { ArrowRight, ClipboardCheck } from "lucide-react";

// Waitlist for FinlandCitizenshipTest.fi, a separate app by the site's author.
// The site is English-only, so every link goes to the /en page.
export const CITIZENSHIP_WAITLIST_URL =
  "https://www.finlandcitizenshiptest.fi/en?utm_source=howilearnedfinnish&utm_medium=referral&utm_campaign=waitlist#waitlist";

export const CITIZENSHIP_WAITLIST_HEADING =
  "Preparing for the Finnish citizenship test?";

interface CitizenshipWaitlistProps {
  /** Page/location sent to Umami so clicks can be traced back, e.g. "blog_my-slug" */
  source: string;
}

export default function CitizenshipWaitlist({ source }: CitizenshipWaitlistProps) {
  return (
    <div className="p-6 bg-purple-50 border border-purple-100 rounded-lg not-prose">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-start gap-3">
          <ClipboardCheck className="w-5 h-5 text-purple-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-gray-800">
              {CITIZENSHIP_WAITLIST_HEADING}
            </p>
            <p className="text-sm text-gray-600 mt-1">
              The test becomes mandatory for citizenship applications filed from
              1 March 2027. I&apos;m building a separate app to help you study
              for it. Join the waitlist to hear when it opens.
            </p>
          </div>
        </div>
        <a
          href={CITIZENSHIP_WAITLIST_URL}
          className="inline-flex items-center justify-center gap-2 shrink-0 bg-purple-600 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-purple-700 transition-colors duration-200"
          data-umami-event="citizenship_waitlist_click"
          data-umami-event-source={source}
        >
          Join the waitlist
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
}
