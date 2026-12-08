import { Link } from 'react-router-dom';
import { Sparkles, MapPin, Mountain, Lightbulb, ArrowRight } from 'lucide-react';
import { DESTINATIONS } from '../data/destinations';
import { Reveal } from '../components/Navbar';

/** Curated editorial order — lead with the gems the brief names. */
const FEATURED_ORDER = ['dawaipani', 'takdah', 'bindu', 'raimatang', 'jhalong', 'todey-tangta', 'paren', 'ahaldara'];

export function HiddenGems() {
  const gems = FEATURED_ORDER
    .map((id) => DESTINATIONS.find((d) => d.id === id))
    .filter((d): d is NonNullable<typeof d> => Boolean(d));
  const [lead, ...rest] = gems;

  return (
    <section className="section-pad py-16">
      <Reveal>
        <div className="mb-10 max-w-2xl">
          <p className="flex items-center gap-2 eyebrow"><Sparkles className="h-4 w-4 text-forest-600" /> Hidden Gems Experience</p>
          <h2 className="mt-2 font-display text-3xl font-bold text-charcoal sm:text-4xl">Villages the guidebooks skipped</h2>
          <p className="mt-3 text-charcoal/65">
            Twelve quiet corners of North Bengal — a hand-picked editorial of the places our team keeps returning to,
            with local stories and practical tips for each.
          </p>
        </div>
      </Reveal>

      {/* LEAD STORY */}
      {lead && (
        <Reveal>
          <Link
            to={`/destination/${lead.id}`}
            className="group relative mb-6 block overflow-hidden rounded-5xl shadow-clay"
          >
            <img
              src={lead.image}
              alt={lead.name}
              loading="lazy"
              className="h-72 w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-96"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/40 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-sage-300 px-3 py-1 text-[11px] font-bold text-forest-800">
                <Sparkles className="h-3 w-3" /> Featured hidden gem
              </span>
              <h3 className="mt-3 font-display text-3xl font-bold text-white sm:text-5xl">{lead.name}</h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">{lead.shortDescription}</p>
              <p className="mt-4 max-w-2xl text-xs leading-relaxed text-white/70 sm:text-sm">
                {lead.tips[0]}
              </p>
              <span className="btn-secondary mt-5 inline-flex !bg-white/15 !text-white backdrop-blur">
                Read the story <ArrowRight className="h-4 w-4" />
              </span>
            </div>
          </Link>
        </Reveal>
      )}

      {/* STORY GRID */}
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {rest.map((d, i) => (
          <Reveal key={d.id} delay={i * 60}>
            <Link
              to={`/destination/${d.id}`}
              className="clay group flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-glass"
            >
              <div className="relative h-44 overflow-hidden">
                <img
                  src={d.image}
                  alt={d.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent" />
                <span className="absolute bottom-3 left-3 flex items-center gap-1 text-xs font-bold text-white">
                  <MapPin className="h-3.5 w-3.5" /> {d.district} · {d.area}
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-3 p-5">
                <div>
                  <h3 className="font-display text-xl font-bold text-charcoal">{d.name}</h3>
                  <p className="mt-1 flex items-center gap-1 text-[11px] font-semibold text-mountain-500">
                    <Mountain className="h-3 w-3" /> {d.altitude} · best {d.bestTime.split(' and ')[0].toLowerCase()}
                  </p>
                </div>
                <p className="line-clamp-3 text-sm leading-relaxed text-charcoal/70">{d.description}</p>
                <div className="mt-auto flex items-start gap-2 rounded-2xl bg-forest-50 p-3 text-xs leading-relaxed text-forest-700">
                  <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  <span>{d.tips[0]}</span>
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <div className="mt-10 text-center">
          <Link to="/explore" state={{ offbeatOnly: true }} className="btn-secondary">
            See all hidden gems on the map <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
