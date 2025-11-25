import type { Metadata } from "next";
import { PostSightingForm } from "@/components/PostSightingForm";

export const metadata: Metadata = {
  title: "Report a Sighting · Wraith Watchers",
  description:
    "Log fresh paranormal activity and drop a precise pin for investigators.",
};

export default function PostPage() {
  return (
    <main className="bg-[#050505] text-white">
      <section className="bg-white text-black">
        <div className="mx-auto max-w-3xl px-4 py-12">
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.4em] text-gray-500">
              Field report
            </p>
            <h1 className="text-4xl font-semibold tracking-wide">
              Post a Sighting
            </h1>
            <p className="text-base text-gray-600">
              Capture every detail—time, manifestation type, and investigator
              notes—then drop a pin where it all unfolded.
            </p>
          </div>

          <div className="mt-10">
            <PostSightingForm />
          </div>
        </div>
      </section>
    </main>
  );
}

