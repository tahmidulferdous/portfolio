import { getSupabase, PORTFOLIO_BUCKET } from "./supabase";
import type { Project, ExperienceItem, CertificationItem, ProfileData } from "../types/portfolio";

export const INITIAL_PROJECTS: Project[] = [
  {
    id: "idcard-detection",
    title: "ID Card Detection",
    tag: "Object Detection",
    blurb:
      "Trained YOLOv11 pipeline on custom IIUC dataset with Albumentations augmentation for real-time campus security monitoring.",
    stack: ["YOLOv11", "PyTorch", "Albumentations", "Roboflow"],
    date: "Mar 2025",
    metric: { label: "mAP@50", value: "0.82" },
    video: "/content/idcard_ai.mp4",
    link: "https://www.kaggle.com/code/tahmidulkashfi/iiuc-idcard-v2-0-38map95",
    linkedin: "https://www.linkedin.com/feed/update/urn:li:activity:7252285574110171137/",
    span: "lg:col-span-2",
    order: 1,
  },
  {
    id: "sketch-ai",
    title: "Sketch AI",
    tag: "Applied CV · HCI",
    blurb:
      "Real-time air canvas system using hand landmark detection to track fingertip motion and draw directly on screen via webcam gestures.",
    stack: ["MediaPipe", "OpenCV", "Python"],
    date: "Nov 2024",
    metric: { label: "Latency", value: "Real-time" },
    video: "/content/sketch_ai.mp4",
    linkedin: "https://www.linkedin.com/feed/update/urn:li:activity:7267928416534839296/",
    order: 2,
  },
  {
    id: "face-mouse",
    title: "Face Mouse for Disabled",
    tag: "Accessibility · HCI",
    blurb:
      "Facial movement-based mouse control tracking nose coordinates for cursor movement and eye blinks for clicks, enabling hands-free computer interaction.",
    stack: ["MediaPipe", "OpenCV", "PyAutoGUI"],
    date: "Aug 2024",
    metric: { label: "Control", value: "Hands-free" },
    video: "/content/face_mouse_ai.mp4",
    linkedin: "https://www.linkedin.com/feed/update/urn:li:activity:7271416959215239168/",
    order: 3,
  },
  {
    id: "facial-attendance",
    title: "Facial Attendance System",
    tag: "Face Recognition",
    blurb:
      "Facial recognition system using SSD detection and FaceNet embeddings with cosine similarity verification, optimized for attendance logging.",
    stack: ["SSD", "FaceNet", "OpenCV", "TensorFlow"],
    date: "May 2024",
    metric: { label: "Verification", value: "Cosine Sim" },
    video: "/content/facial_attendance_system.mp4",
    link: "https://github.com/tahmidulferdous/facial_attendance_system",
    linkedin: "https://www.linkedin.com/feed/update/urn:li:activity:7257462743069270016/",
    span: "lg:col-span-2",
    order: 4,
  },
  {
    id: "ml-research-log",
    title: "ML Research Log",
    tag: "ML Research · W&B",
    blurb:
      "Working record of 250 machine learning training runs across 14 projects logged to Weights & Biases (10/2024–06/2026) on Kaggle T4 and TPU v3-8, with reproducible notebooks, scripts, and figures.",
    stack: ["Python", "PyTorch", "Weights & Biases", "Kaggle TPU/GPU", "Jupyter"],
    date: "2024–2026",
    metric: { label: "W&B Runs", value: "250" },
    link: "https://github.com/tahmidulferdous/ml-research-log",
    span: "lg:col-span-2",
    order: 5,
  },
  {
    id: "lung-ct-leakage",
    title: "Lung CT Data Leakage Study",
    tag: "Thesis · Medical Imaging",
    blurb:
      "Undergraduate thesis measuring true lung CT classifier accuracy after eliminating slice-level train/test leakage across 188 W&B-logged training runs (ccal-development, dsmat-mamba, diffusion, rectified-flow).",
    stack: ["Python", "PyTorch", "Medical Imaging", "Weights & Biases", "Evaluation"],
    date: "Oct 2026",
    metric: { label: "W&B Runs", value: "188" },
    link: "https://github.com/tahmidulferdous/lung-ct-data-leakage-study",
    order: 6,
  },
  {
    id: "explainer-desktop",
    title: "Explainer Desktop",
    tag: "Desktop App · Private",
    blurb:
      "Lightweight GNOME (Wayland & X11) popup: select text anywhere and press a global shortcut for dictionary definitions, translations, AI answers, and web search. Shipped with MIT license and GitHub Actions release workflow. Private repo; demo on request.",
    stack: ["Tauri v2", "Rust", "Svelte 5", "GitHub Actions", "Linux"],
    date: "Oct 2026",
    metric: { label: "License", value: "MIT" },
    order: 7,
  },
  {
    id: "claude-coach",
    title: "Claude Coach",
    tag: "VS Code Extension · Private",
    blurb:
      "Packaged VS Code extension (.vsix) and CLI monitoring Claude Code logs and live sessions with 21 opt-in guards and fix-mode hooks blocking or redirecting risky actions, verified with automated tests, lint, and typecheck. Private repo; demo on request.",
    stack: ["TypeScript", "VS Code Extension API", "CLI", "Automated Testing"],
    date: "Sep 2026",
    metric: { label: "Guards", value: "21" },
    order: 8,
  },
  {
    id: "agentrank",
    title: "AgentRank",
    tag: "LLM Evaluation · Private",
    blurb:
      "LLM API evaluator verifying free LLM API routes against Artificial Analysis benchmarks and live probes before routing orchestrator or subagent workloads. Private repo.",
    stack: ["Python", "uv", "Playwright", "LLM Evaluation"],
    date: "Sep 2026",
    order: 9,
  },
  {
    id: "awesome-agent-safety",
    title: "Awesome Agent Safety",
    tag: "Open Source · Security",
    blurb:
      "Curated, CI link-checked open-source resource covering agent-specific threat models, prompt-injection guardrails, MCP/A2A security, evals, incidents, and governance.",
    stack: ["AI Agent Security", "MCP/A2A", "Guardrails", "GitHub Actions"],
    date: "Nov 2026",
    metric: { label: "CI", value: "Link-checked" },
    link: "https://github.com/tahmidulferdous/awesome-agent-safety",
    order: 10,
  },
  {
    id: "multi-agent-orchestration",
    title: "Multi-Agent Orchestration Skills",
    tag: "Open Source · Agents",
    blurb:
      "Open-source Claude Code skills (claude-opencode & opus-gemini-orchestrator) delegating implementation, testing, review, and research to lower-cost worker CLIs with verification gates.",
    stack: ["Shell", "Multi-Agent Workflows", "Claude Code", "Gemini CLI"],
    date: "Sep 2026",
    link: "https://github.com/tahmidulferdous/opus-gemini-orchestrator",
    order: 11,
  },
  {
    id: "bangla-poem-gpt",
    title: "BanglaPoemGPT",
    tag: "LLM · Bengali NLP",
    blurb:
      "10M parameter GPT-1-like autoregressive transformer built from scratch for Bengali poetry generation. Trained on 3M-token corpus with character-level tokenization on Kaggle P100 GPU.",
    stack: ["Transformers", "PyTorch", "HuggingFace", "NLP"],
    date: "Feb 2024",
    metric: { label: "Params / Tokens", value: "10M / 3M" },
    link: "https://github.com/tahmidulferdous/bangla-gpt-from-scratch",
    order: 12,
  },
  {
    id: "bengali-digits-dcgan",
    title: "Bengali Digits DCGAN & WGAN",
    tag: "Generative · GAN",
    blurb:
      "Trained DCGAN and WGAN variants from scratch to generate Bengali digits and face images, implementing complete adversarial training loops and evaluation.",
    stack: ["PyTorch", "DCGAN", "WGAN", "Python"],
    date: "Oct 2023",
    metric: { label: "Architecture", value: "DCGAN / WGAN" },
    link: "https://github.com/tahmidulferdous/bengali-digit-gan",
    order: 13,
  },
  {
    id: "packet-counting",
    title: "Packet Counting System",
    tag: "Industrial CV · Automation",
    blurb:
      "Developed and deployed a computer vision system for real-time packet counting and inventory automation within a 15-day contract timeline.",
    stack: ["Computer Vision", "Python"],
    date: "Nov 2024",
    metric: { label: "Delivery", value: "15 days" },
    order: 14,
  },
  {
    id: "bus-counting-tracking",
    title: "Bus Counting and Tracking",
    tag: "Object Detection · Tracking",
    blurb:
      "YOLOv11-based system to detect, count, and track university transit buses in video feeds for automated traffic monitoring.",
    stack: ["YOLOv11", "Computer Vision", "Python"],
    date: "Jun 2023",
    metric: { label: "Model", value: "YOLOv11" },
    order: 15,
  },
  {
    id: "hand-tracking-drawing",
    title: "Hand Tracking Drawing",
    tag: "Applied CV · HCI",
    blurb:
      "Real-time hand tracking drawing app with gesture-based controls for drawing, erasing, undo/redo, and color change via webcam.",
    stack: ["MediaPipe", "OpenCV", "Python"],
    date: "Jun 2023",
    metric: { label: "Control", value: "Gestures" },
    order: 16,
  },
  {
    id: "prompt-gallery",
    title: "Prompt Gallery GNOME Extension",
    tag: "Linux Utility · Open Source",
    blurb: "Desktop extension for organizing and reusing prompts quickly on Linux.",
    stack: ["GNOME", "JavaScript", "Linux"],
    date: "Sep 2026",
    link: "https://github.com/tahmidulferdous/prompt-gallery-gnome-extension",
    order: 17,
  },
  {
    id: "extmon",
    title: "ExtMon",
    tag: "Utility · Open Source",
    blurb: "C++ utility repository.",
    stack: ["C++", "Open Source"],
    date: "Aug 2026",
    link: "https://github.com/tahmidulferdous/ExtMon",
    order: 18,
  },
  {
    id: "projhub-goal-countdown",
    title: "ProjHub & Goal Countdown",
    tag: "Productivity · Private",
    blurb: "Local project dashboard and Super Productivity plugins. Private repo.",
    stack: ["Local Tools", "Plugins"],
    date: "2026",
    order: 19,
  },
];

