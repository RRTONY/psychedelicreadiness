/**
 * PSYCHEDELIC READINESS INDEX — DATA
 * 25 plant medicines, 6 domains, 50+ readiness questions.
 * Know Before You Go.
 */

import {
  Atom,
  Bean,
  Brain,
  Cannabis,
  ChartColumn,
  Cigarette,
  Cloud,
  Clover,
  Dna,
  Droplet,
  Earth,
  Eye,
  Feather,
  Flame,
  FlaskConical,
  Flower,
  Flower2,
  Gem,
  Heart,
  HeartHandshake,
  HeartPulse,
  Hospital,
  Leaf,
  LeafyGreen,
  Microscope,
  Moon,
  Mountain,
  Nut,
  Pill,
  RefreshCw,
  Skull,
  Sparkles,
  Sprout,
  Sun,
  Syringe,
  Target,
  Telescope,
  TreeDeciduous,
  TreePalm,
  TreePine,
  TriangleAlert,
  WandSparkles,
  Wind,
  Zap,
  type LucideIcon,
} from "lucide-react";

export type DimKey = "medical" | "pharmacological" | "psychological" | "intention" | "setting" | "integration";

/** The six PRI dimensions, in their standard order. */
export const DIMS: DimKey[] = ["medical", "pharmacological", "psychological", "intention", "setting", "integration"];

export interface Medicine {
  id: string;
  name: string;
  latin: string;
  icon: LucideIcon;
  src: string;
  intensity: number;
  dims: Record<DimKey, number>;
  overview: string;
  therapeutic: string;
  tradition: string;
  readiness: string;
  pricing: { amount: string; label: string }[];
  providers: string;
  tags: string[];
  image?: string;
  complexityLevel?: string;
  complexityJustification?: string;
  /**
   * The warning box text when `SAFETY_DATA` has no entry for this medicine (otherwise it says
   * "Safety data for this substance has not been reviewed yet"). Added 2026-11-11 for the 14
   * medicines with no SAFETY_DATA entry, re-using only sentences already on each card (their
   * `readiness` / `overview` text); pending clinical review.
   */
  safetyWarning?: string;
}

import type { MedicineSafety } from './pri-safety-data';

/**
 * Medicine with safety data merged in at runtime. `safetyReviewed` is false when the medicine
 * has no `SAFETY_DATA` entry: its lists are then empty (never placeholder rows that would be
 * counted as real contraindications) and the profile says the data isn't reviewed yet.
 */
export type MedicineWithSafety = Medicine & MedicineSafety & { safetyReviewed: boolean };

export interface Question {
  dim: DimKey;
  category: string;
  text: string;
  /** "hard_stop" = any low answer triggers Red; "caution" = low triggers Yellow; "standard" = normal scoring */
  severity?: "hard_stop" | "caution" | "standard";
  /** If set, a licensed/regulated facilitator provides this — user can score 10 automatically */
  facilitatedNote?: string;
}

/** Pathway & Access preference questions — not part of readiness scoring, used for facility matching */
export interface PathwayQuestion {
  id: string;
  text: string;
  lowLabel: string;
  highLabel: string;
  note?: string;
}

export const DIM_LABELS: Record<DimKey, string> = {
  medical: "Body & Health",
  pharmacological: "Medications & Safety",
  psychological: "Mind & History",
  intention: "Why You're Going",
  setting: "Who & Where",
  integration: "What Comes After",
};

export const DIM_ICONS: Record<DimKey, LucideIcon> = {
  medical: Hospital,
  pharmacological: Pill,
  psychological: Brain,
  intention: Target,
  setting: Earth,
  integration: RefreshCw,
};

export const SLIDER_LABELS = [
  "Not at all like me",
  "Rarely true",
  "Sometimes true",
  "Often true",
  "Completely true",
];

/** MAO-B Interaction Matrix — the Parkinson's drug interaction most people miss */
export interface MAOBInteraction {
  compound: string;
  interaction: string;
  riskLevel: "hard_stop" | "caution" | "caution_md" | "data_limited";
  riskLabel: string;
}

export const MAOB_INTERACTIONS: MAOBInteraction[] = [
  { compound: "DMT / Ayahuasca", interaction: "High potentiation risk — MAO enzymes metabolize tryptamines; inhibition makes DMT unpredictably potent", riskLevel: "hard_stop", riskLabel: "Hard Stop" },
  { compound: "5-MeO-DMT", interaction: "High potentiation + serotonin toxicity risk — case reports of severe agitation, hyperthermia, rhabdomyolysis", riskLevel: "hard_stop", riskLabel: "Hard Stop" },
  { compound: "MDMA", interaction: "Hypertensive crisis, serotonin syndrome — stimulant + MAOI combination potentially fatal", riskLevel: "hard_stop", riskLabel: "Hard Stop" },
  { compound: "Psilocybin", interaction: "Possible attenuation or potentiation; unpredictable — elevated serotonin from MAO blockade may alter response", riskLevel: "hard_stop", riskLabel: "Hard Stop" },
  { compound: "LSD", interaction: "Direct clinical evidence for LSD with selective MAO-B inhibitors is limited. Avoid combining and consult your prescriber.", riskLevel: "hard_stop", riskLabel: "Hard Stop" },
  { compound: "Mescaline", interaction: "Direct clinical evidence for mescaline with selective MAO-B inhibitors is limited. Avoid combining and consult your prescriber.", riskLevel: "hard_stop", riskLabel: "Hard Stop" },
];

/**
 * What a "Hard Stop" badge means, shown under both interaction tables. Rows that say Hard Stop and
 * also give a taper or washout read as a contradiction without it (QA, 2026-11-13; approved).
 */
export const HARD_STOP_MEANING =
  "Hard Stop means never combine it with a psychedelic while you are taking it. Only stop or taper a medicine with your prescriber.";

/** Wash-out guidance for MAO-B inhibitors */
export const MAOB_WASHOUT = {
  selegiline: { halfLife: "~10 hours", recoveryTime: "2–3 weeks (irreversible MAO inhibition)", note: "Cessation must be supervised by neurologist — abrupt discontinuation in Parkinson's patients carries serious risk" },
  rasagiline: { halfLife: "0.6–2 hours terminal (EMA); 3 hours mean at steady state (U.S. label)", recoveryTime: "2–3 weeks (irreversible)", note: "Irreversible MAO-B inhibition outlasts the plasma half-life. Consult your neurologist before changing treatment." },
  safinamide: { halfLife: "~20–26 hours", recoveryTime: "1–2 weeks (reversible)", note: "Newer agent with reversible MAO-B inhibition. Shorter recovery but still requires medical supervision" },
};

/** Medication interaction categories */
export interface MedInteraction {
  /**
   * The badge shown on the Medication Interaction Guide. It used to be guessed from words in
   * `risk` ("LIFE-THREATENING", "ABSOLUTE", "Seizure"), which contradicted the text on three rows
   * (SSRIs / SNRIs, MAOIs, MAO-B Inhibitors; review of 2026-11-11). It is set per row now. MAOIs and
   * MAO-B Inhibitors were moved to "hard_stop" to match their own text ("Hard stop for all
   * psychedelics"; the MAO-B matrix's Hard Stops), the cautious direction. Every MAO-B matrix row
   * is Hard Stop too, so the matrix agrees with this label (approved 2026-11-13).
   */
  label: "hard_stop" | "caution";
  category: string;
  medications: string;
  risk: string;
  guidance: string;
}

export const MEDICATION_INTERACTIONS: MedInteraction[] = [
  { label: "hard_stop", category: "SSRIs / SNRIs", medications: "Fluoxetine, sertraline, paroxetine, citalopram, venlafaxine, duloxetine", risk: "Attenuates psilocybin/LSD effects. LIFE-THREATENING serotonin syndrome with ayahuasca.", guidance: "Do not combine with ayahuasca. There is no universal washout interval. The prescriber must evaluate the specific drug and its active metabolites. Do not stop or taper medication on your own." },
  { label: "hard_stop", category: "MAOIs (non-selective)", medications: "Phenelzine (Nardil), tranylcypromine (Parnate), isocarboxazid (Marplan)", risk: "Dangerous potentiation of all serotonergic psychedelics. Hypertensive crisis.", guidance: "Avoid combining. Ask your prescriber about drug-specific interactions. Do not stop or taper medication on your own." },
  { label: "hard_stop", category: "MAO-B Inhibitors", medications: "Selegiline (Eldepryl/Zelapar), rasagiline (Azilect), safinamide (Xadago)", risk: "High potentiation of DMT/5-MeO-DMT/MDMA. Unpredictable with psilocybin/LSD.", guidance: "See MAO-B Interaction Matrix. Neurologist must supervise any changes." },
  { label: "hard_stop", category: "Lithium", medications: "Lithium carbonate, lithium citrate", risk: "Seizure risk — ABSOLUTE contraindication with all classic psychedelics.", guidance: "Hard stop. No exceptions. Do not combine under any circumstances." },
  { label: "caution", category: "Stimulants", medications: "Amphetamine (Adderall), methylphenidate (Ritalin), lisdexamfetamine (Vyvanse)", risk: "Increased heart rate and blood pressure. Autonomic instability.", guidance: "Ask your prescriber about the interaction. Do not skip or change a prescribed dose on your own." },
  { label: "caution", category: "Antipsychotics", medications: "Quetiapine, olanzapine, risperidone, aripiprazole, haloperidol", risk: "Block psychedelic effects via 5-HT2A antagonism. May indicate contraindicated conditions.", guidance: "Discuss both the medication and the underlying diagnosis with your prescriber. Do not change treatment on your own." },
  { label: "hard_stop", category: "Tramadol", medications: "Tramadol, tapentadol", risk: "Seizure risk + serotonin syndrome risk with all psychedelics.", guidance: "Hard stop. Do not combine." },
  { label: "caution", category: "Supplements to Flag", medications: "St. John's Wort, 5-HTP, Syrian rue (Peganum harmala), high-dose tryptophan", risk: "Serotonergic load increases serotonin syndrome risk.", guidance: "Tell your clinician about any supplements you take. Syrian rue contains MAO-A inhibitors." },
];

/** Score interpretation matrix */
export interface ScoreProfile {
  label: string;
  meaning: string;
  color: string;
}

