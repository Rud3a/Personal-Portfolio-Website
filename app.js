const KEY = "portfolio_profile_v1";
const defaults = {
  name: "Alex Rivera",
  headline: "B.S. Candidate · Data & Software Engineering",
  bio: "Focused on turning research and messy datasets into clear, reliable tools.",
  degree: "B.S. in Computer Science · State University · GPA 3.85/4.0",
  skills: ["Python", "SQL", "TypeScript", "Technical Writing", "Git", "Data Visualization"]
};

function loadProfile() {
  try {
    return { ...defaults, ...JSON.parse(localStorage.getItem(KEY) || "{}") };
  } catch {
    return { ...defaults };
  }
}

function render(data) {
  document.title = `${data.name} — Portfolio`;
  document.getElementById("brandName").textContent = data.name;
  document.getElementById("heroName").textContent = data.name;
  document.getElementById("heroHeadline").textContent = data.headline;
  document.getElementById("heroBio").textContent = data.bio;
  document.getElementById("degreeMeta").textContent = data.degree;

  const skillsEl = document.getElementById("skillsList");
  skillsEl.innerHTML = "";
  data.skills.forEach((s) => {
    const span = document.createElement("span");
    span.className = "tag";
    span.textContent = s;
    skillsEl.appendChild(span);
  });

  document.getElementById("inName").value = data.name;
  document.getElementById("inHeadline").value = data.headline;
  document.getElementById("inDegree").value = data.degree;
  document.getElementById("inSkills").value = data.skills.join(", ");
  document.getElementById("inBio").value = data.bio;
}

const editor = document.getElementById("editor");
document.getElementById("toggleEditor").addEventListener("click", () => {
  editor.classList.toggle("open");
});

document.getElementById("saveBtn").addEventListener("click", () => {
  const updated = {
    name: document.getElementById("inName").value.trim() || defaults.name,
    headline: document.getElementById("inHeadline").value.trim() || defaults.headline,
    degree: document.getElementById("inDegree").value.trim() || defaults.degree,
    bio: document.getElementById("inBio").value.trim() || defaults.bio,
    skills: document.getElementById("inSkills").value
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
  };
  localStorage.setItem(KEY, JSON.stringify(updated));
  render(updated);
  editor.classList.remove("open");
});

document.getElementById("resetBtn").addEventListener("click", () => {
  localStorage.removeItem(KEY);
  render(defaults);
});

render(loadProfile());