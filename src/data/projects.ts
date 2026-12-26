import {
  Database,
  Headphones,
  Music,
  Wand2,
  Brain,
  Code2,
  Layers,
  LucideIcon,
} from "lucide-react";

export type ProjectCategory =
  | "Audio Research"
  | "Audio Software"
  | "Data Engineering"
  | "Machine Learning"
  | "Software Engineering"
  | string;

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  description: string;
  longDescription?: string;
  tags: string[];
  icon: LucideIcon;
  color: "primary" | "accent";
  featured: boolean;
  githubUrl?: string;
  liveUrl?: string;
  demoUrl?: string;
}

export const projects: Project[] = [
  {
    id: "distance-space-vst3",
    title: "Distance Space (VST3)",
    category: "Audio Research",
    description:
      "Real-time plugin that places a sound nearer or farther with one control, coupling five auditory distance cues including spectral shaping, HRTF filtering and reverb. Published as a demo paper at DAFx26.",
    tags: ["C++", "JUCE", "Spatial Audio", "Psychoacoustics"],
    icon: Headphones,
    color: "accent",
    featured: true,
    githubUrl: "https://github.com/stefbil/distance-space",
  },
  {
    id: "computational-tension-model",
    title: "EDM Tension Model",
    category: "Audio Research",
    description:
      "Computational model that estimates perceived tension in electronic dance music build-ups from pitch, timbre and rhythmic density, with an interactive Streamlit app. Published at SMC26.",
    tags: ["Python", "Streamlit", "MIR", "Music Perception"],
    icon: Headphones,
    color: "accent",
    featured: true,
    githubUrl: "https://github.com/stefbil/tensionmodel",
  },
  {
    id: "adaptive-deesser-vst3",
    title: "Adaptive De-Esser (VST3)",
    category: "Audio Software",
    description:
      "De-esser plugin that follows a voice's sibilant frequency in real time, using a derivative-based tracker instead of an FFT in the audio path. Presented at the AES 160th Convention.",
    tags: ["C++", "JUCE", "DSP"],
    icon: Headphones,
    color: "accent",
    featured: true,
    githubUrl: "https://github.com/stefbil/Adaptive-Media-Systems-Adaptive-DeEsser",
  },
  {
    id: "canonkey-detector",
    title: "Canonkey: Real-Time Key & BPM Detector",
    category: "Audio Software",
    description:
      "Desktop application that listens to the computer's own audio output through loopback capture and estimates tempo and musical key in real time.",
    tags: ["C++", "JUCE", "DSP", "Audio Analysis"],
    icon: Music,
    color: "accent",
    featured: true,
    githubUrl: "https://github.com/stefbil/Canonkey",
  },
  {
    id: "llm-inference-endpoints",
    title: "Vision-Language Inference Endpoints",
    category: "Machine Learning",
    description:
      "Containerized REST API serving four vision-language models for image captioning and visual question answering, built for the Horizon Europe project VOXReality.",
    tags: ["Python", "FastAPI", "Docker", "Vision-Language Models"],
    icon: Wand2,
    color: "primary",
    featured: true,
    githubUrl: "https://github.com/stefbil/inference-endpoints-for-llms",
  },
  {
    id: "jucemcp-for-agents",
    title: "JUCE MCP for Agents",
    category: "Software Engineering",
    description:
      "MCP server that lets AI coding agents search the JUCE documentation, classes and examples while working on audio software.",
    tags: ["Python", "JUCE", "MCP", "AI Agents"],
    icon: Code2,
    color: "primary",
    featured: true,
    githubUrl: "https://github.com/stefbil/JuceMCP-for-agents",
  },
  {
    id: "harmonic-percussive-source-separation",
    title: "Harmonic/Percussive Source Separation",
    category: "Audio Research",
    description:
      "Desktop app that splits audio into harmonic, percussive and residual parts using the short-time Fourier transform and median filtering, with playback and spectrogram plots.",
    tags: ["Python", "librosa", "Signal Processing"],
    icon: Layers,
    color: "accent",
    featured: false,
    githubUrl: "https://github.com/stefbil/HPSS-Harmonic-Percussive-Source-Separation",
  },
  {
    id: "audio-classifier",
    title: "Audio Classifier",
    category: "Machine Learning",
    description:
      "Convolutional neural network that classifies audio as music, speech or noise from mel spectrograms, trained on the MUSAN dataset and exported to TFLite for live microphone input.",
    tags: ["Python", "TensorFlow", "Deep Learning"],
    icon: Brain,
    color: "primary",
    featured: false,
    githubUrl: "https://github.com/stefbil/MLME-Audio-Classifier",
  },
  {
    id: "ml-power-control-system",
    title: "ML-Powered Control System",
    category: "Machine Learning",
    description:
      "Real-time gesture recognition that controls Ableton Live parameters from camera input through Max for Live.",
    tags: ["Python", "Max/MSP", "Ableton Live", "Computer Vision"],
    icon: Brain,
    color: "primary",
    featured: false,
  },
  {
    id: "post-training-optimization-cli-tool",
    title: "Post-Training Optimization CLI",
    category: "Software Engineering",
    description:
      "Command-line tool that shrinks pretrained Hugging Face image-captioning models by converting them to half precision.",
    tags: ["Python", "PyTorch", "Transformers"],
    icon: Code2,
    color: "primary",
    featured: false,
    githubUrl: "https://github.com/stefbil/post-training-optimization-cli-tool",
  },
  {
    id: "smart-music-royalties",
    title: "Music Royalties Analyzer",
    category: "Data Engineering",
    description:
      "Streamlit app that reads royalty statements in any CSV or Excel layout, works out what each column means, merges them and charts revenue with a three-month projection.",
    tags: ["Python", "Pandas", "Matplotlib", "Streamlit"],
    icon: Database,
    color: "primary",
    featured: false,
    githubUrl: "https://github.com/stefbil/Music-Royalties-Analyzer-and-Visualizer",
  },
  {
    id: "dj-library-organizer",
    title: "DJ Library Organizer",
    category: "Data Engineering",
    description:
      "Python tool that detects the musical key of each track and sorts a DJ's library into folders by relative minor key.",
    tags: ["Python", "librosa", "Audio Analysis"],
    icon: Database,
    color: "primary",
    featured: false,
    githubUrl: "https://github.com/stefbil/Dj-Library-Organizer",
  },
];

/**
 * Get all featured projects to show on the main landing page
 */
export const getFeaturedProjects = (): Project[] => {
  return projects.filter((project) => project.featured);
};

/**
 * Get all projects
 */
export const getAllProjects = (): Project[] => {
  return projects;
};

/**
 * Get list of unique categories present in the project collection
 */
export const getCategories = (): string[] => {
  const categorySet = new Set(projects.map((p) => p.category));
  return Array.from(categorySet);
};

/**
 * Get projects grouped by category
 */
export const getProjectsByCategory = (): Record<string, Project[]> => {
  return projects.reduce((acc, project) => {
    if (!acc[project.category]) {
      acc[project.category] = [];
    }
    acc[project.category].push(project);
    return acc;
  }, {} as Record<string, Project[]>);
};