export const SCORE_PROFILES: ScoreProfile[] = [
  { label: "All Green", meaning: "You've done the work. Go with good people and a clear intention.", color: "#22c55e" },
  { label: "1–2 Yellow", meaning: "Close. Talk to a provider about the yellow items before you move forward.", color: "#eab308" },
  { label: "3+ Yellow", meaning: "Real preparation needed. This isn't a no — it's a not yet.", color: "#f97316" },
  { label: "Any Red", meaning: "Stop and talk to a doctor or licensed clinician before anything else.", color: "#ef4444" },
  { label: "Multiple Red", meaning: "This is not the right time. Come back in 6–12 months. That's not failure — that's honesty.", color: "#dc2626" },
];

/** Crisis resources */
export const CRISIS_RESOURCES = [
  { name: "Fireside Project Psychedelic Support Line", contact: "62-FIRESIDE (623-473-7433)" },
  { name: "SAMHSA National Helpline", contact: "1-800-662-4357" },
  { name: "988 Suicide & Crisis Lifeline", contact: "Call or text 988" },
];

/** Integration resources by tier */
export const INTEGRATION_RESOURCES = [
  { tier: "Peer Support (Free)", resources: "Integration Circles, MAPS-affiliated groups, Fireside Project crisis line" },
  { tier: "Professional ($150–$350/hr)", resources: "Certified psychedelic integration therapists (MAPS-trained, Fluence-certified)" },
  { tier: "Retreat with Integration ($2,500–$8,000)", resources: "Soltara, Rythmia, Temple of the Way of Light — multi-day programs with pre/post integration" },
  { tier: "Digital Tools ($30–$150/mo)", resources: "Wavepaths, Eana, Innerwell" },
];

