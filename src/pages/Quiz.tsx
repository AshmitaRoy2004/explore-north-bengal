import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight, ArrowLeft, RotateCcw, MapPin, Mountain, Compass, Trophy } from 'lucide-react';
import { DESTINATIONS } from '../data/destinations';
import type { Destination } from '../data/types';
import { Reveal } from '../components/Navbar';

interface QuizOption {
  label: string;
  emoji: string;
  tags: string[];
  vibe: string;
}

interface QuizQuestion {
  q: string;
  options: QuizOption[];
}

const QUESTIONS: QuizQuestion[] = [
  {
    q: 'A perfect North Bengal morning looks like…',
    options: [
      { label: 'Watching Kanchenjunga turn gold at sunrise', emoji: '🏔️', tags: ['Mountains', 'Photography'], vibe: 'peaks' },
      { label: 'Walking between tea bushes as mist lifts', emoji: '🍃', tags: ['Tea Gardens', 'Peaceful Getaways'], vibe: 'tea' },
      { label: 'Listening to hornbills in sal forest', emoji: '🦜', tags: ['Forests', 'Wildlife'], vibe: 'forest' },
      { label: 'Dipping your feet in a mountain river', emoji: '🏞️', tags: ['Rivers', 'Waterfalls'], vibe: 'water' },
    ],
  },
  {
    q: 'Your ideal pace of travel is…',
    options: [
      { label: 'One place, three slow days, zero rush', emoji: '🧘', tags: ['Peaceful Getaways'], vibe: 'slow' },
      { label: 'Pack the days — see everything nearby', emoji: '⚡', tags: ['Adventure', 'Trekking'], vibe: 'active' },
      { label: 'A new viewpoint or trail every morning', emoji: '🥾', tags: ['Trekking', 'Mountains'], vibe: 'active' },
      { label: 'Wherever the little villages take me', emoji: '🚙', tags: ['Photography', 'Peaceful Getaways'], vibe: 'slow' },
    ],
  },
  {
    q: 'Which meal would you queue for?',
    options: [
      { label: 'Hot momos at a hill bazaar stall', emoji: '🥟', tags: ['Mountains'], vibe: 'towns' },
      { label: 'A homestay thali cooked on a wood fire', emoji: '🍲', tags: ['Peaceful Getaways', 'Forests'], vibe: 'village' },
      { label: 'Fresh river fish in the Dooars', emoji: '🐟', tags: ['Rivers', 'Wildlife'], vibe: 'water' },
      { label: 'Darjeeling tea and bakery cake with a view', emoji: '☕', tags: ['Tea Gardens', 'Photography'], vibe: 'tea' },
    ],
  },
  {
    q: 'How do you feel about crowds and phone signal?',
    options: [
      { label: 'Love the buzz of a proper hill town', emoji: '🌆', tags: ['Mountains', 'Photography'], vibe: 'towns' },
      { label: 'A little bustle is fine, quiet is better', emoji: '🌤️', tags: ['Peaceful Getaways', 'Tea Gardens'], vibe: 'tea' },
      { label: 'Off-grid entirely — the fewer people the better', emoji: '🌲', tags: ['Forests', 'Peaceful Getaways'], vibe: 'village' },
      { label: 'Somewhere in between, close to nature', emoji: '🐘', tags: ['Wildlife', 'Forests'], vibe: 'forest' },
    ],
  },
  {
    q: 'The photo you most want to bring home is…',
    options: [
      { label: 'A snow ridge glowing over cloud sea', emoji: '📷', tags: ['Mountains', 'Photography'], vibe: 'peaks' },
      { label: 'Endless green tea rows in fog', emoji: '🌿', tags: ['Tea Gardens', 'Photography'], vibe: 'tea' },
      { label: 'A wild elephant at a riverbank', emoji: '🐘', tags: ['Wildlife', 'Forests'], vibe: 'forest' },
      { label: 'A waterfall pouring through green gorge', emoji: '💦', tags: ['Waterfalls', 'Rivers'], vibe: 'water' },
    ],
  },
];

/** Vibe scores map to destination clusters in the database. */
const VIBE_TAGS: Record<string, string[]> = {
  peaks: ['Mountains', 'Trekking', 'Photography'],
  tea: ['Tea Gardens', 'Peaceful Getaways'],
  forest: ['Forests', 'Wildlife'],
  water: ['Rivers', 'Waterfalls'],
  slow: ['Peaceful Getaways'],
  active: ['Adventure', 'Trekking'],
  towns: ['Mountains'],
  village: ['Peaceful Getaways', 'Forests'],
};