export const INITIAL_EXPERIENCE: ExperienceItem[] = [
  {
    id: "flyrank-ai",
    role: "Machine Learning Engineering Intern",
    org: "FlyRank AI",
    period: "Jul 2026 — Dec 2026",
    body: "Remote, USA — Machine Learning Engineering Intern.",
    order: 1,
  },
  {
    id: "outlier-ai",
    role: "AI Data Labeling Specialist",
    org: "Outlier AI",
    period: "Nov 2024 — Feb 2025",
    body: "Remote — Annotated and labeled large-scale datasets for machine learning model training with focus on data quality and consistency. Collaborated with teams to refine annotation guidelines and improve dataset accuracy across multiple AI projects.",
    order: 2,
  },
  {
    id: "freelance-cv",
    role: "Computer Vision Engineer (Contract)",
    org: "Freelance Project",
    period: "Nov 2024",
    body: "Remote, USA — Developed and deployed a real-time packet counting system using computer vision for inventory automation within a 15-day timeline.",
    order: 3,
  },
];

export const INITIAL_CERTIFICATIONS: CertificationItem[] = [
  {
    id: "nn-dl",
    title: "Neural Networks & Deep Learning",
    issuer: "DeepLearning.AI · Coursera",
    date: "Jan 2024",
    href: "https://www.coursera.org/account/accomplishments/certificate/Z8ERPLQ3CLFZ",
    image: "/content/cert_nn_dl.webp",
    order: 1,
  },
  {
    id: "improving-dnn",
    title: "Improving Deep Neural Networks",
    issuer: "DeepLearning.AI · Coursera",
    date: "Jan 2024",
    href: "https://www.coursera.org/account/accomplishments/verify/PH5R5XW9ZUC3",
    image: "/content/cert_improving_dnn.webp",
    order: 2,
  },
  {
    id: "cnn",
    title: "Convolutional Neural Networks",
    issuer: "DeepLearning.AI · Coursera",
    date: "Jul 2024",
    href: "https://www.coursera.org/account/accomplishments/verify/URKXK7BZC8JY",
    image: "/content/cert_cnn.webp",
    order: 3,
  },
  {
    id: "sequence-models",
    title: "Sequence Models",
    issuer: "DeepLearning.AI · Coursera",
    date: "Jul 2024",
    href: "https://www.coursera.org/account/accomplishments/certificate/VG3F3QYWC9PG",
    image: "/content/cert_sequence_models.webp",
    order: 4,
  },
  {
    id: "codecademy-ml",
    title: "Data Scientist: Machine Learning",
    issuer: "Codecademy · Professional Certification",
    date: "Feb 2024",
    href: "https://www.codecademy.com/profiles/kashfi20/certificates/8e9e59de3f924b33ad2371faf667129b",
    image: "/content/cert_codecademy_ml.webp",
    order: 5,
  },
];