export const MEDICINES: Medicine[] = [
  { id:"psilocybin",name:"Psilocybin Mushrooms",latin:"Psilocybe cubensis & spp.",icon:Sparkles,src:"Fungal",intensity:.65,dims:{medical:.7,pharmacological:.8,psychological:.8,intention:.7,setting:.7,integration:.75},overview:"The most clinically researched psychedelic. Acts as serotonin 5-HT2A agonist. FDA Breakthrough Therapy designation for depression and PTSD. Produces 4\u20136 hour journeys with profound introspective, emotional, and perceptual shifts.",therapeutic:"Treatment-resistant depression, end-of-life anxiety, addiction (alcohol, tobacco, opioids), OCD, PTSD. Johns Hopkins smoking cessation trials: 80%+ quit rates.",tradition:"Mazatec velada ceremonies (Maria Sabina lineage), Aztec teonan\u00e1catl. Now central to modern western therapeutic containers.",readiness:"Moderate. Requires psychological stability, no personal/family psychosis history, supportive set and setting, trusted guide.",pricing:[{amount:"$150\u2013$400",label:"Facilitated ceremony"},{amount:"$2,000\u2013$8,000",label:"Therapeutic program"},{amount:"$50\u2013$150",label:"Microdose monthly"}],providers:"Recommended: MycoMedica (Stamets lineage), Synthesis Retreat (Netherlands), Beckley Retreats. FDA trials: Johns Hopkins, NYU, MAPS.",tags:["clinical","gentle","micro"] },
  { id:"ayahuasca",name:"Ayahuasca",latin:"Banisteriopsis caapi + Psychotria viridis",icon:Leaf,src:"Vine + Leaf",intensity:.9,dims:{medical:.8,pharmacological:.95,psychological:.95,intention:.9,setting:.95,integration:.9},overview:"The vine of the soul. DMT-containing brew requiring MAO inhibition. Produces 4\u20138 hour cathartic ceremonies with visions, purging, and deep emotional processing.",therapeutic:"PTSD, trauma, depression, addiction. Brazil observational studies: 80%+ reduction in addiction severity. Profound for complex trauma and grief.",tradition:"Amazon basin: Shipibo, Shuar, Yawanpi lineages (1,000+ years). Santo Daime and Uni\u00e3o do Vegetal churches.",readiness:"High. Requires 2-week tyramine-free diet, no SSRIs/MAOIs, cardiac screening, qualified curandero.",pricing:[{amount:"$1,500\u2013$4,000",label:"Retreat (4\u20137 night)"},{amount:"$3,000\u2013$12,000",label:"Temple in Peru"},{amount:"$200\u2013$600",label:"Local ceremony"}],providers:"Recommended: Temple of the Way of Light, Rythmia (Costa Rica), Arkana (Peru).",tags:["ceremony","intense"] },
  { id:"mdma",name:"MDMA Therapy",latin:"3,4-methylenedioxymethamphetamine",icon:HeartHandshake,src:"Synthetic empathogen",intensity:.55,dims:{medical:.5,pharmacological:.7,psychological:.85,intention:.6,setting:.6,integration:.65},overview:"Empathogen-entactogen. Reduces amygdala hyperactivity while increasing oxytocin, creating a window of heightened empathy and reduced fear ideal for trauma processing. FDA Phase 3.",therapeutic:"PTSD: 67\u201371% no longer meet diagnostic criteria after 3 sessions (MAPS Phase 3). Couples therapy, autism social anxiety.",tradition:"Developed by Alexander Shulgin. Therapeutic use pioneered by Ann Shulgin and MAPS. Originally used by couples therapists before 1985 scheduling.",readiness:"Moderate. Cardiovascular screening essential. Contraindicated with bipolar I, schizophrenia, many psychiatric meds.",pricing:[{amount:"$3,500\u2013$7,500",label:"Clinical trial"},{amount:"$8,000\u2013$15,000",label:"Private therapeutic"},{amount:"$500\u2013$1,500",label:"Underground session"}],providers:"MAPS Clinical Trials: maps.org. IFS-MDMA practitioners: Bessel van der Kolk network.",tags:["clinical","gentle"] },
  { id:"ketamine",name:"Ketamine",latin:"Esketamine / Racemic ketamine",icon:Pill,src:"Synthetic (dissociative)",intensity:.5,dims:{medical:.6,pharmacological:.5,psychological:.65,intention:.45,setting:.45,integration:.55},overview:"Only FDA-approved and DEA-legal psychedelic-adjacent therapy in the US. NMDA receptor antagonist producing dreamlike dissociative states lasting 45\u201390 minutes. Spravato (esketamine nasal spray) approved for treatment-resistant depression. At low doses, ketamine acts as a powerful nervous system regulator, creating calm and potentially resetting an overactive, hypervigilant nervous system. The therapeutic effects begin rapidly after administration and continue to increase neuroplasticity for days to weeks \u2014 loosening stuck patterns of thoughts, behaviors, and emotional responses. At higher doses, the psychedelic experience facilitates an altered state of consciousness allowing deeper access to emotions, memories, and internal insight. Patients often report greater clarity, perspective, and connection with what practitioners call \u2018inner healing intelligence.\u2019",therapeutic:"Treatment-resistant depression, suicidal ideation, PTSD, anxiety, chronic pain, OCD. Most accessible legal psychedelic option. Ketamine-Assisted Psychotherapy (KAP) combines low-dose ketamine with structured psychotherapy \u2014 particularly Internal Family Systems (IFS) therapy \u2014 to deepen the therapeutic window. IFS views the mind as interconnected parts: protective managers, wounded exiles, and the core Self. Ketamine softens protective defenses, allowing access to buried emotions and memories that talk therapy alone may not reach. KAP is structured around three phases: preparation (setting intentions, building safety, reviewing health history), medicine session (2 hours, IM injection starting at 10\u201315mg, guided IFS facilitation, 2\u20134 doses per session), and integration (weekly or biweekly sessions translating insights into lasting change). Particularly effective for complex PTSD, developmental trauma, and treatment-resistant conditions.",tradition:"Developed 1962 (Parke-Davis). Vietnam War anesthetic. Therapeutic use pioneered by John Lilly and Stanislav Grof. Modern KAP practice integrates evidence-based psychotherapy frameworks \u2014 particularly IFS (developed by Richard Schwartz) \u2014 with ketamine\u2019s neuroplasticity window. IFS is especially helpful for developmental trauma, abuse, neglect (Complex PTSD), anxiety, depression, and addiction. From an IFS perspective, there is nothing pathologic about protective parts \u2014 they developed in response to life experience and carry burdens that can be released through compassionate therapeutic work.",readiness:"Low-Moderate. Most accessible starting point. Physician evaluation required. Pre-session: no alcohol/cannabis/substances 3 days prior, medications discussed 72 hours before, no food 2 hours before, limit caffeine. Arrange transportation \u2014 cannot drive 4\u20136 hours after. Post-session: rest for the day, journal while fresh, avoid major decisions for 24 hours, attend integration session.",pricing:[{amount:"$400\u2013$800",label:"IV infusion session"},{amount:"$2,400\u2013$4,800",label:"6-session protocol"},{amount:"$800/mo",label:"Spravato in-office"},{amount:"$300\u2013$500",label:"KAP session (IM)"}],providers:"National networks: Mindbloom, Numinus, Field Trip. Insurance sometimes covers Spravato. KAP practitioners: Dr. Beverly Reader, MD (IFS + KAP, Los Angeles \u2014 424-532-1552). American Society of Ketamine Physicians. Ketamine Research Foundation.",tags:["clinical","ketamine-assisted psychotherapy","internal family systems"] },
  { id:"lsd",name:"LSD",latin:"Lysergic acid diethylamide",icon:WandSparkles,src:"Synthetic (ergot)",intensity:.8,dims:{medical:.9,pharmacological:.75,psychological:.7,intention:.8,setting:.8,integration:.7},overview:"Albert Hofmann 1943 discovery. 8\u201312 hour duration. Powerful cognitive and perceptual effects. High potential for meaning-making and creative breakthroughs.",therapeutic:"Anxiety, alcohol dependence (Sandoz-era data), cluster headaches. LSD-assisted psychotherapy research resuming in Switzerland and US.",tradition:"No indigenous tradition. Entirely modern Western. 1960s counterculture, Leary/Kesey era. Now reclaimed therapeutically.",readiness:"High. Long duration demands psychological resilience. Contraindicated with most psychiatric medications.",pricing:[{amount:"$3,000\u2013$8,000",label:"Swiss clinical program"},{amount:"$50\u2013$200",label:"Underground (blotter)"},{amount:"Research",label:"US trials only"}],providers:"Legal: Switzerland (MIND Foundation). COMPASS Pathways synthetic analog trials.",tags:["intense","clinical"] },
  { id:"dmt",name:"DMT / 5-MeO-DMT",latin:"Dimethyltryptamine",icon:Zap,src:"Endogenous + plant",intensity:1.0,dims:{medical:.9,pharmacological:.95,psychological:.8,intention:.9,setting:.9,integration:.85},overview:"The spirit molecule. Endogenously produced, found in hundreds of plants. Smoked DMT: 15\u201320 min intense experience. 5-MeO-DMT: complete ego dissolution within seconds.",therapeutic:"5-MeO-DMT: PTSD, depression, addiction. Hopkins study: 80%+ rated among most meaningful experiences of their lives.",tradition:"Ayahuasca contains DMT. Standalone from Jurema, Acacia. 5-MeO: Sonoran Desert Toad ceremony from 1980s.",readiness:"Extreme. Requires prior psychedelic experience, psychological grounding, no psychiatric contraindications. Complete surrender required.",pricing:[{amount:"$500\u2013$2,500",label:"Facilitated 5-MeO session"},{amount:"$2,000\u2013$6,000",label:"Retreat setting"},{amount:"$15,000+",label:"Luxury private"}],providers:"Mexico (legal): Baja Retreats, Beond. Synthetic 5-MeO recommended over wild-harvested toad.",tags:["intense","ceremony"] },
  { id:"iboga",name:"Iboga (Whole Plant)",latin:"Tabernanthe iboga",icon:TreeDeciduous,src:"Root bark",intensity:.95,dims:{medical:.95,pharmacological:.9,psychological:.95,intention:.9,setting:.95,integration:.9},overview:"The whole root bark of Tabernanthe iboga \u2014 containing ibogaine plus 12+ companion alkaloids (ibogamine, tabernanthine, voacangine, noribogaine) that work synergistically. Bwiti tradition uses the whole plant, never the isolate. The full alkaloid profile produces a deeper, longer (36\u201372 hr), more spiritually complete experience than ibogaine HCl alone. The companion alkaloids modulate cardiac risk differently and provide sustained integration effects.",therapeutic:"Spiritual initiation, addiction interruption (opioid, alcohol, stimulant), life-review visions, existential reset. The full-spectrum alkaloid profile offers broader therapeutic action than ibogaine alone \u2014 particularly for spiritual and psychological dimensions.",tradition:"Bwiti tradition of Gabon and Cameroon. Sacred initiation sacrament of the Fang, Mitsogo, and Babongo peoples. Pygmy origins predating recorded history. The root bark is consumed whole \u2014 never as an isolate \u2014 in multi-day ceremonies guided by N\u2019ganga (initiated healers).",readiness:"Extreme. Full cardiac workup (ECG, QTc, bloodwork, liver panel) mandatory. No methadone/buprenorphine for 7\u201314 days prior. Traditional Bwiti context requires cultural preparation and initiated guide. Duration: 36\u201372 hours.",pricing:[{amount:"$3,000\u2013$8,000",label:"Traditional Bwiti ceremony"},{amount:"$5,000\u2013$15,000",label:"Guided retreat (Gabon)"},{amount:"$8,000\u2013$25,000",label:"Full initiation journey"}],providers:"Traditional: Bwiti House (Gabon), Ebando (Cameroon). Hybrid: Beond (Cancun, offers both). Research: MAPS ibogaine studies.",tags:["intense","ceremony"] },
  { id:"ibogaine",name:"Ibogaine (Isolated Alkaloid)",latin:"Ibogaine hydrochloride (HCl)",icon:FlaskConical,src:"Isolated alkaloid from T. iboga or Voacanga africana",intensity:.92,dims:{medical:.95,pharmacological:.9,psychological:.85,intention:.85,setting:.9,integration:.8},overview:"Ibogaine HCl is the primary psychoactive alkaloid isolated from Tabernanthe iboga root bark. Unlike whole-plant Iboga (which contains 12+ synergistic alkaloids), ibogaine HCl is a single molecule used in clinical addiction treatment. It resets opioid receptors, produces 24\u201336 hour life-review visions, and interrupts addiction at the neurological level. The clinical isolate allows precise dosing and cardiac monitoring but lacks the full-spectrum spiritual depth of whole-plant Iboga.",therapeutic:"Opioid addiction: 50\u201380% report significant reduction after single flood dose. Alcohol, methamphetamine, cocaine, nicotine. PTSD. The isolate is the focus of FDA clinical trials and Western medical research.",tradition:"Western clinical use pioneered by Howard Lotsof (1962), who accidentally discovered ibogaine\u2019s anti-addictive properties. No traditional precedent \u2014 indigenous Bwiti practitioners use whole root bark exclusively. Clinical ibogaine is a Western pharmaceutical adaptation.",readiness:"Extreme. Full cardiac workup (ECG with QTc measurement, comprehensive bloodwork) mandatory. Liver panel required. No methadone/buprenorphine for 7+ days prior. Medical supervision with cardiac monitoring throughout. Duration: 24\u201336 hours.",pricing:[{amount:"$5,000\u2013$12,000",label:"Clinical program"},{amount:"$8,000\u2013$20,000",label:"Luxury medical facility"},{amount:"$12,000\u2013$30,000",label:"Comprehensive detox + integration"}],providers:"Recommended: Beond (Cancun, medical-grade), Clear Sky Recovery (Cancun), Pangea Biomedics, DreamLife (Portugal). Research: MAPS, Delix Therapeutics.",tags:["intense","clinical"] },
  { id:"mescaline",name:"Peyote / Mescaline",latin:"Lophophora williamsii / Echinopsis pachanoi",icon:Sun,src:"Cactus",intensity:.75,dims:{medical:.75,pharmacological:.7,psychological:.7,intention:.8,setting:.8,integration:.75},overview:"Mescaline-containing cacti. 8\u201312 hour journeys. Heart-opening, visionary, deeply connected to nature. Primary action via 5-HT2A partial agonism with unique D1/D2/D3 and adrenergic receptor profile. Agin-Liebes 2021 (n=452): 86% depression improvement, 80% anxiety, 76% PTSD.",therapeutic:"Depression (86% improved), anxiety (80%), PTSD (76%), alcohol use disorder (76%), drug use disorder (68%). Heart-opening qualities distinct from other psychedelics.",tradition:"NAC peyote: protected indigenous sacrament (10,000+ years). San Pedro: Andean mesa tradition, curanderismo lineages.",readiness:"Moderate-High. 8\u201312hr duration demands mental stability. Cardio clearance needed. MAOI/Lithium contraindicated.",pricing:[{amount:"$250\u2013$600",label:"San Pedro day ceremony"},{amount:"$1,500\u2013$5,000",label:"Andean retreat 5-day"},{amount:"Tribal only",label:"NAC peyote"}],providers:"Recommended: Willka Tika (Sacred Valley), Huachuma Way, Blue Morpho.",tags:["ceremony","intense","plant"] },
  { id:"kambo",name:"Kambo",latin:"Phyllomedusa bicolor secretion",icon:Droplet,src:"Amphibian peptide",intensity:.85,dims:{medical:.95,pharmacological:.6,psychological:.6,intention:.65,setting:.75,integration:.5},overview:"Giant monkey frog secretion applied to small burns on skin. Peptides trigger intense 30\u201345 min physiological purge. Not a classical psychedelic. Altered state through physical ordeal.",therapeutic:"Immune system activation, addiction (empirical reports), chronic conditions. Bioactive peptides under UCSF research interest.",tradition:"Matses and Amazon tribes: Peru, Brazil, Colombia. Traditional hunting preparation.",readiness:"Moderate. Cardiac screening required. Not for hypertension, heart conditions, eating disorders.",pricing:[{amount:"$150\u2013$350",label:"Single session"},{amount:"$450\u2013$900",label:"3-session series"},{amount:"$1,500\u2013$4,000",label:"Retreat integration"}],providers:"IAKP (International Association of Kambo Practitioners) registry.",tags:["ceremony","intense"] },
  { id:"rapeh",name:"Rapeh (Hape)",latin:"Nicotiana rustica + sacred admixtures",icon:Wind,src:"Sacred snuff",intensity:.3,dims:{medical:.35,pharmacological:.3,psychological:.4,intention:.3,setting:.3,integration:.3},overview:"Sacred Amazonian snuff: powdered Nicotiana rustica plus tree ash and plant admixtures. Administered via blowpipe to each nostril. 5\u201320 min centering, grounding, and clearing effects.",therapeutic:"Mental clarity, grounding, sinus clearing, energy centering. Paired with ayahuasca or sananga as preparatory medicine.",tradition:"Huni Kuin, Yawanapi, Katukina, Nukini tribes. Masculine medicine with tribal-specific formulations.",readiness:"Low-Moderate. Most accessible entry into Amazonian medicine. Nicotine sensitivity awareness.",pricing:[{amount:"$25\u2013$75",label:"Single application"},{amount:"$100\u2013$300",label:"Ceremony pair"},{amount:"$30\u2013$80",label:"Per gram purchase"}],providers:"Authentic sources: Katukina tribe export, The Senses Healing Retreats.",tags:["gentle","ceremony"] },
  { id:"sananga",name:"Sananga Eye Drops",latin:"Tabernaemontana undulata",icon:Eye,src:"Root bark extract",intensity:.25,dims:{medical:.3,pharmacological:.2,psychological:.45,intention:.25,setting:.25,integration:.25},overview:"Intense eye drops from Tabernaemontana root. Applied directly to eyes \u2014 intense burning 3\u201310 min, followed by visual clarity, emotional release, and energetic clearing.",therapeutic:"Vision improvement (traditional), energetic clearing, emotional release. Growing use in trauma-sensitive therapy preparation.",tradition:"Huni Kuin and Matses peoples. Traditionally before hunting to sharpen vision.",readiness:"Minimal. Perfect entry point \u2014 no psychoactive effect. Only openness to discomfort required.",pricing:[{amount:"$15\u2013$50",label:"Single application"},{amount:"$40\u2013$120",label:"Ceremony pair"},{amount:"$25\u2013$80",label:"Per bottle purchase"}],providers:"Authentic: Huni Kuin Nation direct, Amazon Alchemy.",tags:["gentle","ceremony"] },
  { id:"microdose",name:"Microdosing Protocol",latin:"Sub-perceptual dosing systems",icon:Microscope,src:"Multiple medicines",intensity:.1,dims:{medical:.5,pharmacological:.4,psychological:.4,intention:.2,setting:.2,integration:.35},overview:"Sub-perceptual doses (1/10\u20131/20 full dose) of psilocybin, LSD, or mescaline on schedule (Fadiman 4-day, Stamets stack). Improves mood, creativity, focus, neuroplasticity.",therapeutic:"Depression, ADHD, anxiety, cluster headaches, creativity, productivity. Stamets Stack: psilocybin + lions mane + niacin.",tradition:"Modern Western innovation 2010s. James Fadiman systematized. Mainstream in tech culture.",readiness:"Very Low. Ideal starting point for any readiness level.",pricing:[{amount:"$50\u2013$150",label:"Monthly self-sourced"},{amount:"$200\u2013$600",label:"Coached program/mo"},{amount:"$100/mo",label:"Oregon licensed"}],providers:"Programs: Mindbloom, Numinus, Third Wave Microdosing. Oregon centers: Fluence, InnerTrek.",tags:["micro","gentle","clinical"] },
  { id:"cannabis",name:"Ceremonial Cannabis",latin:"Cannabis sativa / indica",icon:Cannabis,src:"Plant",intensity:.3,dims:{medical:.45,pharmacological:.35,psychological:.5,intention:.3,setting:.3,integration:.3},overview:"High-THC cannabis combined with intention and somatic awareness can serve as a genuine psychedelic primer. CBD-dominant cultivars reduce anxiety and aid integration.",therapeutic:"Anxiety, PTSD adjunct, sleep, pain, creative blocks. Important integration medicine after more intense journeys.",tradition:"Global ancient use: Vedic bhang, Scythian sweat lodges, Rastafarian sacrament, Taoist medicine.",readiness:"Very Low. Legal in most US states. Perfect entry point.",pricing:[{amount:"$10\u2013$60",label:"Per eighth dispensary"},{amount:"$150\u2013$400",label:"Therapeutic session"},{amount:"$200\u2013$800",label:"Intentional retreat"}],providers:"Therapeutic: MAPS cannabis studies, Flow Integrative, Radicle Science.",tags:["gentle","micro"] },
  { id:"cacao",name:"Ceremonial Cacao",latin:"Theobroma cacao",icon:Bean,src:"Sacred bean",intensity:.1,dims:{medical:.2,pharmacological:.15,psychological:.45,intention:.2,setting:.2,integration:.2},overview:"Full-dose ceremonial cacao (40\u201350g) produces gentle heart-opening, mild euphoria, and enhanced presence through theobromine, PEA, and anandamide.",therapeutic:"Heart opening, emotional availability, mild mood elevation, community connection.",tradition:"Mayan and Aztec sacred tradition. Modern ceremonial use revived by Keith Wilson (Guatemala).",readiness:"Minimal. Accessible to virtually everyone. Perfect community medicine.",pricing:[{amount:"$15\u2013$45",label:"Per ceremony dose"},{amount:"$50\u2013$150",label:"Facilitated ceremony"},{amount:"$200\u2013$500",label:"Cacao retreat day"}],providers:"Ceremonial grade: Firefly Chocolate, Ora Cacao, Keiths Cacao (Guatemala).",tags:["gentle"] },
  { id:"amanita",name:"Amanita muscaria",latin:"Fly Agaric mushroom",icon:TreePine,src:"Fungal (muscimol)",intensity:.55,dims:{medical:.65,pharmacological:.5,psychological:.45,intention:.55,setting:.55,integration:.45},overview:"The iconic red-white mushroom. Acts via GABA-A muscimol receptor \u2014 entirely different from psilocybin. Dreamlike, somnolent, dissociative states. Legally unscheduled in most US states.",therapeutic:"Sleep, anxiety, pain. Muscimol research at Eleusis Benefit Corp. Different neural pathway helps where serotonergic medicines fail.",tradition:"Vedic Soma hypothesis (Wasson). Siberian shamanic use: Koryak, Evenki peoples.",readiness:"Low-Moderate. Legal advantage. Dosing requires care.",pricing:[{amount:"$20\u2013$80",label:"Dried caps per dose"},{amount:"$30\u2013$100",label:"Tincture 30ml"},{amount:"$150\u2013$400",label:"Guided session"}],providers:"Vendors: Amanita Dreamer, Mushroom Revival. Legal in all US states except Louisiana.",tags:["gentle","micro"] },
  { id:"huachuma",name:"Huachuma (San Pedro)",latin:"Echinopsis pachanoi",icon:Mountain,src:"Columnar cactus",intensity:.7,dims:{medical:.65,pharmacological:.65,psychological:.75,intention:.75,setting:.75,integration:.7},overview:"Huachuma (the one who teaches) \u2014 Andean San Pedro with gentler mescaline profile. Heart-opening, nature-connected, daytime outdoor ceremonies. 8\u201314 hour journey.",therapeutic:"Heart-opening, nature connection, relational healing, grief, community healing.",tradition:"Andean mesa tradition across Peru and Ecuador. Q'ero and curanderismo lineages.",readiness:"Moderate. Gentler than ayahuasca. Outdoor daytime setting ideal.",pricing:[{amount:"$250\u2013$600",label:"Single day ceremony"},{amount:"$1,500\u2013$4,000",label:"5\u20137 day retreat"},{amount:"$3,000\u2013$9,000",label:"Andean journey"}],providers:"Recommended: Willka Tika (Sacred Valley), Munay Medicine, The Garden of Peace (Ecuador).",tags:["ceremony","gentle"] },
  { id:"salvia",name:"Salvia divinorum",latin:"Sage of the Diviners",icon:Feather,src:"Mint family plant",intensity:.88,dims:{medical:.95,pharmacological:.3,psychological:.3,intention:.8,setting:.8,integration:.6},overview:"Unique kappa-opioid receptor agonist \u2014 entirely different from all other psychedelics. 5\u201320 min intensely dissociative, reality-fracturing.",therapeutic:"Research interest: depression via kappa-opioid pathway, addiction. Limited therapeutic application currently.",tradition:"Mazatec shamanic divination \u2014 fresh leaf quid for velada healing.",readiness:"Moderate-High. Despite short duration, experience can be terrifying. Sitter mandatory.",pricing:[{amount:"$15\u2013$60",label:"Dried leaf per gram"},{amount:"$20\u2013$80",label:"Tincture"},{amount:"Legal",label:"Most US states"}],providers:"Ethnobotanical suppliers. Traditional leaf quid: authentic ceremonial context only.",tags:["intense"] },
  { id:"yopo",name:"Yopo / Vilca",latin:"Anadenanthera peregrina / colubrina",icon:Nut,src:"Seed snuff",intensity:.8,dims:{medical:.8,pharmacological:.7,psychological:.65,intention:.8,setting:.8,integration:.65},overview:"Seed powder containing bufotenine, DMT, and 5-MeO-DMT. Snuffed nasally. 20\u201345 min intense psychedelic with significant physical component.",therapeutic:"Vision and purpose, shamanic healing, deep introspection.",tradition:"South American tribes: Yanomami, Piaroa, Guahibo. Seeds toasted and mixed with lime/ash.",readiness:"High. Intense physical and psychedelic experience.",pricing:[{amount:"$150\u2013$400",label:"Ceremony session"},{amount:"$500\u2013$2,000",label:"Retreat integration"},{amount:"$20\u2013$60",label:"Seeds per dose"}],providers:"Specialist Amazon retreat centers. Harm reduction: Zendo Project.",tags:["intense","ceremony"] },
  { id:"lionsmane",name:"Lion's Mane Stack",latin:"Hericium erinaceus + Stamets protocol",icon:Dna,src:"Medicinal mushroom",intensity:.05,dims:{medical:.55,pharmacological:.2,psychological:.3,intention:.1,setting:.1,integration:.2},overview:"Not psychedelic \u2014 cornerstone of the Stamets Microdosing Stack (psilocybin + lions mane + niacin). Stimulates NGF and BDNF for neuroplasticity.",therapeutic:"Neuroplasticity, cognitive enhancement, nerve regeneration, dementia prevention.",tradition:"TCM: mountain priest mushroom. Centuries of use in China and Japan.",readiness:"None. Supplement. Start anytime.",pricing:[{amount:"$30\u2013$80",label:"Monthly capsules"},{amount:"$20\u2013$50",label:"Powder per 100g"},{amount:"$80\u2013$150",label:"Dual extract tincture"}],providers:"Host Defense (Stamets), Real Mushrooms, Om Mushrooms.",tags:["micro","gentle"] },
  { id:"ibogamic",name:"Iboga Microdose (Root Bark)",latin:"Tabernanthe iboga \u2014 sub-flood dose",icon:Sprout,src:"Root bark (whole plant, low dose)",intensity:.35,dims:{medical:.5,pharmacological:.5,psychological:.55,intention:.5,setting:.5,integration:.45},overview:"Iboga root bark at sub-flood doses \u2014 retaining the full alkaloid profile of the whole plant without the cardiac risk of a flood dose. Stimulant, grounding, mild visionary effects. This is whole-plant Iboga (not isolated ibogaine) at microdose levels. The companion alkaloids provide sustained grounding effects distinct from ibogaine HCl microdosing.",therapeutic:"Post-flood integration, addiction maintenance, mental clarity, grounding, sustained energy. The full-spectrum alkaloid profile at low doses supports longer-term neuroplasticity.",tradition:"Bwiti initiates take small daily doses of root bark after initiation flood. This is the traditional maintenance practice \u2014 always whole plant.",readiness:"Moderate. Cardiac awareness still required even at low doses. Consult practitioner.",pricing:[{amount:"$50\u2013$200",label:"Monthly microdose"},{amount:"$200\u2013$600",label:"Supervised protocol/mo"},{amount:"Included",label:"Post-flood programs"}],providers:"Beond (post-flood maintenance), Ambio Life Sciences, Bwiti House.",tags:["micro","gentle"] },
  { id:"changa",name:"Changa (Smokeable Aya)",latin:"DMT + MAOI herb blend",icon:Flame,src:"Herbal DMT blend",intensity:.75,dims:{medical:.75,pharmacological:.8,psychological:.7,intention:.7,setting:.7,integration:.65},overview:"DMT combined with MAO-inhibiting herbs (B. caapi, Syrian rue) in smokeable form. 20\u201345 minute experience \u2014 longer and smoother than pure DMT.",therapeutic:"Trauma, purpose, spiritual connection.",tradition:"Julian Palmer coined 'changa' 2003 (Australia).",readiness:"High. Prior psychedelic experience required. MAOI interaction risks identical to ayahuasca.",pricing:[{amount:"$100\u2013$300",label:"Facilitated session"},{amount:"$200\u2013$600",label:"Integration retreat"},{amount:"Variable",label:"Harm reduction events"}],providers:"Legal: Netherlands. Underground harm reduction: DanceSafe, Zendo Project.",tags:["intense","ceremony"] },
  { id:"caapi",name:"Caapi Vine Alone",latin:"Banisteriopsis caapi \u2014 solo vine",icon:Flower2,src:"MAO-inhibiting vine",intensity:.35,dims:{medical:.45,pharmacological:.7,psychological:.6,intention:.5,setting:.5,integration:.5},overview:"Ayahuasca vine without DMT-containing admixtures. Gentle MAOI-based sedation, dreaming, emotional opening, mild visionary states.",therapeutic:"Gentle emotional processing, dreaming enhancement, grief, depression.",tradition:"Some Peruvian curanderos use vine alone. Don Francisco Montes Shuna lineage.",readiness:"Low-Moderate. Still requires tyramine dietary protocol and no SSRIs.",pricing:[{amount:"$100\u2013$300",label:"Ceremony session"},{amount:"$500\u2013$2,000",label:"Vine-only retreat"},{amount:"$30\u2013$80",label:"Vine tea preparation"}],providers:"Rainforest Healing Center, Casa Galactica (mild ceremonies).",tags:["gentle","ceremony"] },
  { id:"soma",name:"Vedic / Soma Preparations",latin:"Ephedra / Amanita / debated",icon:Moon,src:"Ancient Vedic",intensity:.4,dims:{medical:.45,pharmacological:.4,psychological:.4,intention:.4,setting:.4,integration:.4},overview:"Mysterious Vedic sacrament of the Rigveda \u2014 identity debated (Wasson: Amanita; others: Ephedra, Peganum harmala).",therapeutic:"Spiritual exploration, consciousness research, philosophical inquiry.",tradition:"Rigveda: 120 hymns to Soma. Ancient Indo-Aryan sacrament.",readiness:"High. Strong spiritual framework and prior psychedelic grounding required.",pricing:[{amount:"$100\u2013$400",label:"Workshop (reconstructed)"},{amount:"$500\u2013$2,000",label:"Vedic retreat"},{amount:"Research",label:"Academic access"}],providers:"Vedic research institutes. Esalen Institute. Brian Muraresku research network.",tags:["ceremony","gentle"] },
  { id:"mapacho",name:"Mapacho (Sacred Tobacco)",latin:"Nicotiana rustica",icon:Cigarette,src:"Jungle tobacco",intensity:.25,dims:{medical:.3,pharmacological:.3,psychological:.4,intention:.3,setting:.3,integration:.25},overview:"Nicotiana rustica: 20x the nicotine of commercial tobacco. Master plant in Amazon tradition for protection, grounding, and clearing.",therapeutic:"Grounding, protection, ceremony gating. Traditional healers use for diagnosis.",tradition:"Central to all Amazonian traditions. Not addictive form \u2014 used with intention and brevity.",readiness:"Low. Primarily facilitator-administered.",pricing:[{amount:"$5\u2013$25",label:"Mapacho cigar"},{amount:"Included",label:"Most Amazon ceremonies"},{amount:"$50\u2013$150",label:"Facilitated session"}],providers:"Authentic: Peruvian Mapacho suppliers, Shipibo practitioners.",tags:["ceremony","gentle"] },
  { id:"kanna",safetyWarning:"Contraindicated with SSRIs and MAOIs due to serotonergic activity.",name:"Kanna (Sceletium)",latin:"Sceletium tortuosum",icon:Clover,src:"South African succulent",intensity:.3,complexityLevel:"Entry",complexityJustification:"Serotonin reuptake inhibitor — not a classic psychedelic. No hallucinations at standard doses. Gentle mood elevation. The softest entry point in the pharmacopoeia.",dims:{medical:.3,pharmacological:.35,psychological:.4,intention:.3,setting:.3,integration:.3},overview:"Sceletium tortuosum — a South African succulent used for millennia by the Khoikhoi and San peoples. Mesembrine alkaloids act as serotonin reuptake inhibitors and PDE4 inhibitors. Produces gentle mood elevation, anxiety reduction, and mild empathogenic warmth. Not a classic psychedelic — no hallucinations at standard doses. Increasingly used as a microdose entry point.",therapeutic:"Anxiety, depression, social anxiety, burnout, mild mood elevation. Excellent entry point for those new to plant medicines.",tradition:"Khoikhoi and San peoples of South Africa chewed, smoked, or snuffed Sceletium for thousands of years.",readiness:"Very Low. Contraindicated with SSRIs and MAOIs due to serotonergic activity.",pricing:[{amount:"$20–$60",label:"Tincture 30ml"},{amount:"$30–$80",label:"Capsules (30-day supply)"},{amount:"$100–$300",label:"Facilitated session"}],providers:"Zembrin (standardized extract, clinically studied). Kanna.co. Most reputable supplement retailers.",tags:["gentle","micro"] },
  { id:"blue_lotus",safetyWarning:"Contraindicated with dopamine medications (apomorphine is a dopamine agonist).",name:"Blue Lotus",latin:"Nymphaea caerulea",icon:Flower,src:"Egyptian water lily",intensity:.25,complexityLevel:"Entry",complexityJustification:"Aporphine alkaloids produce mild sedation and lucid dreaming. Legal globally. No hallucinations. Ancient ceremonial use — the gentlest altered state in the catalog.",dims:{medical:.25,pharmacological:.3,psychological:.35,intention:.25,setting:.25,integration:.2},overview:"The sacred flower of ancient Egypt — depicted in hieroglyphics as a symbol of creation and rebirth. Aporphine alkaloids (apomorphine, nuciferine) produce mild sedation, euphoria, and lucid dreaming. Not a classic psychedelic but produces genuine altered states at higher doses. Legal in most countries.",therapeutic:"Sleep enhancement, lucid dreaming, mild anxiety relief, ceremonial use.",tradition:"Central to ancient Egyptian religious practice — used in ceremony, depicted in the Book of the Dead.",readiness:"Very Low. Contraindicated with dopamine medications (apomorphine is a dopamine agonist).",pricing:[{amount:"$10–$30",label:"Dried flowers (ceremonial)"},{amount:"$20–$50",label:"Tincture"},{amount:"$30–$80",label:"Resin extract"}],providers:"Organic vendors: Bouncing Bear Botanicals, Zamnesia. Most herbal apothecaries.",tags:["gentle","ceremony"] },
  { id:"kava_ceremonial",safetyWarning:"Contraindicated with alcohol and hepatotoxic medications. Noble cultivars only \u2014 never tudei kava.",name:"Kava (Ceremonial Grade)",latin:"Piper methysticum — noble cultivars",icon:TreePalm,src:"Pacific root preparation",intensity:.3,complexityLevel:"Entry",complexityJustification:"GABA-A modulation. No serotonergic or psychedelic activity. Noble kava at ceremonial doses produces genuine anxiolysis and social opening but no ego dissolution. The ideal first medicine.",dims:{medical:.3,pharmacological:.35,psychological:.35,intention:.3,setting:.35,integration:.25},overview:"Noble kava at ceremonial doses (4–8 shells) produces genuine altered states: profound anxiolysis, muscle relaxation, mild euphoria, social opening, and enhanced dream states. Kavalactones act on GABA-A receptors and voltage-gated ion channels. The gentlest entry point in the entire psychoactive spectrum. See the Kava Encyclopedia on this site.",therapeutic:"Anxiety, social anxiety, insomnia, mild depression, ceremony preparation and integration.",tradition:"Central to Fijian, Tongan, Vanuatuan, and Hawaiian culture for 3,000+ years.",readiness:"Very Low. Contraindicated with alcohol and hepatotoxic medications. Noble cultivars only — never tudei kava.",pricing:[{amount:"$20–$60",label:"Premium noble kava (250g)"},{amount:"$10–$20",label:"Per shell at kava bar"},{amount:"$100–$300",label:"Ceremonial kava session"}],providers:"See the Kava Encyclopedia on this site. Top vendors: Kalm with Kava, Bula Kava House, GourmetKava.",tags:["gentle","ceremony"] },
  { id:"nitrous",safetyWarning:"Contraindicated with B12 deficiency. Never use alone.",name:"Nitrous Oxide",latin:"N₂O — laughing gas",icon:Cloud,src:"Synthetic (inorganic gas)",intensity:.35,complexityLevel:"Beginner",complexityJustification:"NMDA antagonist. 2–5 minute duration. Safest dissociative available. Useful as a 'test' altered state. Vitamin B12 depletion is the primary long-term risk. Never use alone — hypoxia risk.",dims:{medical:.4,pharmacological:.35,psychological:.4,intention:.25,setting:.35,integration:.25},overview:"The oldest known psychoactive inhalant — used recreationally since the 1790s. NMDA receptor antagonist producing 2–5 minute dissociative euphoria. Increasingly used in harm reduction contexts and emerging therapeutic protocols.",therapeutic:"Acute anxiety relief, dental and procedural anxiety, labor pain, emerging use in treatment-resistant depression protocols.",tradition:"Humphry Davy's 'laughing gas' parties (1799). William James wrote about its philosophical revelations. Used in dentistry since 1844.",readiness:"Low-Moderate. Safest dissociative available. Contraindicated with B12 deficiency. Never use alone.",pricing:[{amount:"$5–$20",label:"Recreational (charger)"},{amount:"$50–$150",label:"Medical session (Entonox)"},{amount:"$200–$500",label:"Therapeutic protocol"}],providers:"Medical: Any hospital or dental clinic. Harm reduction: DanceSafe.",tags:["gentle","clinical"] },
  { id:"sassafras",safetyWarning:"Cardiac screening required. MAOI absolute contraindication. Harder on the body than MDMA. Prior psychedelic experience strongly recommended.",name:"Sassafras / MDA",latin:"3,4-methylenedioxyamphetamine",icon:Heart,src:"Sassafras: plant source of safrole. MDA: synthetic compound.",intensity:.65,complexityLevel:"Intermediate",complexityJustification:"Longer and more psychedelic than MDMA (8–12 hours). Strong visual and introspective qualities. Harder on the body. Requires prior psychedelic experience. MAOI absolute contraindication.",dims:{medical:.6,pharmacological:.65,psychological:.7,intention:.6,setting:.65,integration:.6},overview:"MDA (3,4-methylenedioxyamphetamine) — the 'love drug' that preceded MDMA. Longer duration (8–12 hours), more psychedelic and introspective than MDMA, with strong empathogenic and visual qualities. Distinct from MDMA: more visual, more introspective, longer-lasting, harder on the body.",therapeutic:"Trauma processing, relationship healing, spiritual exploration. Used in early psychedelic therapy research before MDMA became the clinical focus.",tradition:"Synthesized by Manske (1930s), popularized by Alexander Shulgin. Preceded MDMA in underground therapeutic use.",readiness:"High. Prior psychedelic experience strongly recommended. Cardiac screening required. MAOI absolute contraindication.",pricing:[{amount:"$100–$300",label:"Underground facilitated session"},{amount:"$200–$600",label:"Integration retreat"},{amount:"Research",label:"Clinical trials (emerging)"}],providers:"No legal clinical access currently. Harm reduction: DanceSafe, Zendo Project, MAPS harm reduction network.",tags:["intense","ceremony"] },
  { id:"2cb",safetyWarning:"Cardiac screening. MAOI absolute contraindication. Prior psychedelic experience recommended.",name:"2C-B (Nexus)",latin:"4-bromo-2,5-dimethoxyphenethylamine",icon:Gem,src:"Synthetic phenethylamine",intensity:.6,complexityLevel:"Intermediate",complexityJustification:"Shulgin phenethylamine. 4–6 hours. Strong visual and empathogenic. More controllable than mescaline or LSD. Growing European clinical research. Distinct mechanism from tryptamines. Prior psychedelic experience recommended.",dims:{medical:.55,pharmacological:.6,psychological:.65,intention:.55,setting:.6,integration:.55},overview:"Alexander Shulgin's most celebrated phenethylamine — synthesized 1974, described in PiHKAL. 4–6 hour duration, strong visual and empathogenic properties, more controllable than mescaline. Growing clinical research interest in Europe.",therapeutic:"Trauma processing, relationship healing, body awareness, sexual healing. European therapists increasingly using 2C-B for its shorter duration and more manageable profile.",tradition:"Synthesized by Alexander Shulgin (1974). Described in PiHKAL (1991). Used in underground therapeutic circles since the 1980s.",readiness:"Moderate-High. Prior psychedelic experience recommended. Cardiac screening. MAOI absolute contraindication.",pricing:[{amount:"$100–$300",label:"Underground facilitated session"},{amount:"$200–$600",label:"Therapeutic retreat (Netherlands)"},{amount:"Research",label:"Clinical trials (emerging)"}],providers:"Legal: Netherlands (gray area). Clinical research: Synthesis Institute. Harm reduction: DanceSafe.",tags:["intense","clinical"] },
  { id:"psilocin",safetyWarning:"Clinical setting only. Requires full medical and psychiatric screening. Not available outside clinical trials.",name:"Psilocin (Synthetic)",latin:"4-hydroxy-N,N-dimethyltryptamine",icon:Atom,src:"Synthetic tryptamine",intensity:.7,complexityLevel:"Advanced",complexityJustification:"Active metabolite of psilocybin — bypasses the conversion step. Faster onset (15–20 min), shorter duration (3–4 hours), more precise dosing. Clinical research only. Requires full medical and psychiatric screening.",dims:{medical:.65,pharmacological:.7,psychological:.7,intention:.65,setting:.65,integration:.65},overview:"The active metabolite of psilocybin — what psilocybin converts to in the body. Synthetic psilocin bypasses the conversion step: faster onset (15–20 min vs 30–60 min), slightly shorter duration (3–4 hours vs 4–6 hours), more predictable dosing. Being studied separately from psilocybin in clinical trials.",therapeutic:"Treatment-resistant depression, anxiety, addiction — same indications as psilocybin but with more precise dosing control.",tradition:"No traditional use — purely synthetic. Emerged from Hofmann's psilocybin research (1958). Now studied at Johns Hopkins, Imperial College, and MAPS-affiliated centers.",readiness:"High. Clinical setting only. Requires full medical and psychiatric screening. Not available outside clinical trials.",pricing:[{amount:"Clinical trial",label:"No cost (research participant)"},{amount:"$500–$2,000",label:"Anticipated future clinical cost"},{amount:"Research only",label:"Not commercially available"}],providers:"Clinical trials: Johns Hopkins Center for Psychedelic and Consciousness Research, Imperial College London, MAPS. ClinicalTrials.gov.",tags:["clinical","intense"] },
  { id:"bpl003",safetyWarning:"Clinical Only. Not available outside FDA-approved trials.",name:"BPL-003 (Mebufotenin)",latin:"Intranasal 5-MeO-DMT — AtaiBeckley / Eli Lilly",icon:Syringe,src:"Pharmaceutical synthetic",intensity:.9,complexityLevel:"Clinical Only",complexityJustification:"Pharmaceutical-grade intranasal 5-MeO-DMT. Phase 2b completed with positive results for treatment-resistant depression. Now under Eli Lilly ($2.8B acquisition, July 2026). Clinical setting only — not available outside trials. The most advanced psychedelic pharmaceutical in the pipeline.",dims:{medical:.9,pharmacological:.95,psychological:.85,intention:.8,setting:.9,integration:.85},overview:"BPL-003 (mebufotenin benzoate) is Beckley Psytech's synthetic intranasal formulation of 5-MeO-DMT — now under Eli Lilly following the $2.8B acquisition of AtaiBeckley on July 16, 2026, the largest acquisition in psychedelic medicine history. Phase 2b completed with positive topline results for treatment-resistant depression (TRD). Distinct from ceremonial Bufo alvarius toad — same molecule, pharmaceutical-grade delivery, clinical protocol, psychological support integrated.",therapeutic:"Treatment-Resistant Depression (TRD), Alcohol Use Disorder. Phase 2b positive. Phase 3 planning under Lilly.",tradition:"No traditional use. Entirely clinical. Developed from Beckley Psytech research (Amanda Feilding, Oxford). Now the flagship psychedelic asset of Eli Lilly.",readiness:"Clinical Only. Not available outside FDA-approved trials.",pricing:[{amount:"Clinical trial",label:"No cost (research participant)"},{amount:"TBD",label:"Post-approval (Lilly pricing)"},{amount:"$2.8B",label:"What Eli Lilly paid for this"}],providers:"AtaiBeckley / Eli Lilly. ClinicalTrials.gov: NCT05870540. Sunstone Therapies (trial site).",tags:["clinical","intense"] },
  { id:"vls01",safetyWarning:"Clinical Only. Not available outside FDA-approved trials.",name:"VLS-01 (DMT Buccal Film)",latin:"N,N-DMT transmucosal film — AtaiBeckley / Eli Lilly",icon:ChartColumn,src:"Pharmaceutical synthetic",intensity:.75,complexityLevel:"Clinical Only",complexityJustification:"DMT in a buccal film (dissolves under the tongue). Controlled onset and duration. Phase 2b completed for TRD, Phase 3 planned. Now under Eli Lilly. Clinical setting only.",dims:{medical:.8,pharmacological:.75,psychological:.75,intention:.7,setting:.75,integration:.7},overview:"VLS-01 is a proprietary oral transmucosal buccal film formulation of N,N-DMT — developed by AtaiBeckley (now Eli Lilly, $2.8B acquisition July 2026). The film dissolves under the tongue, providing a controlled onset and duration distinct from smoked or injected DMT. Phase 2b completed (last patient dosed July 6, 2026). Phase 3 for Major Depressive Disorder being planned.",therapeutic:"Treatment-Resistant Depression, Major Depressive Disorder. The controlled delivery format makes this more clinically manageable than inhaled DMT.",tradition:"No traditional use. Entirely clinical. Represents the pharmaceutical domestication of the DMT experience.",readiness:"Clinical Only. Not available outside FDA-approved trials.",pricing:[{amount:"Clinical trial",label:"No cost (research participant)"},{amount:"TBD",label:"Post-approval (Lilly pricing)"},{amount:"Phase 3",label:"Next milestone"}],providers:"AtaiBeckley / Eli Lilly. ClinicalTrials.gov. Sunstone Therapies (trial site).",tags:["clinical","intense"] },
  { id:"mm120",safetyWarning:"Clinical Only. Not available outside FDA-approved trials.",name:"MM-120 (Lysergide)",latin:"LSD D-tartrate — MindMed",icon:Telescope,src:"Pharmaceutical synthetic",intensity:.8,complexityLevel:"Clinical Only",complexityJustification:"Pharmaceutical-grade LSD (D-tartrate salt). Phase 3 trials underway for Generalized Anxiety Disorder. Published in JAMA 2025. Single dose produced dose-dependent anxiety reduction. The clinical pathway for LSD — distinct from underground or recreational use.",dims:{medical:.9,pharmacological:.75,psychological:.7,intention:.8,setting:.8,integration:.7},overview:"MM-120 (lysergide D-tartrate) is MindMed's pharmaceutical-grade LSD. Phase 3 trials underway for Generalized Anxiety Disorder (GAD) — the Panorama study (NCT06809595). Phase 2 results published in JAMA (2025, cited 35 times): single dose produced dose-dependent reduction in anxiety. This is the clinical pathway for LSD — distinct from the underground or recreational LSD entry. Represents the formal medicalization of Albert Hofmann's 1943 discovery.",therapeutic:"Generalized Anxiety Disorder (GAD). Phase 3. Also being studied for cluster headaches and alcohol dependence.",tradition:"No traditional use. Entirely modern Western. Hofmann's 1943 discovery now in Phase 3 trials 83 years later.",readiness:"Clinical Only. Not available outside FDA-approved trials.",pricing:[{amount:"Clinical trial",label:"No cost (research participant)"},{amount:"TBD",label:"Post-approval (MindMed pricing)"},{amount:"Phase 3",label:"Current milestone"}],providers:"MindMed. ClinicalTrials.gov: NCT06809595.",tags:["clinical","intense"] },
  { id:"emp01",safetyWarning:"Clinical Only. Not available outside FDA-approved trials.",name:"EMP-01 (R-MDMA)",latin:"Single-enantiomer MDMA — AtaiBeckley / Eli Lilly",icon:HeartPulse,src:"Pharmaceutical synthetic",intensity:.6,complexityLevel:"Clinical Only",complexityJustification:"Single-enantiomer (R-only) MDMA — distinct from racemic MDMA (MAPS protocol). Indication: Social Anxiety Disorder. Potentially cleaner cardiovascular profile than racemic. Now under Eli Lilly. Clinical setting only.",dims:{medical:.7,pharmacological:.65,psychological:.65,intention:.6,setting:.65,integration:.6},overview:"EMP-01 is AtaiBeckley's single-enantiomer MDMA (R-enantiomer only, not racemic). Distinct from the MAPS racemic MDMA protocol for PTSD. Indication: Social Anxiety Disorder. The R-enantiomer may have a cleaner cardiovascular profile than racemic MDMA. Now under Eli Lilly following the $2.8B acquisition (July 2026).",therapeutic:"Social Anxiety Disorder. Potentially broader anxiety indications. Complements the MAPS racemic MDMA-PTSD protocol.",tradition:"No traditional use. Entirely clinical. Represents the pharmaceutical refinement of the MDMA molecule.",readiness:"Clinical Only. Not available outside FDA-approved trials.",pricing:[{amount:"Clinical trial",label:"No cost (research participant)"},{amount:"TBD",label:"Post-approval (Lilly pricing)"},{amount:"Pipeline",label:"Current stage"}],providers:"AtaiBeckley / Eli Lilly. ClinicalTrials.gov.",tags:["clinical","gentle"] },
  { id:"mambe",safetyWarning:"If you have cardiac arrhythmias, skip it (mild stimulant effect). If you are on MAOIs, skip it.",name:"Mambe (Sacred Coca Preparation)",latin:"Erythroxylum coca / E. novogranatense",icon:LeafyGreen,src:"Amazonian / Andean, 14 alkaloids, coca leaf + plant ash",intensity:.15,complexityLevel:"Entry",complexityJustification:"Non-psychedelic. Mambe is a sacred preparation of powdered coca leaves and plant ash used in Amazonian and Andean indigenous traditions for ceremony, focus, and heart-opening. Mild stimulant effect, lighter than half a cup of coffee, no crash, no withdrawal. 8,000 years of use with no evidence of addiction or toxicity. Distinct from cocaine in the same way potatoes are distinct from vodka.",dims:{medical:.25,pharmacological:.2,psychological:.35,intention:.7,setting:.6,integration:.4},overview:"Mambe is powdered coca leaves mixed with plant ash, usually from cecropia trees. The ash activates the alkaloids for sublingual absorption. It has been used for millennia across Amazonian and Andean cultures for ceremony, healing, focus, and what ethnobotanist Wade Davis calls a slight lightness of being... a slight skip in your step... a sense of well-being that dissolves the existential little neuroses we all carry around. In most traditions it is paired with Ambil, a sacred tobacco paste. The coca opens the heart. The tobacco grounds the intention. Tim Ferriss, Dr. Andrew Weil, and Wade Davis did a full episode on this in June 2026: The Divine Leaf with 8,000 Years of Use (tim.blog/2026/06/25/coca/). Worth your time. Davis: Coca has been used in South America by virtually every culture of the Andean and Northwest Amazon for 8,000 years. During that time there has been no evidence whatsoever of any toxicity, let alone addiction.",therapeutic:"Altitude sickness relief is the most documented use and it works fast. Beyond that: appetite regulation, sustained energy without the crash, digestive support, and what practitioners describe as ceremonial heart-opening. Dr. Andrew Weil points out that coca has 14 alkaloids. Cocaine is one of them. Nobody has studied the other 13. Emerging research out of UAB suggests mambe may actually help treat cocaine use disorder. The plant that cocaine comes from may be part of the cure for cocaine addiction. Sit with that for a second.",tradition:"Central to the Kogi, Arhuaco, Wiwa, and Kankuamo peoples of the Sierra Nevada de Santa Marta. Used by virtually every Amazonian and Andean culture for longer than most civilizations have existed. The anthropologist Catherine Allen put it plainly: to deny people coca in the Andes is not like denying the Germans beer or the British tea. It is an act of cultural genocide. Mambe ceremonies involve extended sitting in circle, storytelling, and collective intention-setting. You are not taking a supplement. You are entering a tradition.",readiness:"Accessible to most people. No known contraindications for healthy adults. If you have cardiac arrhythmias, skip it (mild stimulant effect). If you are on MAOIs, skip it. This is not a psychedelic. It does not produce altered states, hallucinations, or ego dissolution. It produces clarity, warmth, and a kind of focused presence that is hard to describe until you have experienced it. If you are curious about plant medicine traditions but not ready for intensity, this is a genuinely good place to start.",pricing:[{amount:"$20–60",label:"Ceremonial grade mambe (online)"},{amount:"$80–200",label:"Guided mambe ceremony"},{amount:"Free",label:"Tim Ferriss episode: tim.blog/2026/06/25/coca/"}],providers:"Beneficial Plant Research Association (BPRA): bpra.org, the leading research organization for coca leaf. McKenna Academy (with Dennis McKenna) has hosted Wisdom of the Leaf summits. Seek facilitators with direct lineage connection to Amazonian or Andean traditions.",tags:["ceremony"] },
  { id:"brugmansia",safetyWarning:"ABSOLUTE CONTRAINDICATION for self-directed use. HARD STOP \u2014 NOT A PSYCHEDELIC. Responsible for numerous deaths and permanent psychosis. If you are considering this, stop. Speak with a harm reduction specialist immediately.",name:"Brugmansia (Angel's Trumpet)",latin:"Brugmansia suaveolens",icon:TriangleAlert,src:"Solanaceae — anticholinergic",intensity:.95,complexityLevel:"Hard Stop",complexityJustification:"NOT A PSYCHEDELIC. Anticholinergic deliriant. Produces genuine delirium — complete inability to distinguish reality from hallucination, with full amnesia. Responsible for deaths and permanent psychosis. No therapeutic application. Listed as a protective warning.",dims:{medical:.95,pharmacological:.95,psychological:.9,intention:.8,setting:.9,integration:.85},overview:"HARD STOP — NOT A PSYCHEDELIC. Brugmansia is an anticholinergic deliriant containing scopolamine, atropine, and hyoscyamine. Produces genuine delirium — not altered consciousness but the complete inability to distinguish reality from hallucination, with full amnesia afterward. Responsible for numerous deaths and permanent psychosis. No therapeutic application. Listed here as a protective warning.",therapeutic:"None. No evidence-based therapeutic application.",tradition:"Used by Kamsá and Ingano peoples of Colombia for divination — always facilitator-administered, never self-directed.",readiness:"ABSOLUTE CONTRAINDICATION for self-directed use. If you are considering this, stop. Speak with a harm reduction specialist immediately.",pricing:[{amount:"⚠️ WARNING",label:"Do not seek this out"},{amount:"Harm reduction",label:"DanceSafe: 1-800-226-7233"},{amount:"Crisis",label:"SAMHSA: 1-800-662-4357"}],providers:"⚠️ This entry exists to protect you. If someone is offering you Brugmansia, please contact DanceSafe or a harm reduction specialist before proceeding.",tags:["poison hazard"] },
  { id:"datura",safetyWarning:"ABSOLUTE CONTRAINDICATION. HARD STOP \u2014 NOT A PSYCHEDELIC. The line between an active dose and a lethal dose is invisible.",name:"Datura (Jimsonweed)",latin:"Datura stramonium / meteloides",icon:Skull,src:"Solanaceae — anticholinergic",intensity:.95,complexityLevel:"Hard Stop",complexityJustification:"NOT A PSYCHEDELIC. Anticholinergic deliriant. Far narrower margin between active and lethal dose than Brugmansia. Grows wild across North America. Produces true delirium. Responsible for deaths every year. No therapeutic application. Listed as a protective warning.",dims:{medical:.95,pharmacological:.95,psychological:.9,intention:.8,setting:.9,integration:.85},overview:"HARD STOP — NOT A PSYCHEDELIC. Datura is an anticholinergic deliriant — same alkaloid class as Brugmansia (scopolamine, atropine, hyoscyamine) but with a far narrower margin between active and lethal dose. Grows wild across North America and is frequently encountered by curious seekers who do not understand what it is. Produces true delirium, not psychedelic experience. Responsible for deaths every year. No therapeutic application. Listed here as a protective warning.",therapeutic:"None. No evidence-based therapeutic application.",tradition:"Used in some Native American vision quest traditions — always with experienced guidance, never recreationally.",readiness:"ABSOLUTE CONTRAINDICATION. The line between an active dose and a lethal dose is invisible.",pricing:[{amount:"☠️ WARNING",label:"Do not seek this out"},{amount:"Harm reduction",label:"DanceSafe: 1-800-226-7233"},{amount:"Crisis",label:"Poison Control: 1-800-222-1222"}],providers:"☠️ This entry exists to protect you. If you have taken Datura or are considering it, call Poison Control (1-800-222-1222) or go to an emergency room immediately.",tags:["poison hazard"] },
];