function scoreDestinations(answers: number[]): Destination[] {
  const wanted = new Map<string, number>();
  answers.forEach((a, qi) => {
    const opt = QUESTIONS[qi].options[a];
    for (const t of opt.tags) wanted.set(t, (wanted.get(t) ?? 0) + 2);
    for (const t of VIBE_TAGS[opt.vibe] ?? []) wanted.set(t, (wanted.get(t) ?? 0) + 1);
  });
  return [...DESTINATIONS]
    .map((d) => {
      let s = 0;
      for (const t of d.tags) s += wanted.get(t) ?? 0;
      if (d.offbeat) s += 1; // nudge toward gems when tied
      return { d, s };
    })
    .sort((a, b) => b.s - a.s)
    .filter((x, i) => i < 4)
    .map((x) => x.d);
}

function archetype(answers: number[]): { title: string; emoji: string; line: string } {
  const counts: Record<string, number> = {};
  answers.forEach((a, qi) => {
    const v = QUESTIONS[qi].options[a].vibe;
    counts[v] = (counts[v] ?? 0) + 1;
  });
  const top = Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] ?? 'peaks';
  const map: Record<string, { title: string; emoji: string; line: string }> = {
    peaks: { title: 'The Ridge Chaser', emoji: '🏔️', line: 'You travel for the big views — high villages, sunrise points and clean mountain air.' },
    tea: { title: 'The Estate Wanderer', emoji: '🍃', line: 'Misty tea slopes, slow tastings and colonial bungalows are your kind of luxury.' },
    forest: { title: 'The Jungle Ear', emoji: '🦜', line: 'You hear a hornbill before anyone else — reserves, riverbeds and forest homestays call you.' },
    water: { title: 'The River Runner', emoji: '🏞️', line: 'Falls, gorges and boulder rivers — you plan trips around moving water.' },
    slow: { title: 'The Slow Drifter', emoji: '🧘', line: 'One village, a homestay kitchen and zero alarms — that is a perfect itinerary to you.' },
    active: { title: 'The Trail Pack', emoji: '🥾', line: 'Boots on early, viewpoint by noon — you collect trails the way others collect magnets.' },
    towns: { title: 'The Bazaar Browser', emoji: '🌆', line: 'Hill-town cafés, toy-train stations and evening Mall walks are your travel love language.' },
    village: { title: 'The Village Guest', emoji: '🏡', line: 'You find the quietest hamlet on the map and befriend the homestay cook.' },
  };
  return map[top];
}

