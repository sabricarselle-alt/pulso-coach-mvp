import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useCreateRecommendation } from '@workspace/api-client-react';
import type { CheckInInput, Recommendation } from '@workspace/api-client-react';
import { CheckInInputDiscomfort, CheckInInputEnergyLevel, CheckInInputLastWorkout, CheckInInputMotivation } from '@workspace/api-client-react';
import { Activity, ArrowRight, Check, ChevronDown, CircleAlert, Clock3, HeartPulse, Leaf, RotateCcw, ShieldCheck, Sparkles, SunMedium, Waves } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { FormEvent, ReactNode } from 'react';
import { Route, Switch, Router as WouterRouter } from 'wouter';
import NotFound from '@/pages/not-found';
import './index.css';

const queryClient = new QueryClient();
const initial: CheckInInput = { fitnessGoal: '', sleepHours: 7, energyLevel: CheckInInputEnergyLevel.Media, motivation: CheckInInputMotivation.Media, discomfort: CheckInInputDiscomfort.Ninguno, availableMinutes: 30, lastWorkout: CheckInInputLastWorkout.Descanso, additionalComment: '' };

const energy = [
  { value: CheckInInputEnergyLevel.Muy_baja, label: 'Muy baja', note: 'Necesito bajar el ritmo' },
  { value: CheckInInputEnergyLevel.Baja, label: 'Baja', note: 'Me muevo con calma' },
  { value: CheckInInputEnergyLevel.Media, label: 'Media', note: 'Estoy en equilibrio' },
  { value: CheckInInputEnergyLevel.Alta, label: 'Alta', note: 'Tengo buena chispa' },
];
const motivation = Object.values(CheckInInputMotivation).map((value) => ({ value, label: value }));
const discomfort = Object.values(CheckInInputDiscomfort).map((value) => ({ value, label: value }));
const workout = Object.values(CheckInInputLastWorkout).map((value) => ({ value, label: value }));

function SectionLabel({ eyebrow, title, detail }: { eyebrow: string; title: string; detail?: string }) {
  return <div className="mb-5"><p className="mb-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-primary">{eyebrow}</p><h2 className="font-display text-[1.65rem] leading-tight">{title}</h2>{detail && <p className="mt-1.5 text-sm leading-6 text-muted-foreground">{detail}</p>}</div>;
}

function SelectField({ label, value, onChange, options, testId }: { label: string; value: string; onChange: (value: string) => void; options: Array<{ value: string; label: string }>; testId: string }) {
  return <label className="group block"><span className="mb-2 block text-[13px] font-semibold">{label}</span><span className="relative block"><select aria-label={label} data-testid={testId} value={value} onChange={(event) => onChange(event.target.value)} className="h-12 w-full appearance-none rounded-2xl border border-border bg-background/65 px-4 pr-10 text-sm outline-none transition-colors focus:border-primary focus:ring-4 focus:ring-primary/10">{options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}</select><ChevronDown aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground transition-transform group-focus-within:rotate-180" /></span></label>;
}

function Choice({ value, selected, label, note, onSelect }: { value: string; selected: boolean; label: string; note?: string; onSelect: (value: string) => void }) {
  return <button type="button" data-testid={`button-energy-${value.toLowerCase().replaceAll(' ', '-')}`} aria-pressed={selected} onClick={() => onSelect(value)} className={`relative min-h-[84px] flex-1 rounded-2xl border px-3 py-3 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50 ${selected ? 'border-primary bg-secondary text-secondary-foreground shadow-[0_8px_20px_rgba(34,116,93,0.11)]' : 'border-border bg-background/55'}`}>{selected && <span className="absolute right-3 top-3 flex size-5 items-center justify-center rounded-full bg-primary text-primary-foreground"><Check className="size-3.5" strokeWidth={3} /></span>}<span className="block pr-5 text-sm font-bold">{label}</span>{note && <span className="mt-1 block text-[11px] leading-4 text-muted-foreground">{note}</span>}</button>;
}

function Metric({ icon, label, value, testId }: { icon: ReactNode; label: string; value: string; testId: string }) {
  return <div className="rounded-2xl border border-border/80 bg-background/65 px-4 py-3.5" data-testid={testId}><div className="mb-2 flex items-center gap-2 text-muted-foreground">{icon}<span className="text-[11px] font-bold uppercase tracking-[0.12em]">{label}</span></div><p className="font-display text-2xl">{value}</p></div>;
}