export const INITIAL_PROFILE: ProfileData = {
  name: "Tahmidul Bin Ferdous",
  tagline: "Building machines that see, understand, and act.",
  bio: "Computer Vision, ML & AI Engineering graduate in Chattogram, Bangladesh (BSc CSE, IIUC, 2022–2026, CGPA 3.311 / 4.00). I build and ship end-to-end ML systems, desktop & CLI developer tools, and automated research pipelines — with 250 W&B-logged training runs, real-time YOLO/OpenCV deployments, and open-source agent safety and orchestration tools.",
  location: "Chattogram, Bangladesh",
  studentStatus: "BSc CSE, IIUC (2022–2026) · CGPA 3.311 / 4.00 (163/163)",
  availability: "Available for ML / AI / CV / engineering roles",
  email: "tahmidulkashfi15@gmail.com",
  portraitUrl: "/content/professional.jpg",
  resumeUrl: "/content/kashfi_resumev2.pdf",
  skills: [
    {
      label: "Specializations",
      items: [
        "Computer Vision",
        "Deep Learning",
        "Fine-Tuning LLMs",
        "NLP",
        "Object Detection",
        "GANs",
        "Diffusion Models",
        "Transformers",
        "LLM Evaluation & Benchmarking",
        "Agent Safety & Multi-Agent Automation",
      ],
    },
    {
      label: "Languages",
      items: ["Python", "SQL", "C++", "TypeScript", "JavaScript", "Rust"],
    },
    {
      label: "Frameworks & Tools",
      items: [
        "PyTorch",
        "TensorFlow",
        "OpenCV",
        "MediaPipe",
        "YOLO",
        "ONNX",
        "Transformers",
        "Ollama",
        "Weights & Biases",
        "Label Studio",
        "Playwright",
        "Tauri v2",
        "Svelte 5",
        "Docker",
        "Git",
        "GitHub Actions",
        "Linux",
      ],
    },
    {
      label: "Libraries",
      items: ["NumPy", "Pandas", "Matplotlib", "scikit-learn", "Albumentations", "FaceNet"],
    },
  ],
  socials: [
    { label: "GitHub", href: "https://github.com/tahmidulferdous" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/tahmidul-kashfi" },
    { label: "Kaggle", href: "https://www.kaggle.com/tahmidulkashfi" },
    { label: "LeetCode", href: "https://leetcode.com/u/tahmidulkashfi15/" },
    { label: "Codeforces", href: "https://codeforces.com/profile/kashfi20" },
  ],
};

const STORAGE_KEYS = {
  PROJECTS: "portfolio_projects_data",
  EXPERIENCE: "portfolio_experience_data",
  CERTIFICATIONS: "portfolio_certs_data",
  PROFILE: "portfolio_profile_data",
};

// Local storage fallback helpers
function getLocal<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch {
    return fallback;
  }
}