/* ── 50+ QUESTIONS ACROSS 6 DOMAINS ── */

export const QUESTIONS: Question[] = [
  /* DOMAIN 1 — MEDICAL & PHYSICAL HEALTH */
  { dim:"medical", category:"Medical & Physical Health — Cardiovascular", text:"I have no history of heart attack, stroke, or cardiac surgery.", severity:"hard_stop" },
  { dim:"medical", category:"Medical & Physical Health — Cardiovascular", text:"My blood pressure is well-controlled or within normal range.", severity:"caution" },
  { dim:"medical", category:"Medical & Physical Health — Cardiovascular", text:"I have no known arrhythmia, prolonged QT interval, or cardiac valve disorder.", severity:"hard_stop" },
  { dim:"medical", category:"Medical & Physical Health — Cardiovascular", text:"I have had an ECG (electrocardiogram) in the last 12 months or am willing to get one.", severity:"caution" },
  { dim:"medical", category:"Medical & Physical Health — Neurological", text:"I have no history of seizures or epilepsy.", severity:"hard_stop" },
  { dim:"medical", category:"Medical & Physical Health — Neurological", text:"I have not experienced a traumatic brain injury (TBI).", severity:"caution" },
  { dim:"medical", category:"Medical & Physical Health — Neurological", text:"I have no neurological condition currently being treated.", severity:"caution" },
  { dim:"medical", category:"Medical & Physical Health — General", text:"I am not currently pregnant or breastfeeding.", severity:"hard_stop" },
  { dim:"medical", category:"Medical & Physical Health — General", text:"I have no liver or kidney disease.", severity:"caution" },
  { dim:"medical", category:"Medical & Physical Health — General", text:"I have no uncontrolled diabetes or metabolic conditions.", severity:"caution" },
  { dim:"medical", category:"Medical & Physical Health — General", text:"I am not immunocompromised or undergoing chemotherapy.", severity:"caution" },

  /* DOMAIN 2 — PHARMACOLOGICAL SAFETY */
  { dim:"pharmacological", category:"Pharmacological Safety — MAOIs", text:"I am not currently taking any MAOI antidepressant (phenelzine, tranylcypromine, isocarboxazid, selegiline).", severity:"hard_stop" },
  { dim:"pharmacological", category:"Pharmacological Safety — MAO-B / Parkinson's", text:"I am not taking any medication for Parkinson's disease.", severity:"hard_stop" },
  { dim:"pharmacological", category:"Pharmacological Safety — MAO-B / Parkinson's", text:"I do not take rasagiline (Azilect), selegiline (Eldepryl/Zelapar), or safinamide (Xadago).", severity:"hard_stop" },
  { dim:"pharmacological", category:"Pharmacological Safety — Herbal MAOIs", text:"I do not use herbal supplements containing harmine, harmaline, or Syrian rue (Peganum harmala).", severity:"caution" },
  { dim:"pharmacological", category:"Pharmacological Safety — SSRIs/SNRIs", text:"I am not currently taking SSRIs (fluoxetine, sertraline, paroxetine, citalopram) or SNRIs (venlafaxine, duloxetine).", severity:"caution" },
  { dim:"pharmacological", category:"Pharmacological Safety — Lithium", text:"I am not currently taking lithium in any form.", severity:"hard_stop" },
  { dim:"pharmacological", category:"Pharmacological Safety — Stimulants", text:"I am not currently taking stimulants (Adderall, Ritalin, Vyvanse) or can discontinue on the day of experience.", severity:"caution" },
  { dim:"pharmacological", category:"Pharmacological Safety — Other", text:"I am not taking tramadol, tapentadol, or other opioid medications with serotonergic activity.", severity:"hard_stop" },
  { dim:"pharmacological", category:"Pharmacological Safety — Supplements", text:"I am not taking St. John's Wort, 5-HTP, or high-dose tryptophan supplements.", severity:"caution" },

  /* DOMAIN 3 — PSYCHOLOGICAL HISTORY & STABILITY */
  { dim:"psychological", category:"Psychological — Absolute Screening", text:"I have never been diagnosed with schizophrenia, schizoaffective disorder, or had a psychotic episode.", severity:"hard_stop" },
  { dim:"psychological", category:"Psychological — Absolute Screening", text:"I have no personal or first-degree family history of bipolar disorder (Type I).", severity:"hard_stop" },
  { dim:"psychological", category:"Psychological — Absolute Screening", text:"I have no personal or family history of psychosis.", severity:"hard_stop" },
  { dim:"psychological", category:"Psychological — Clinical Assessment", text:"I have not experienced mania or hypomania.", severity:"caution" },
  { dim:"psychological", category:"Psychological — Clinical Assessment", text:"I do not have active suicidal ideation or a recent attempt in the past 12 months.", severity:"hard_stop" },
  { dim:"psychological", category:"Psychological — Clinical Assessment", text:"I am not currently in an acute mental health crisis.", severity:"hard_stop" },
  { dim:"psychological", category:"Psychological — Clinical Assessment", text:"I can observe my thoughts without being overwhelmed, even in moments of high stress." },
  { dim:"psychological", category:"Psychological — Stability", text:"I am comfortable sitting with difficult emotions (fear, grief, shame) without immediately needing to escape them." },
  { dim:"psychological", category:"Psychological — Stability", text:"I have done meaningful inner work: therapy, somatic practice, meditation, or trauma processing." },

  /* DOMAIN 4 — SET & INTENTION */
  { dim:"intention", category:"Set & Intention", text:"I can articulate why I want to have this experience in one or two sentences." },
  { dim:"intention", category:"Set & Intention", text:"My intention is oriented toward healing, growth, or insight \u2014 not primarily recreation or novelty." },
  { dim:"intention", category:"Set & Intention", text:"I am approaching this experience with openness, not primarily with anxiety or resistance." },
  { dim:"intention", category:"Set & Intention", text:"I have educated myself on what to expect, including challenging experiences." },
  { dim:"intention", category:"Set & Intention", text:"I am able to surrender to difficult content if it arises, rather than fighting it." },
  { dim:"intention", category:"Set & Intention", text:"I have set aside sufficient time (day before, day of, day after) without obligations." },
  { dim:"intention", category:"Set & Intention", text:"I am not using a psychedelic primarily to escape something \u2014 or I can name that honestly." },

  /* DOMAIN 5 — SETTING & SUPPORT */
  { dim:"setting", category:"Setting & Support", text:"I will be in a physically safe, familiar, and comfortable environment.", facilitatedNote:"A licensed facility or retreat provides this for you." },
  { dim:"setting", category:"Setting & Support", text:"A sober, trusted person will be present or reachable throughout the experience.", facilitatedNote:"A licensed facility or retreat provides this for you." },
  { dim:"setting", category:"Setting & Support", text:"I have vetted any facilitator, guide, or retreat operator thoroughly.", facilitatedNote:"If working with a licensed facility, vetting is built into their credentialing." },
  { dim:"setting", category:"Setting & Support", text:"My facilitator is trained in recognizing and managing adverse reactions.", facilitatedNote:"Licensed facilitators are trained and certified in adverse reaction protocols." },
  { dim:"setting", category:"Setting & Support", text:"There is a clear protocol if a medical emergency occurs.", facilitatedNote:"Regulated facilities are required to have emergency protocols in place." },
  { dim:"setting", category:"Setting & Support", text:"I have access to emergency services if needed.", facilitatedNote:"Regulated facilities maintain direct access to emergency services." },
  { dim:"setting", category:"Setting & Support", text:"I am in a jurisdiction where my chosen substance is legal or decriminalized." },
  { dim:"setting", category:"Setting & Support", text:"Someone knows where I am and what I am doing.", facilitatedNote:"Working with a licensed facility means your care team always knows where you are." },

  /* DOMAIN 6 — INTEGRATION READINESS */
  { dim:"integration", category:"Integration Readiness", text:"I have a therapist, integration coach, or trusted guide available post-experience." },
  { dim:"integration", category:"Integration Readiness", text:"I have allocated time in the days following for reflection, rest, and journaling." },
  { dim:"integration", category:"Integration Readiness", text:"I have a community \u2014 even one other person \u2014 who understands psychedelic experiences." },
  { dim:"integration", category:"Integration Readiness", text:"I am prepared for the possibility that difficult material may surface in the days after." },
  { dim:"integration", category:"Integration Readiness", text:"I have an integration practice (journaling, meditation, somatic work, therapy)." },
  { dim:"integration", category:"Integration Readiness", text:"I am in a stable enough life situation that I can hold and process what arises." },
];