function RecommendationPanel({ result, onReset }: { result: Recommendation; onReset: () => void }) {
  const blocked = result.blocked;
  return <section className={`result-reveal overflow-hidden rounded-[2rem] border p-6 shadow-[var(--shadow-card)] sm:p-8 ${blocked ? 'border-[#e6c6ae] bg-[#fff8f1]' : 'border-[#b8d9ca] bg-[#f3fbf5]'}`} data-testid="result-recommendation">
    <div className="flex items-start justify-between gap-4"><div><div className={`mb-4 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-bold ${blocked ? 'bg-[#f6dfcf] text-[#965a35]' : 'bg-[#dcefe2] text-[#287255]'}`} data-testid="status-recommendation">{blocked ? <CircleAlert className="size-3.5" /> : <ShieldCheck className="size-3.5" />}{blocked ? 'Pausa protectora' : result.demo ? 'Modo demo' : 'Recomendación lista'}</div><p className="mb-2 text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground">Lo que escuchamos hoy</p><h2 className="max-w-xl font-display text-[2.25rem] leading-[1.05] sm:text-[2.8rem]" data-testid="text-status-detected">{result.statusDetected}</h2></div><div className={`hidden size-14 shrink-0 items-center justify-center rounded-2xl sm:flex ${blocked ? 'bg-[#f6dfcf] text-[#965a35]' : 'bg-[#dcefe2] text-primary'}`}>{blocked ? <Waves className="size-7" /> : <Leaf className="size-7" />}</div></div>
    <div className="mt-7 grid gap-3 sm:grid-cols-[.75fr_1.25fr]"><div className="rounded-2xl bg-white/60 p-5"><p className="mb-2 text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground">Decisión</p><p className="text-base font-semibold leading-6" data-testid="text-decision">{result.decision}</p></div><div className="rounded-2xl bg-white/60 p-5"><p className="mb-2 text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground">Para este momento</p><p className="font-display text-[1.45rem] leading-snug" data-testid="text-recommendation">{result.recommendation}</p></div></div>
    <div className="mt-3 rounded-2xl border border-black/[.06] bg-white/45 p-5"><p className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground"><Sparkles className="size-3.5 text-primary" />Por qué</p><p className="text-sm leading-6 text-foreground/80" data-testid="text-reason">{result.reason}</p></div>
    <p className="mt-5 border-l-2 border-primary/40 pl-4 text-sm font-medium leading-6" data-testid="text-final-message">{result.finalMessage}</p>
    <button type="button" onClick={onReset} data-testid="button-new-checkin" className="mt-7 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-background/55 px-4 py-2.5 text-sm font-bold text-primary transition-all hover:-translate-y-0.5 hover:bg-background"><RotateCcw className="size-4" /> Hacer otro check-in</button>
  </section>;
}