function setLocal<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.error("Local storage error:", err);
  }
}

// Portfolio API Service
export async function getPortfolioData(): Promise<{
  projects: Project[];
  experience: ExperienceItem[];
  certifications: CertificationItem[];
  profile: ProfileData;
}> {
  const supabase = getSupabase();

  if (!supabase) {
    return {
      projects: getLocal<Project[]>(STORAGE_KEYS.PROJECTS, INITIAL_PROJECTS),
      experience: getLocal<ExperienceItem[]>(STORAGE_KEYS.EXPERIENCE, INITIAL_EXPERIENCE),
      certifications: getLocal<CertificationItem[]>(
        STORAGE_KEYS.CERTIFICATIONS,
        INITIAL_CERTIFICATIONS,
      ),
      profile: getLocal<ProfileData>(STORAGE_KEYS.PROFILE, INITIAL_PROFILE),
    };
  }

  try {
    const [projectsRes, expRes, certsRes, profileRes] = await Promise.all([
      supabase.from("projects").select("*").order("order", { ascending: true }),
      supabase.from("experience").select("*").order("order", { ascending: true }),
      supabase.from("certifications").select("*").order("order", { ascending: true }),
      supabase.from("profile").select("*").single(),
    ]);

    const projects: Project[] =
      projectsRes.data && projectsRes.data.length > 0
        ? projectsRes.data.map((p) => ({
            id: p.id,
            title: p.title,
            tag: p.tag,
            blurb: p.blurb,
            stack: Array.isArray(p.stack) ? p.stack : JSON.parse(p.stack || "[]"),
            date: p.date,
            metric: p.metric
              ? typeof p.metric === "object"
                ? p.metric
                : JSON.parse(p.metric)
              : undefined,
            video: p.video,
            link: p.link,
            linkedin: p.linkedin,
            span: p.span,
            order: p.order,
          }))
        : getLocal<Project[]>(STORAGE_KEYS.PROJECTS, INITIAL_PROJECTS);

    const experience: ExperienceItem[] =
      expRes.data && expRes.data.length > 0
        ? expRes.data
        : getLocal<ExperienceItem[]>(STORAGE_KEYS.EXPERIENCE, INITIAL_EXPERIENCE);

    const certifications: CertificationItem[] =
      certsRes.data && certsRes.data.length > 0
        ? certsRes.data
        : getLocal<CertificationItem[]>(STORAGE_KEYS.CERTIFICATIONS, INITIAL_CERTIFICATIONS);

    const profile: ProfileData =
      profileRes.data && profileRes.data.name
        ? {
            name: profileRes.data.name,
            tagline: profileRes.data.tagline,
            bio: profileRes.data.bio,
            location: profileRes.data.location,
            studentStatus: profileRes.data.student_status,
            availability: profileRes.data.availability,
            email: profileRes.data.email,
            portraitUrl: profileRes.data.portrait_url,
            resumeUrl: profileRes.data.resume_url,
            skills: (() => {
              const raw =
                typeof profileRes.data.skills === "string"
                  ? JSON.parse(profileRes.data.skills)
                  : profileRes.data.skills || INITIAL_PROFILE.skills;
              return Array.isArray(raw)
                ? raw.map((s: Record<string, unknown>) => {
                    const label = (s.label || s.category || s.name || "") as string;
                    const items = (
                      Array.isArray(s.items) ? s.items : Array.isArray(s.skills) ? s.skills : []
                    ) as string[];
                    return {
                      id: (s.id as string | undefined) || undefined,
                      label,
                      items,
                    };
                  })
                : INITIAL_PROFILE.skills;
            })(),
            socials: (() => {
              const raw =
                typeof profileRes.data.socials === "string"
                  ? JSON.parse(profileRes.data.socials)
                  : profileRes.data.socials || INITIAL_PROFILE.socials;
              return Array.isArray(raw)
                ? raw.map((s: Record<string, unknown>) => ({
                    label: (s.label || s.name || "") as string,
                    href: (s.href || s.url || "#") as string,
                  }))
                : INITIAL_PROFILE.socials;
            })(),
          }
        : getLocal<ProfileData>(STORAGE_KEYS.PROFILE, INITIAL_PROFILE);

    return { projects, experience, certifications, profile };
  } catch (err) {
    console.error("Error fetching portfolio data from Supabase:", err);
    return {
      projects: getLocal<Project[]>(STORAGE_KEYS.PROJECTS, INITIAL_PROJECTS),
      experience: getLocal<ExperienceItem[]>(STORAGE_KEYS.EXPERIENCE, INITIAL_EXPERIENCE),
      certifications: getLocal<CertificationItem[]>(
        STORAGE_KEYS.CERTIFICATIONS,
        INITIAL_CERTIFICATIONS,
      ),
      profile: getLocal<ProfileData>(STORAGE_KEYS.PROFILE, INITIAL_PROFILE),
    };
  }
}