/** Pathway & Access — 8 preference questions for facility matching (not part of readiness scoring) */
export const PATHWAY_QUESTIONS: PathwayQuestion[] = [
  {
    id: "cost_barrier",
    text: "How much is cost a barrier to accessing the experience you want?",
    lowLabel: "Cost is the primary barrier",
    highLabel: "Cost is not a factor",
    note: "This helps match you to programs at the right price point — from sliding-scale to luxury.",
  },
  {
    id: "luxury_environment",
    text: "How important is a high-end, retreat-style environment to your experience?",
    lowLabel: "Not important — basic is fine",
    highLabel: "Essential — I want a curated, beautiful space",
  },
  {
    id: "facility_experience",
    text: "How important is it that your facility has been operating for many years?",
    lowLabel: "Not important",
    highLabel: "Very important — I want an established track record",
  },
  {
    id: "clinical_vs_ceremonial",
    text: "Where do you fall between a rigorous clinical/medical experience and a ceremonial/spiritual one?",
    lowLabel: "Ceremonial & spiritual",
    highLabel: "Clinical & medical",
    note: "Neither is better — this helps match you to the right container.",
  },
  {
    id: "nature_access",
    text: "How important is access to nature during your experience?",
    lowLabel: "Not important",
    highLabel: "Essential — I need to be in nature",
  },
  {
    id: "retreat_time",
    text: "Can you realistically take 2+ days before and after for a retreat (travel, rest, integration)?",
    lowLabel: "No — I have limited time",
    highLabel: "Yes — I can fully commit to a retreat schedule",
  },
  {
    id: "travel_willingness",
    text: "Are you open to traveling internationally for your experience?",
    lowLabel: "No — I need something local",
    highLabel: "Yes — I will go anywhere that is right",
  },
  {
    id: "legal_jurisdiction",
    text: "How important is it that your experience takes place in a fully legal and regulated jurisdiction?",
    lowLabel: "Not important to me",
    highLabel: "Essential — I will only proceed in a legal setting",
  },
];
