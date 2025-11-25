import dynamic from "next/dynamic";
import { sampleSightings } from "@/app/data/sampleSightings";

const SightingsMap = dynamic(
  () =>
    import("@/components/SightingsMap").then((mod) => ({
      default: mod.SightingsMap,
    })),
  {
    loading: () => (
      <div className="flex h-full items-center justify-center text-sm text-white/70">
        Initializing specter grid...
      </div>
    ),
  }
);

function getLatestSightings(limit = 3) {
  return [...sampleSightings]
    .sort((a, b) => {
      const aDate = new Date(`${a.date}T${a.time}:00`);
      const bDate = new Date(`${b.date}T${b.time}:00`);
      return bDate.getTime() - aDate.getTime();
    })
    .slice(0, limit);
}

function getTopCity() {
  const counts = sampleSightings.reduce<Record<string, number>>(
    (acc, sighting) => {
      const key = `${sighting.city}, ${sighting.state}`;
      acc[key] = (acc[key] ?? 0) + 1;
      return acc;
    },
    {}
  );

  return Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
}

export default function Home() {
  const totalSightings = sampleSightings.length;
  const latestSightings = getLatestSightings();
  const [cityLabel, cityCount] = getTopCity() ?? ["N/A", 0];

  return (
    <main className="bg-[#050505] text-white">
      <section className="bg-white text-black">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.4em] text-gray-500">
              Nationwide spectral feed
            </p>
            <h1 className="text-4xl font-semibold tracking-wide md:text-5xl">
              Sightings Map
            </h1>
            <p className="text-base text-gray-600 md:text-lg">
              Live aggregation of community-reported encounters. Tap the red
              markers to inspect details, timestamps, and investigator notes.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <article className="rounded-3xl border border-black/5 bg-black text-white p-6 shadow-[0_25px_60px_rgba(0,0,0,0.35)]">
              <p className="text-xs uppercase tracking-[0.3em] text-white/60">
                Logged sightings
              </p>
              <p className="mt-4 text-4xl font-bold">{totalSightings}</p>
              <p className="mt-1 text-sm text-white/70">
                Sample pulled from archival dataset
              </p>
            </article>

            <article className="rounded-3xl border border-black/5 bg-white p-6 shadow-lg">
              <p className="text-xs uppercase tracking-[0.3em] text-gray-500">
                Latest report
              </p>
              <p className="mt-4 text-2xl font-semibold text-black">
                {latestSightings[0]?.city}, {latestSightings[0]?.state}
              </p>
              <p className="text-sm text-gray-500">
                {latestSightings[0]?.date} @ {latestSightings[0]?.time}
              </p>
              <p className="mt-3 text-sm text-gray-600">
                {latestSightings[0]?.notes}
              </p>
            </article>

            <article className="rounded-3xl border border-black/5 bg-[#fef3c7] p-6 shadow-inner">
              <p className="text-xs uppercase tracking-[0.3em] text-amber-700">
                Most active city
              </p>
              <p className="mt-4 text-3xl font-semibold text-amber-900">
                {cityLabel}
              </p>
              <p className="text-sm text-amber-900/70">
                {cityCount} report{cityCount === 1 ? "" : "s"} this month
              </p>
            </article>
          </div>

          <div className="mt-12 grid gap-10 lg:grid-cols-[2fr,1fr]">
            <div className="rounded-3xl border border-black/10 bg-[#0b0b0b] p-6 text-white shadow-2xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.4em] text-white/60">
                    Field board
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold">
                    Night watch grid
                  </h2>
                </div>
                <span className="rounded-full bg-amber-400/20 px-4 py-1 text-sm font-semibold text-amber-200">
                  Red pins = active reports
                </span>
              </div>
              <div className="mt-6 h-[480px] overflow-hidden rounded-2xl border border-white/10">
                <SightingsMap sightings={sampleSightings} />
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <p className="text-xs uppercase tracking-[0.4em] text-gray-500">
                  Fresh intel
                </p>
                <h2 className="mt-2 text-2xl font-semibold">Recent calls</h2>
              </div>
              <div className="space-y-4">
                {latestSightings.map((sighting) => (
                  <article
                    key={sighting.id}
                    className="rounded-2xl border border-black/5 bg-white p-4 shadow"
                  >
                    <p className="text-xs uppercase tracking-[0.3em] text-gray-400">
                      {sighting.date} · {sighting.time}
                    </p>
                    <p className="mt-2 text-lg font-semibold text-black">
                      {sighting.city}, {sighting.state}
                    </p>
                    <p className="text-sm font-semibold text-red-600">
                      {sighting.type}
                    </p>
                    <p className="mt-2 text-sm text-gray-600">
                      {sighting.notes}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
