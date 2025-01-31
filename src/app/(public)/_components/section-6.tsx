import { ArrowUpRightIcon } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";

export default function Section6() {
  const videoRef = useRef<HTMLVideoElement>(null);

  return (
    <section
      id="video"
      className="w-full"
    >
      <div className="container mx-auto w-full max-w-6xl overflow-x-hidden px-4 py-16">
        <div className="flex flex-col">
          <h2
            className="mb-8 text-center text-4xl font-medium text-white/75 [text-shadow:0px_0px_4px_#FFFFFF]"
            data-aos="fade-up"
            data-aos-delay="400"
          >
            DEPLOY YOUR OWN TRADING AGENT
          </h2>
          <div className="aspect-video relative w-full rounded-lg border border-white/25 overflow-hidden bg-white/5">
            <video
              ref={videoRef}
              src="/assets/home/section-6/bg-video.mp4"
              className="h-full w-full object-cover"
              controls
            />
          </div>
          <div className="flex justify-center mt-8">
            <Link
              href={process.env.NEXT_PUBLIC_GITHUB_URL ?? ''}
              className="flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-8 py-4 hover:animate-shake md:justify-start"
              data-aos="fade-up"
              data-aos-delay="600"
            >
              <span className="font-clash-display text-sm font-normal text-white">
                DEPLOY YOUR AI AGENT
              </span>
              <ArrowUpRightIcon className="h-4 w-4 text-white" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
