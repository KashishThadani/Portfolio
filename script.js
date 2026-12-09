const PROJECTS = [
  {
    id: "adas",
    category: "adas",
    tag: "ADAS · Edge Autonomy",
    title: "A01 — Autonomous Vehicle ADAS Stack",
    summary:
      "Lane Keep Assist (Kalman Filter + MPC), Adaptive Cruise Control, and AEB with YOLO-radar fusion and CAN bus actuation.",
    github: "https://github.com/KashishThadani/baja-adas-autonomous-stack",
    video: "assets/videos/a01-adas-demo.mp4",
    photos: ["assets/images/project-adas.svg"]
  },
  {
    id: "rag",
    category: "ai backend",
    tag: "Applied AI · Backend",
    title: "PolicyPulse AI — Insurance Claim RAG Engine",
    summary:
      "Flask API and dense semantic RAG engine indexing PDF, DOCX, and EML policies for explainable claim decisions.",
    github: "https://github.com/KashishThadani/insurance-claim-rag-engine",
    video: "assets/videos/policypulse-demo.mp4",
    photos: ["assets/images/project-rag.svg"]
  },
  {
    id: "aarya",
    category: "ai adas",
    tag: "Computer Vision · Jetson",
    title: "AARYA — Real-Time Sapling Monitoring",
    summary:
      "YOLOv8 keypoint angle pipeline deployed on Jetson with a Flask telemetry API for automated sapling quality checks.",
    github: "https://github.com/KashishThadani/autonomous-sapling-monitoring",
    video: "assets/videos/aarya-demo.mp4",
    photos: ["assets/images/project-aarya.svg"]
  },
  {
    id: "shiprouting",
    category: "ai backend",
    tag: "Optimization · GIS",
    title: "Multi-Objective Ship Route Optimizer",
    summary:
      "SIH 2024 genetic algorithm optimizer using DEAP and Cartopy GIS shapefiles for fuel-efficient maritime routing.",
    github: "https://github.com/KashishThadani/sih-ship-route-optimizer",
    video: "assets/videos/shiprouting-demo.mp4",
    photos: ["assets/images/project-shiprouting.svg"]
  },
  {
    id: "amazonml",
    category: "ai",
    tag: "Multimodal ML · OCR + CV",
    title: "Multimodal Product Attribute Extractor",
    summary:
      "Amazon ML Challenge pipeline combining Tesseract OCR, TF-IDF, EfficientNetB0 embeddings, and CatBoost.",
    github: "https://github.com/KashishThadani/amazon-ml-multimodal-extractor",
    video: "assets/videos/amazonml-demo.mp4",
    photos: ["assets/images/project-amazonml.svg"]
  },
  {
    id: "gamechar",
    category: "ai",
    tag: "Applied GenAI · Python",
    title: "AI Game Character Designer",
    summary:
      "Streamlit generator creating structured RPG character profiles, balanced attributes, and exportable character cards.",
    github: "https://github.com/KashishThadani/Game_char_Generator",
    video: "assets/videos/gamechar-demo.mp4",
    photos: ["assets/images/project-gamechar.svg"]
  }
];

const grid = document.getElementById("projectsGrid");
const modal = document.getElementById("mediaModal");
const modalTitle = document.getElementById("modalTitle");
const modalStage = document.getElementById("modalStage");
const thumbStrip = document.getElementById("thumbStrip");

function renderProjects(filter = "all") {
  const visible =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category.split(" ").includes(filter));

  grid.innerHTML = visible
    .map(
      (p) => `
      <article class="project-card">
        <div class="project-thumb" onclick="openMedia('${p.id}')">
          <img src="${p.photos[0]}" alt="${p.title} preview" />
          <span class="play-pill">Photos &amp; Video ▶</span>
        </div>
        <div class="project-body">
          <div class="project-tag">${p.tag}</div>
          <h3>${p.title}</h3>
          <p>${p.summary}</p>
          <div class="project-links">
            <a class="github-link" href="${p.github}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <button class="link-btn" type="button" onclick="openMedia('${p.id}')">Watch Demo</button>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

function showVideo(project) {
  modalStage.innerHTML = "";
  const video = document.createElement("video");
  video.controls = true;
  video.playsInline = true;
  video.src = project.video;

  video.onerror = () => {
    modalStage.innerHTML = `
      <div class="video-fallback">
        <p style="margin:0 0 0.4rem; font-weight:500; color:var(--ink);">Demo video ready to attach</p>
        <span>Add <code>${project.video}</code> to play it here automatically.</span>
      </div>
    `;
  };
  modalStage.appendChild(video);
}

function showPhoto(src, title) {
  modalStage.innerHTML = `<img src="${src}" alt="${title}" />`;
}

window.openMedia = function (projectId) {
  const project = PROJECTS.find((p) => p.id === projectId);
  if (!project) return;

  modalTitle.textContent = project.title;
  showVideo(project);

  const items = [
    `<button class="thumb-item active" type="button" data-kind="video" style="font-size:0.75rem; color:var(--accent); font-weight:600;">Video ▶</button>`,
    ...project.photos.map(
      (src, idx) =>
        `<button class="thumb-item" type="button" data-kind="photo" data-src="${src}"><img src="${src}" alt="${project.title} photo ${idx + 1}" /></button>`
    )
  ];
  thumbStrip.innerHTML = items.join("");

  thumbStrip.querySelectorAll(".thumb-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      thumbStrip.querySelectorAll(".thumb-item").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      if (btn.dataset.kind === "video") {
        showVideo(project);
      } else {
        showPhoto(btn.dataset.src, project.title);
      }
    });
  });

  modal.classList.add("open");
};

function closeModal() {
  modal.classList.remove("open");
  modalStage.innerHTML = "";
}

document.getElementById("closeModalBtn").addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
});

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderProjects(btn.dataset.filter);
  });
});

renderProjects();