export function Quiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const done = answers.length === QUESTIONS.length;

  const results = useMemo(() => (done ? scoreDestinations(answers) : []), [done, answers]);
  const top = results[0];
  const persona = done ? archetype(answers) : null;

  const choose = (idx: number) => {
    setAnswers((a) => [...a.slice(0, step), idx]);
    setStep((s) => Math.min(QUESTIONS.length - 1, s + 1));
  };

  const restart = () => {
    setAnswers([]);
    setStep(0);
  };

  const back = () => {
    if (step === 0) return;
    setStep((s) => s - 1);
    setAnswers((a) => a.slice(0, step - 1));
  };

  const q = QUESTIONS[step];
  const progress = Math.round((Math.min(answers.length, QUESTIONS.length) / QUESTIONS.length) * 100);

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="section-pad max-w-3xl">
        <div className="mb-8">
          <p className="eyebrow">Travel Personality Quiz</p>
          <h1 className="mt-2 font-display text-4xl font-bold text-charcoal sm:text-5xl">What kind of North Bengal traveller are you?</h1>
          <p className="mt-3 text-charcoal/65">
            Five quick questions. We match your answers to our local destination database and suggest the corners of the
            region you will love most — no sign-up, nothing stored.
          </p>
        </div>

        {!done && (
          <div className="clay p-6 sm:p-8">
            {/* Progress */}
            <div className="mb-6">
              <div className="flex items-center justify-between text-xs font-bold text-charcoal/60">
                <span>Question {step + 1} of {QUESTIONS.length}</span>
                <span>{progress}%</span>
              </div>
              <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-forest-50">
                <div className="h-full rounded-full bg-gradient-to-r from-forest-600 to-sage-400 transition-all duration-500" style={{ width: `${progress}%` }} />
              </div>
            </div>

            <h2 key={step} className="animate-fade-up font-display text-2xl font-bold text-charcoal">{q.q}</h2>
            <div key={`opts-${step}`} className="mt-5 grid gap-3 sm:grid-cols-2">
              {q.options.map((o, i) => {
                const picked = answers[step] === i;
                return (
                  <button
                    key={o.label}
                    onClick={() => choose(i)}
                    className={`flex items-start gap-3 rounded-3xl border-2 p-4 text-left transition-all duration-200 hover:-translate-y-1 hover:shadow-clay ${
                      picked ? 'border-forest-600 bg-forest-50' : 'border-forest-50 bg-white'
                    }`}
                  >
                    <span className="text-2xl">{o.emoji}</span>
                    <span className="text-sm font-semibold leading-snug text-charcoal">{o.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 flex items-center justify-between">
              <button onClick={back} disabled={step === 0} className="btn-ghost disabled:opacity-30">
                <ArrowLeft className="h-4 w-4" /> Back
              </button>
              {answers[step] !== undefined && step < QUESTIONS.length - 1 && (
                <button onClick={() => setStep((s) => s + 1)} className="btn-secondary !py-2.5 text-sm">
                  Next <ArrowRight className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        )}

        {done && persona && top && (
          <Reveal>
            <div className="animate-fade-up">
              {/* Persona card */}
              <div className="relative overflow-hidden rounded-5xl bg-forest-600 p-8 text-white sm:p-10">
                <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-sage-300/20 blur-3xl" />
                <div className="absolute -bottom-20 -left-12 h-56 w-56 rounded-full bg-mountain-400/25 blur-3xl" />
                <div className="relative flex items-start gap-5">
                  <span className="grid h-16 w-16 shrink-0 place-items-center rounded-4xl bg-white/15 text-4xl backdrop-blur">{persona.emoji}</span>
                  <div>
                    <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-sage-300">
                      <Trophy className="h-3.5 w-3.5" /> Your travel personality
                    </p>
                    <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">{persona.title}</h2>
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/80">{persona.line}</p>
                  </div>
                </div>
              </div>

              {/* Matches */}
              <h3 className="mt-10 flex items-center gap-2 font-display text-2xl font-bold text-charcoal">
                <Sparkles className="h-5 w-5 text-forest-600" /> Your best-matching destinations
              </h3>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {results.map((d, i) => (
                  <Link
                    key={d.id}
                    to={`/destination/${d.id}`}
                    className={`clay group flex items-center gap-4 p-4 transition-all hover:-translate-y-1 hover:shadow-glass ${i === 0 ? 'ring-2 ring-forest-600' : ''}`}
                  >
                    <img src={d.image} alt={d.name} loading="lazy" className="h-20 w-20 shrink-0 rounded-2xl object-cover" />
                    <div className="min-w-0">
                      <p className="flex items-center gap-1.5 text-xs font-bold text-mountain-500">
                        {i === 0 ? <><Sparkles className="h-3 w-3" /> Top match</> : `Match #${i + 1}`}
                      </p>
                      <p className="truncate font-display text-lg font-bold text-charcoal">{d.name}</p>
                      <p className="flex items-center gap-1 text-xs text-charcoal/60"><MapPin className="h-3 w-3" /> {d.district}</p>
                    </div>
                  </Link>
                ))}
              </div>

              {/* CTAs */}
              <div className="glass mt-10 rounded-4xl p-6 text-center sm:p-8">
                <h4 className="font-display text-xl font-bold text-charcoal">Ready to plan it as {persona.title.replace('The ', 'a ')}?</h4>
                <p className="mx-auto mt-2 max-w-md text-sm text-charcoal/65">
                  Send your top match straight into the trip planner — we'll build a day-wise itinerary around
                  {' '}{top.name} and places like it.
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-3">
                  <Link to="/planner" state={{ destinationIds: [top.id], interests: [...new Set(results.flatMap((d) => d.tags))] }} className="btn-primary">
                    <Compass className="h-4 w-4" /> Plan a trip to {top.name}
                  </Link>
                  <Link to={`/destination/${top.id}`} className="btn-secondary">
                    <Mountain className="h-4 w-4" /> Read the {top.name} guide
                  </Link>
                  <button onClick={restart} className="btn-ghost">
                    <RotateCcw className="h-4 w-4" /> Retake quiz
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </div>
  );
}
