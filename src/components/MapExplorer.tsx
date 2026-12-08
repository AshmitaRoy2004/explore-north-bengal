import { useMemo, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Mountain, ArrowRight, Sparkles, Layers } from 'lucide-react';
import { DESTINATIONS } from '../data/destinations';
import type { Destination } from '../data/types';
import { NBMap } from './NBMap';
import type { MapPoint } from './NBMap';

/** District anchor towns shown as headline markers, per the brief. */
export const ANCHOR_TOWNS: { id: string; name: string; lat: number; lng: number; blurb: string }[] = [
  { id: 'darjeeling', name: 'Darjeeling', lat: 27.041, lng: 88.2663, blurb: 'Queen of hill stations' },
  { id: 'kalimpong', name: 'Kalimpong', lat: 27.06, lng: 88.47, blurb: 'Orchids and monasteries' },
  { id: 'kurseong', name: 'Kurseong', lat: 26.8825, lng: 88.2775, blurb: 'Land of white orchids' },
  { id: 'siliguri', name: 'Siliguri', lat: 26.7271, lng: 88.3953, blurb: 'Gateway to the region' },
  { id: 'jalpaiguri', name: 'Jalpaiguri', lat: 26.5215, lng: 88.7196, blurb: 'Dooars gateway town' },
  { id: 'alipurduar', name: 'Alipurduar', lat: 26.4904, lng: 89.5308, blurb: 'Eastern Dooars base' },
  { id: 'cooch-behar', name: 'Cooch Behar', lat: 26.3226, lng: 89.4472, blurb: 'Royal heritage plains' },
];

export function MapExplorer() {
  const [selected, setSelected] = useState<Destination | null>(null);
  const [showOffbeatOnly, setShowOffbeatOnly] = useState(false);

  const shown = useMemo(
    () => (showOffbeatOnly ? DESTINATIONS.filter((d) => d.offbeat) : DESTINATIONS),
    [showOffbeatOnly],
  );

  const points: MapPoint[] = useMemo(() => shown.map((d) => ({ id: d.id, name: d.name, lat: d.lat, lng: d.lng })), [shown]);

  // Keep a stable list key so NBMap rebuilds only when the marker set changes.
  const pointsKey = useMemo(() => points.map((p) => p.id).join('|'), [points]);

  useEffect(() => {
    if (selected && !shown.some((d) => d.id === selected.id)) setSelected(null);
  }, [pointsKey]); // eslint-disable-line react-hooks/exhaustive-deps

  const onMarkerClick = (id: string) => {
    const d = DESTINATIONS.find((x) => x.id === id);
    if (d) setSelected(d);
  };

  return (
    <div className="clay overflow-hidden">
      <div className="grid lg:grid-cols-[1.6fr_1fr]">
        {/* MAP */}
        <div className="relative">
          <NBMap
            key={pointsKey}
            points={points}
            fitAll
            className="h-[380px] sm:h-[460px] lg:h-full lg:min-h-[520px]"
            onMarkerClick={onMarkerClick}
          />
          {/* Offbeat toggle floats over the map as glass */}
          <div className="glass absolute left-4 top-4 z-[500] flex items-center gap-2 rounded-full px-4 py-2">
            <Layers className="h-4 w-4 text-forest-700" />
            <label className="flex cursor-pointer items-center gap-2 text-xs font-bold text-charcoal">
              <input
                type="checkbox"
                checked={showOffbeatOnly}
                onChange={(e) => setShowOffbeatOnly(e.target.checked)}
                className="h-3.5 w-3.5 accent-forest-600"
              />
              Hidden gems only
            </label>
          </div>
          <p className="pointer-events-none absolute bottom-3 left-4 z-[500] rounded-full bg-white/80 px-3 py-1 text-[10px] font-semibold text-charcoal/70 backdrop-blur">
            Tap any pin to preview · Map data © OpenStreetMap contributors
          </p>
        </div>

        {/* PREVIEW PANEL */}
        <div className="flex flex-col border-t border-forest-50 lg:border-l lg:border-t-0">
          {selected ? (
            <div key={selected.id} className="animate-fade-up flex flex-1 flex-col">
              <div className="relative h-44 shrink-0 overflow-hidden sm:h-52">
                <img src={selected.image} alt={selected.name} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/20 to-transparent" />
                {selected.offbeat && (
                  <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-forest-600 px-3 py-1 text-[11px] font-bold text-white shadow">
                    <Sparkles className="h-3 w-3" /> Hidden Gem
                  </span>
                )}
                <div className="absolute bottom-3 left-4 right-4">
                  <h3 className="font-display text-2xl font-bold text-white">{selected.name}</h3>
                  <p className="flex items-center gap-1 text-xs font-semibold text-white/80">
                    <MapPin className="h-3.5 w-3.5" /> {selected.district} · {selected.area}
                  </p>
                </div>
              </div>
              <div className="flex flex-1 flex-col gap-3 p-5">
                <p className="text-sm leading-relaxed text-charcoal/70">{selected.shortDescription}</p>
                <div className="flex flex-wrap gap-1.5">
                  {selected.tags.slice(0, 4).map((t) => (
                    <span key={t} className="rounded-full bg-forest-50 px-2.5 py-0.5 text-[10px] font-bold text-forest-700">
                      {t}
                    </span>
                  ))}
                </div>
                <dl className="mt-auto grid grid-cols-2 gap-2 text-xs">
                  <div className="rounded-2xl bg-cream-dark/60 p-3">
                    <dt className="flex items-center gap-1 font-bold text-mountain-500"><Mountain className="h-3.5 w-3.5" /> Altitude</dt>
                    <dd className="mt-0.5 font-semibold text-charcoal">{selected.altitude}</dd>
                  </div>
                  <div className="rounded-2xl bg-cream-dark/60 p-3">
                    <dt className="flex items-center gap-1 font-bold text-mountain-500"><MapPin className="h-3.5 w-3.5" /> Best time</dt>
                    <dd className="mt-0.5 font-semibold text-charcoal">{selected.bestTime}</dd>
                  </div>
                </dl>
                <Link to={`/destination/${selected.id}`} className="btn-primary mt-2 w-full !py-2.5 text-sm">
                  Open full guide <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ) : (
            <div className="flex flex-1 flex-col items-center justify-center gap-3 p-8 text-center">
              <span className="grid h-14 w-14 place-items-center rounded-3xl bg-forest-50 text-forest-600">
                <MapPin className="h-6 w-6" />
              </span>
              <h3 className="font-display text-lg font-bold text-charcoal">Pick a pin to explore</h3>
              <p className="max-w-xs text-sm leading-relaxed text-charcoal/60">
                Every destination in our database is mapped at its real coordinates. Tap a marker — green pins are
                hidden gems — to see a preview card with photos, altitude and the best time to visit.
              </p>
              <div className="mt-2 flex flex-wrap justify-center gap-1.5">
                {ANCHOR_TOWNS.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => onMarkerClick(t.id)}
                    className="chip chip-idle !text-[11px]"
                  >
                    {t.name}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
