export interface Publication {
  title: string;
  authors: string;
  /** Short venue line shown on the cards. */
  venue: string;
  year: string;
  abstract: string;
  tags: string[];
  /** Shown in the "Selected Publications" section on the home page. */
  selected: boolean;
  doiUrl?: string;
  pdfUrl?: string;
  sourceUrl?: string;
  codeUrl?: string;
}

/** Newest first. */
export const publications: Publication[] = [
  {
    title: "A Computational Model for Predicting Perceived Tension in Electronic Dance Music Buildups",
    authors: "S. Biliousis and S. Dahl",
    venue: "SMC26, Zagreb · pp. 273–279",
    year: "2026",
    abstract:
      "A computational model of perceived tension in EDM build-ups, grounded in the Gestalt principles of pitch proximity, timbral similarity and temporal proximity. A composite Tension Index is derived from pitch, timbre and temporal-density features. In a continuous-rating study, 14 listeners rated twelve excerpts spanning breakdown, build-up and drop; accounting for a 2 s response lag, the model correlated with listener ratings at mean r = .57 (95% CI [.51, .62]), with high inter-rater reliability (ICC .85–.95).",
    tags: ["Music Perception", "MIR", "Listening Study"],
    selected: true,
    doiUrl: "https://doi.org/10.5281/zenodo.24023746",
    codeUrl: "https://github.com/stefbil/tensionmodel",
  },
  {
    title: "EDM Break Routines: Grouping Percept and Action Tendency",
    authors: "S. Biliousis and S. Dahl",
    venue: "GTA 2026, Berlin · Peer-reviewed abstract and talk",
    year: "2026",
    abstract:
      "How EDM break routines (breakdown, build-up and drop) shape dancers' action tendencies through changes in timbre, loudness and rhythmic density. We present a model of musical tension built on Gestalt grouping principles, validated against listeners' continuous tension ratings and compared with motion data from earlier studies. Presented at the 24th Scientific Conference of the Society for Gestalt Theory and its Applications.",
    tags: ["Music Perception", "Gestalt", "Embodiment"],
    selected: false,
    sourceUrl: "https://vbn.aau.dk/en/publications/edm-break-routines-grouping-percept-and-action-tendency/",
  },
  {
    title: "A Perceptually Inspired Single Parameter Auditory Distance Renderer for Music Production",
    authors: "S. Biliousis and C. Erkut",
    venue: "DAFx26, Cambridge, MA · Demo paper, pp. 463–465",
    year: "2026",
    abstract:
      "A real-time VST3 plugin that derives five correlated auditory distance cues from a single control and keeps them mutually coherent by construction, grounded in the psychoacoustics of distance perception. In a headphone listening test with 18 participants, the coupled renderer roughly halved distance placement error compared with an uncoupled manual mix and was unanimously preferred on composite spatial quality.",
    tags: ["Spatial Audio", "Psychoacoustics", "DSP"],
    selected: true,
    pdfUrl: "https://www.dafx.de/paper-archive/2026/papers/DAFx26_demo_57.pdf",
    sourceUrl: "https://www.dafx.de/paper-archive/details/BPzlG_JAe0g9WudN6kkbng",
    codeUrl: "https://github.com/stefbil/distance-space",
  },
  {
    title: "Intelligent Adaptive De-Essing with Automatic Sibilance Tracking",
    authors: "S. Biliousis and C. Erkut",
    venue: "AES 160th Convention, Copenhagen · Express Paper 10268",
    year: "2026",
    abstract:
      "A real-time adaptive de-esser, built in JUCE, that automatically detects and suppresses sibilant frequencies. A derivative-based frequency tracker estimates a spectral-centroid-like statistic without the cost of an FFT, combined with dual-path envelope detection and relative threshold logic to separate sibilance from the wideband signal. A dynamic harmonic exciter restores high-frequency presence between sibilant events. Across three vocal files, adaptive tracking improved attenuation-frequency alignment over static processing by 99.58 Hz on average.",
    tags: ["Audio Effects", "DSP", "Real-time Audio"],
    selected: true,
    sourceUrl: "https://aes.org/publications/elibrary-page/?id=23182",
    codeUrl: "https://github.com/stefbil/Adaptive-Media-Systems-Adaptive-DeEsser",
  },
];

export const getSelectedPublications = (): Publication[] =>
  publications.filter((publication) => publication.selected);