function Home() {
  const [form, setForm] = useState<CheckInInput>(initial);
  const [result, setResult] = useState<Recommendation | null>(null);
  const mutation = useCreateRecommendation({ mutation: { onSuccess: (data) => setResult(data) } });
  const greeting = useMemo(() => { const hour = new Date().getHours(); return hour < 12 ? 'Buenos días' : hour < 19 ? 'Buenas tardes' : 'Buenas noches'; }, []);
  const update = <K extends keyof CheckInInput>(key: K, value: CheckInInput[K]) => setForm((current) => ({ ...current, [key]: value }));
  const submit = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); mutation.mutate({ data: { ...form, fitnessGoal: form.fitnessGoal.trim(), additionalComment: form.additionalComment?.trim() || undefined } }); };
  const reset = () => { setResult(null); mutation.reset(); window.scrollTo({ top: 0, behavior: 'smooth' }); };

  return <main className="pulso-page"><div className="pulso-shell mx-auto max-w-6xl px-5 pb-14 sm:px-8 lg:px-12">
    <header className="flex items-center justify-between py-6 sm:py-8"><div className="flex items-center gap-3" data-testid="brand-pulso"><div className="flex size-10 items-center justify-center rounded-[14px] bg-primary text-primary-foreground shadow-[0_7px_18px_rgba(28,111,87,.18)]"><HeartPulse className="size-5" strokeWidth={2.5} /></div><div><p className="font-display text-xl leading-none tracking-tight">PULSO</p><p className="mt-1 text-[9px] font-bold uppercase tracking-[0.25em] text-muted-foreground">Coach personal</p></div></div><div className="hidden items-center gap-2 rounded-full border border-border/80 bg-card/60 px-3 py-2 text-xs font-semibold text-muted-foreground sm:flex"><span className="size-2 rounded-full bg-[#72b994]" /> Tu ritmo, hoy</div></header>
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(360px,440px)] lg:items-start lg:gap-16"><div className="pt-5 lg:sticky lg:top-8"><div className="rise-in inline-flex items-center gap-2 rounded-full border border-primary/15 bg-secondary/70 px-3 py-1.5 text-xs font-bold text-primary"><SunMedium className="size-3.5" /> {greeting}, aquí estamos</div><h1 className="rise-in rise-in-delay-1 mt-6 max-w-xl font-display text-[3.35rem] leading-[.99] tracking-[-.035em] sm:text-[4.6rem]">Escuchar tu cuerpo también es <em className="text-primary">entrenar.</em></h1><p className="rise-in rise-in-delay-2 mt-6 max-w-lg text-base leading-7 text-muted-foreground sm:text-lg">Cuéntame cómo llegas hoy. Ajustaremos tu movimiento a tu energía real, sin presión y sin castigos.</p><div className="rise-in rise-in-delay-3 mt-9 hidden max-w-sm items-center gap-4 border-t border-border/80 pt-5 sm:flex"><div className="flex size-11 items-center justify-center rounded-2xl bg-[#f6e5c6] text-[#a06e2d]"><Activity className="size-5" /></div><p className="text-sm leading-5 text-muted-foreground">Una recomendación segura puede ser intensa, suave o simplemente descansar.</p></div></div>
    <div className="space-y-5">{!result && <form onSubmit={submit} className="rise-in rounded-[2rem] border border-border/80 bg-card/75 p-5 shadow-[var(--shadow-card)] backdrop-blur-sm sm:p-7" data-testid="form-daily-checkin"><div className="mb-8 flex items-start justify-between gap-4"><SectionLabel eyebrow="Check-in diario" title="¿Cómo estás llegando?" detail="Toma menos de un minuto. No hay respuestas correctas." /><span className="rounded-full bg-muted px-2.5 py-1 text-[10px] font-bold text-muted-foreground">01 / 01</span></div><div className="space-y-7">
      <label className="block"><span className="mb-2 block text-[13px] font-semibold">¿En qué quieres enfocarte?</span><input required minLength={1} value={form.fitnessGoal} onChange={(event) => update('fitnessGoal', event.target.value)} placeholder="Ej. ganar fuerza, sentirme más ágil..." data-testid="input-fitness-goal" className="h-12 w-full rounded-2xl border border-border bg-background/65 px-4 text-sm outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary focus:ring-4 focus:ring-primary/10" /></label>
      <div><div className="mb-3"><p className="text-[13px] font-semibold">¿Cómo está tu energía?</p><p className="mt-1 text-xs text-muted-foreground">Sé honesto, nos ayuda a cuidarte.</p></div><div className="flex gap-2" data-testid="group-energy-level">{energy.map((option) => <Choice key={option.value} {...option} selected={form.energyLevel === option.value} onSelect={(value) => update('energyLevel', value as CheckInInput['energyLevel'])} />)}</div></div>
      <div className="grid gap-5 sm:grid-cols-2"><label className="block"><span className="mb-2 block text-[13px] font-semibold">Horas de sueño</span><div className="flex h-12 items-center gap-3 rounded-2xl border border-border bg-background/65 px-4 focus-within:border-primary focus-within:ring-4 focus-within:ring-primary/10"><input aria-label="Horas de sueño" type="range" min="0" max="12" step="0.5" value={form.sleepHours} onChange={(event) => update('sleepHours', Number(event.target.value))} data-testid="input-sleep-hours" className="h-1.5 min-w-0 flex-1 cursor-pointer accent-[hsl(var(--primary))]" /><span className="w-9 text-right text-sm font-bold text-primary">{form.sleepHours}</span></div></label><Metric icon={<Clock3 className="size-4" />} label="Tiempo disponible" value={`${form.availableMinutes} min`} testId="metric-available-time" /></div>
      <div className="grid gap-5 sm:grid-cols-2"><SelectField label="Motivación" value={form.motivation} onChange={(value) => update('motivation', value as CheckInInput['motivation'])} options={motivation} testId="select-motivation" /><SelectField label="Molestias o dolor" value={form.discomfort} onChange={(value) => update('discomfort', value as CheckInInput['discomfort'])} options={discomfort} testId="select-discomfort" /></div>
      <div className="grid gap-5 sm:grid-cols-2"><label className="block"><span className="mb-2 block text-[13px] font-semibold">Minutos disponibles</span><div className="relative"><input required type="number" min="0" max="1440" value={form.availableMinutes} onChange={(event) => update('availableMinutes', Number(event.target.value))} data-testid="input-available-minutes" className="h-12 w-full rounded-2xl border border-border bg-background/65 px-4 pr-16 text-sm outline-none transition-colors focus:border-primary focus:ring-4 focus:ring-primary/10" /><span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-muted-foreground">min.</span></div></label><SelectField label="Último entrenamiento" value={form.lastWorkout} onChange={(value) => update('lastWorkout', value as CheckInInput['lastWorkout'])} options={workout} testId="select-last-workout" /></div>
      <label className="block"><span className="mb-2 block text-[13px] font-semibold">Algo más que quieras contarme <span className="font-normal text-muted-foreground">(opcional)</span></span><textarea value={form.additionalComment} onChange={(event) => update('additionalComment', event.target.value)} placeholder="Cómo te sientes, qué necesitas..." rows={3} data-testid="input-additional-comment" className="w-full resize-none rounded-2xl border border-border bg-background/65 px-4 py-3 text-sm leading-6 outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary focus:ring-4 focus:ring-primary/10" /></label>
    </div>{mutation.isError && <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#e6c6ae] bg-[#fff8f1] p-4 text-sm text-[#8b5737]" data-testid="state-error"><CircleAlert className="mt-0.5 size-4 shrink-0" /><div><p className="font-bold">No pudimos leer tu check-in</p><p className="mt-1 leading-5">Revisa tu conexión e inténtalo de nuevo. Tu información sigue aquí.</p></div></div>}<button type="submit" disabled={mutation.isPending} data-testid="button-submit-checkin" className="mt-7 flex h-13 w-full items-center justify-center gap-2 rounded-2xl bg-primary px-5 text-sm font-bold text-primary-foreground shadow-[0_10px_22px_rgba(28,111,87,.17)] transition-all hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-75">{mutation.isPending ? <><span className="size-4 rounded-full border-2 border-primary-foreground/35 border-t-primary-foreground soft-pulse" /> Preparando tu recomendación...</> : <>Ver mi recomendación <ArrowRight className="size-4" /></>}</button></form>}
      {mutation.isPending && <div className="rounded-[2rem] border border-border/80 bg-card/70 p-6 shadow-[var(--shadow-card)]" data-testid="state-loading"><div className="space-y-4"><div className="h-3 w-28 rounded-full bg-muted soft-pulse" /><div className="h-8 w-4/5 rounded-lg bg-muted soft-pulse" /><div className="h-20 rounded-2xl bg-muted/70 soft-pulse" /><p className="pt-1 text-sm text-muted-foreground">Escuchando los datos que compartiste...</p></div></div>}
      {result && !mutation.isPending && <RecommendationPanel result={result} onReset={reset} />}
    </div></div>
    <footer className="mt-12 flex flex-col gap-2 border-t border-border/70 pt-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between"><p className="flex items-center gap-2"><ShieldCheck className="size-3.5 text-primary" /> Tu bienestar primero. Siempre.</p><p>Un día a la vez · Sin culpa, con pulso</p></footer>
  </div></main>;
}

function Router() {
  return <Switch><Route path="/" component={Home} /><Route component={NotFound} /></Switch>;
}

function App() {
  return <QueryClientProvider client={queryClient}><WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}><Router /></WouterRouter></QueryClientProvider>;
}

export default App;