// Save Project
export async function saveProject(project: Project): Promise<void> {
  const supabase = getSupabase();
  if (supabase) {
    await supabase.from("projects").upsert({
      id: project.id,
      title: project.title,
      tag: project.tag,
      blurb: project.blurb,
      stack: project.stack,
      date: project.date,
      metric: project.metric,
      video: project.video,
      link: project.link,
      linkedin: project.linkedin,
      span: project.span,
      order: project.order ?? 0,
      updated_at: new Date().toISOString(),
    });
  }
  // Also save to local storage cache
  const local = getLocal<Project[]>(STORAGE_KEYS.PROJECTS, INITIAL_PROJECTS);
  const idx = local.findIndex((p) => p.id === project.id);
  if (idx >= 0) {
    local[idx] = project;
  } else {
    local.unshift(project);
  }
  setLocal(STORAGE_KEYS.PROJECTS, local);
}

// Delete Project
export async function deleteProject(id: string): Promise<void> {
  const supabase = getSupabase();
  if (supabase) {
    await supabase.from("projects").delete().eq("id", id);
  }
  const local = getLocal<Project[]>(STORAGE_KEYS.PROJECTS, INITIAL_PROJECTS);
  setLocal(
    STORAGE_KEYS.PROJECTS,
    local.filter((p) => p.id !== id),
  );
}

// Save Experience
export async function saveExperience(item: ExperienceItem): Promise<void> {
  const supabase = getSupabase();
  if (supabase) {
    await supabase.from("experience").upsert({
      id: item.id,
      role: item.role,
      org: item.org,
      period: item.period,
      body: item.body,
      order: item.order ?? 0,
      updated_at: new Date().toISOString(),
    });
  }
  const local = getLocal<ExperienceItem[]>(STORAGE_KEYS.EXPERIENCE, INITIAL_EXPERIENCE);
  const idx = local.findIndex((e) => e.id === item.id);
  if (idx >= 0) {
    local[idx] = item;
  } else {
    local.unshift(item);
  }
  setLocal(STORAGE_KEYS.EXPERIENCE, local);
}

// Delete Experience
export async function deleteExperience(id: string): Promise<void> {
  const supabase = getSupabase();
  if (supabase) {
    await supabase.from("experience").delete().eq("id", id);
  }
  const local = getLocal<ExperienceItem[]>(STORAGE_KEYS.EXPERIENCE, INITIAL_EXPERIENCE);
  setLocal(
    STORAGE_KEYS.EXPERIENCE,
    local.filter((e) => e.id !== id),
  );
}

// Save Certification
export async function saveCertification(item: CertificationItem): Promise<void> {
  const supabase = getSupabase();
  if (supabase) {
    await supabase.from("certifications").upsert({
      id: item.id,
      title: item.title,
      issuer: item.issuer,
      date: item.date,
      href: item.href,
      image: item.image,
      order: item.order ?? 0,
      updated_at: new Date().toISOString(),
    });
  }
  const local = getLocal<CertificationItem[]>(STORAGE_KEYS.CERTIFICATIONS, INITIAL_CERTIFICATIONS);
  const idx = local.findIndex((c) => c.id === item.id);
  if (idx >= 0) {
    local[idx] = item;
  } else {
    local.unshift(item);
  }
  setLocal(STORAGE_KEYS.CERTIFICATIONS, local);
}

// Delete Certification
export async function deleteCertification(id: string): Promise<void> {
  const supabase = getSupabase();
  if (supabase) {
    await supabase.from("certifications").delete().eq("id", id);
  }
  const local = getLocal<CertificationItem[]>(STORAGE_KEYS.CERTIFICATIONS, INITIAL_CERTIFICATIONS);
  setLocal(
    STORAGE_KEYS.CERTIFICATIONS,
    local.filter((c) => c.id !== id),
  );
}

// Save Profile & Resume
export async function saveProfile(profile: ProfileData): Promise<void> {
  const supabase = getSupabase();
  if (supabase) {
    await supabase.from("profile").upsert({
      id: "main",
      name: profile.name,
      tagline: profile.tagline,
      bio: profile.bio,
      location: profile.location,
      student_status: profile.studentStatus,
      availability: profile.availability,
      email: profile.email,
      portrait_url: profile.portraitUrl,
      resume_url: profile.resumeUrl,
      skills: profile.skills,
      socials: profile.socials,
      updated_at: new Date().toISOString(),
    });
  }
  setLocal(STORAGE_KEYS.PROFILE, profile);
}

// Upload Media (Video, PDF, Image) to Supabase Storage
export async function uploadPortfolioFile(
  file: File,
  folder: "videos" | "resumes" | "images" | "certs" = "images",
): Promise<string> {
  const supabase = getSupabase();
  const fileExt = file.name.split(".").pop();
  const safeName = `${Date.now()}_${Math.random().toString(36).substring(2, 8)}.${fileExt}`;
  const filePath = `${folder}/${safeName}`;

  if (!supabase) {
    // If Supabase is not connected yet, create a local preview ObjectURL
    console.warn("Supabase credentials not found. Using local Blob URL for preview.");
    return URL.createObjectURL(file);
  }

  const { error } = await supabase.storage.from(PORTFOLIO_BUCKET).upload(filePath, file, {
    cacheControl: "3600",
    upsert: true,
  });

  if (error) {
    throw new Error(`Upload failed: ${error.message}`);
  }

  const { data } = supabase.storage.from(PORTFOLIO_BUCKET).getPublicUrl(filePath);

  return data.publicUrl;
}
