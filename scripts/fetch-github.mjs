import { execSync } from "node:child_process";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const USERNAME = process.env.GITHUB_USER || "IqraSayyed";
const API = "https://api.github.com";

const FEATURED = [
  "glamour-us",
  "One-Random-Thing",
  "MicroRedis",
  "stock-price-forecasting",
  "Student-Training-Portal",
];

const SKIP_PROJECTS = ["iqra", "IqraSayyed"];

const DEFAULT_PERSONALIZATION = {
  title: "Data Science Student",
  tagline: "Data, technology, and AI — building things that make sense.",
  bio: "A Data Science student trying to make sense of data, technology, and occasionally her own project ideas.\n\nI enjoy solving problems, exploring new technologies, and building things just to see if I can. Interested in Machine Learning, AI, and Software Engineering and maybe more.\n\nDo I have everything figured out? Absolutely not. Am I going to try anyway? Obviously.",
  location: null,
  email: null,
  phone: null,
  website: null,
  socials: {
    github: `https://github.com/${USERNAME}`,
    linkedin: "https://linkedin.com/in/iqra-sayyed-20995a377/",
    twitter: null,
  },
  experience: [
    {
      id: "exp-1",
      company: "Independent",
      role: "Data Science Student & Builder",
      location: "",
      startDate: "2025-06",
      endDate: null,
      description:
        "Building projects across data science, AI, and software engineering — from an automated EDA and insight engine (VIZORA) and a multi-threaded Redis clone (MicroRedis) to a context-aware skincare recommendation engine (glamour-us).",
      current: true,
    },
  ],
  education: [
    {
      id: "edu-1",
      institution: "SDBI - School Of Data Science & Business Intelligence",
      degree: "Bachelor in Data Science",
      field: "",
      startYear: "2025",
      endYear: "2028",
      location: "",
      details: "",
    },
  ],
  languages: [],
  skills: [
    {
      category: "Data & Machine Learning",
      skills:
        "Python, Pandas, Jupyter, Exploratory Data Analysis, Time-Series Forecasting, TimesFM, LoRA, Hidden Markov Models, Mixture of Experts",
    },
    {
      category: "Engineering",
      skills:
        "TypeScript, JavaScript, HTML, CSS, TCP Networking, Redis, FastAPI",
    },
    {
      category: "Tools & Workflow",
      skills: "Git, GitHub, Jupyter Notebook, Data Visualization",
    },
  ],
  featuredRepos: FEATURED,
  blogMode: "sample",
  photo: null,
  resumeUrl: null,
  certifications: [
    {
      id: "cert-1",
      name: "Data Labeling Job Simulation",
      issuer: "Forage",
      year: "2025",
      link: "https://www.theforage.com/completion-certificates/HgpPSsyQpzob6HEh9/Fnbjyox4Y4SciuEGF_HgpPSsyQpzob6HEh9_6906168ef292034ffef914c5_1765642834820_completion_certificate.pdf",
    },
    {
      id: "cert-2",
      name: "Data Science Job Simulation",
      issuer: "Forage",
      year: "2025",
      link: "https://www.theforage.com/completion-certificates/tMjbs76F526fF5v3G/NjynCWzGSaWXQCxSX_tMjbs76F526fF5v3G_6906168ef292034ffef914c5_1765697921273_completion_certificate.pdf",
    },
    {
      id: "cert-3",
      name: "Generative AI for Beginners",
      issuer: "Simplilearn",
      year: "2025",
      link: "https://simpli-web.app.link/e/Kt0dX1za4Yb",
    },
    {
      id: "cert-4",
      name: "R Programming for Beginners",
      issuer: "Simplilearn",
      year: "2025",
      link: "https://simpli-web.app.link/e/lC0TA8nh4Yb",
    },
    {
      id: "cert-5",
      name: "Cyber Job Simulation",
      issuer: "Forage",
      year: "2025",
      link: "https://www.theforage.com/completion-certificates/9PBTqmSxAf6zZTseP/E9pA6qsdbeyEkp3ti_9PBTqmSxAf6zZTseP_6906168ef292034ffef914c5_1762008463832_completion_certificate.pdf",
    },
    {
      id: "cert-6",
      name: "Microsoft Excel - Beginners to Advance with Example",
      issuer: "Udemy",
      year: "2025",
      link: "https://www.udemy.com/certificate/UC-e762a2bb-b5b7-4c5a-ac8c-726345bfaaad/",
    },
  ],
  notes:
    "Certifications and education synced from LinkedIn. Replace public/resume.pdf with the latest CV when available.",
};

function getToken() {
  if (process.env.GITHUB_TOKEN) return process.env.GITHUB_TOKEN;
  try {
    return execSync("gh auth token", { encoding: "utf8" }).trim();
  } catch {
    throw new Error(
      "No GitHub token found. Set GITHUB_TOKEN or authenticate with `gh auth login`.",
    );
  }
}

const token = getToken();

async function api(pathname) {
  const response = await fetch(`${API}${pathname}`, {
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${token}`,
      "User-Agent": "iqra-portfolio-fetch",
      "X-GitHub-Api-Version": "2022-11-28",
    },
  });

  if (response.status === 404) return null;
  if (!response.ok) {
    throw new Error(`${pathname} -> ${response.status} ${response.statusText}`);
  }
  return response.json();
}

async function getReadme(fullName) {
  const data = await api(`/repos/${fullName}/readme`);
  if (!data?.content) return "";
  return Buffer.from(data.content, data.encoding || "base64")
    .toString("utf8")
    .slice(0, 20000);
}

function addLanguages(totals, languages) {
  for (const [name, bytes] of Object.entries(languages || {})) {
    totals[name] = (totals[name] || 0) + Number(bytes);
  }
}

function toMarkdown(info) {
  const { profile, personalization, repos, derived } = info;
  const lines = [];
  lines.push("# Iqra's Information");
  lines.push("");
  lines.push(
    `Generated from the GitHub API on ${new Date(info.generatedAt).toLocaleString("en-US")}.`,
  );
  lines.push("");
  lines.push("## Profile");
  lines.push("");
  lines.push(`- Name: ${profile.name || profile.login}`);
  lines.push(`- GitHub: ${profile.htmlUrl}`);
  lines.push(`- Avatar: ${profile.avatarUrl}`);
  if (personalization.title) lines.push(`- Title: ${personalization.title}`);
  if (personalization.location?.city)
    lines.push(
      `- Location: ${[personalization.location.city, personalization.location.country].filter(Boolean).join(", ")}`,
    );
  if (personalization.email) lines.push(`- Email: ${personalization.email}`);
  if (personalization.phone) lines.push(`- Phone: ${personalization.phone}`);
  if (personalization.resumeUrl)
    lines.push(`- Résumé: ${personalization.resumeUrl}`);
  for (const [key, url] of Object.entries(personalization.socials || {})) {
    if (url) lines.push(`- ${key}: ${url}`);
  }
  lines.push("");
  lines.push("## Bio");
  lines.push("");
  lines.push(personalization.bio || profile.readme || "_Not provided._");
  lines.push("");
  lines.push("## Experience");
  lines.push("");
  if (personalization.experience?.length) {
    for (const job of personalization.experience) {
      const range = [job.startDate, job.current ? "Present" : job.endDate]
        .filter(Boolean)
        .join(" — ");
      lines.push(`### ${job.role}${job.company ? ` — ${job.company}` : ""}`);
      lines.push("");
      if (range) lines.push(`- ${range}`);
      if (job.description) lines.push(`- ${job.description}`);
      lines.push("");
    }
  } else {
    lines.push("_Not provided._");
    lines.push("");
  }
  lines.push("## Education");
  lines.push("");
  if (personalization.education?.length) {
    for (const item of personalization.education) {
      const title = [item.degree, item.field].filter(Boolean).join(" in ");
      lines.push(`### ${title || "Education"}`);
      lines.push("");
      if (item.institution) lines.push(`- Institution: ${item.institution}`);
      const range = [item.startYear, item.endYear].filter(Boolean).join(" — ");
      if (range) lines.push(`- Years: ${range}`);
      if (item.details) lines.push(`- ${item.details}`);
      lines.push("");
    }
  } else {
    lines.push("_Not provided._");
    lines.push("");
  }
  lines.push("## Human languages");
  lines.push("");
  if (personalization.languages?.length) {
    for (const item of personalization.languages) {
      lines.push(`- ${item.language} — ${item.proficiency}`);
    }
  } else {
    lines.push("_Not provided._");
  }
  lines.push("");
  lines.push("## Programming languages by bytes");
  lines.push("");
  lines.push("| Language | Bytes |");
  lines.push("| --- | ---: |");
  for (const item of derived.languagesByBytes) {
    lines.push(`| ${item.name} | ${item.bytes.toLocaleString("en-US")} |`);
  }
  lines.push("");
  lines.push("## Certifications");
  lines.push("");
  if (personalization.certifications?.length) {
    for (const cert of personalization.certifications) {
      const meta = [cert.issuer, cert.year].filter(Boolean).join(", ");
      lines.push(`- ${cert.name}${meta ? ` — ${meta}` : ""}`);
      if (cert.link) lines.push(`  - ${cert.link}`);
    }
  } else {
    lines.push("_Not provided._");
  }
  lines.push("");
  lines.push("## Featured projects");
  lines.push("");
  for (const name of derived.featuredRepos) {
    const repo = repos.find((item) => item.name === name);
    if (!repo) continue;
    lines.push(`### ${repo.name}`);
    lines.push("");
    lines.push(repo.description || "_No description._");
    lines.push("");
    lines.push(`- Repo: ${repo.url}`);
    if (repo.homepage) lines.push(`- Live: ${repo.homepage}`);
    if (repo.languages) {
      const langs = Object.entries(repo.languages)
        .map(([lang, bytes]) => `${lang} (${bytes})`)
        .join(", ");
      if (langs) lines.push(`- Languages: ${langs}`);
    }
    lines.push("");
  }
  lines.push("## All public repositories");
  lines.push("");
  lines.push("| Repo | Language | Stars | Visibility |");
  lines.push("| --- | --- | ---: | --- |");
  for (const repo of repos) {
    lines.push(
      `| [${repo.name}](${repo.url}) | ${repo.language || "—"} | ${repo.stars} | ${repo.visibility} |`,
    );
  }
  lines.push("");
  lines.push("## Still needed for personalization");
  lines.push("");
  const missing = [];
  if (!personalization.location) missing.push("location");
  if (!personalization.email) missing.push("email");
  if (!personalization.phone) missing.push("phone (optional)");
  if (!personalization.website) missing.push("website (optional)");
  if (!personalization.education?.length) missing.push("education");
  else if (personalization.education.some((item) => !item.institution))
    missing.push("education institution");
  if (!personalization.languages?.length) missing.push("human languages");
  if (!personalization.photo) missing.push("custom photo (optional)");
  lines.push(missing.length ? missing.map((item) => `- ${item}`).join("\n") : "- None 🎉");
  lines.push("");
  return lines.join("\n");
}

async function main() {
  const profile = await api(`/users/${USERNAME}`);
  const reposRaw = await api(
    `/users/${USERNAME}/repos?per_page=100&type=owner&sort=updated`,
  );

  const repos = [];
  const languageTotals = {};

  for (const repo of reposRaw) {
    const languages = (await api(`/repos/${repo.full_name}/languages`)) || {};
    addLanguages(languageTotals, languages);
    const readme = await getReadme(repo.full_name);

    repos.push({
      name: repo.name,
      fullName: repo.full_name,
      visibility: repo.visibility,
      description: repo.description,
      url: repo.html_url,
      homepage: repo.homepage || null,
      language: repo.language,
      languages,
      topics: repo.topics || [],
      stars: repo.stargazers_count,
      forks: repo.forks_count,
      openIssues: repo.open_issues_count,
      createdAt: repo.created_at,
      pushedAt: repo.pushed_at,
      archived: repo.archived,
      readme,
    });
  }

  const languagesByBytes = Object.entries(languageTotals)
    .map(([name, bytes]) => ({ name, bytes }))
    .sort((a, b) => b.bytes - a.bytes);

  const rootPath = path.resolve("iqras-information.json");
  let existingPersonalization = null;
  try {
    const existing = JSON.parse(await readFile(rootPath, "utf8"));
    existingPersonalization = existing.personalization || null;
  } catch {
    existingPersonalization = null;
  }

  const featuredRepos = FEATURED.filter((name) =>
    repos.some((repo) => repo.name === name),
  );

  const personalization = {
    ...DEFAULT_PERSONALIZATION,
    ...(existingPersonalization || {}),
    socials: {
      ...DEFAULT_PERSONALIZATION.socials,
      ...(existingPersonalization?.socials || {}),
    },
    featuredRepos:
      existingPersonalization?.featuredRepos?.length > 0
        ? existingPersonalization.featuredRepos
        : featuredRepos,
  };

  const info = {
    generatedAt: new Date().toISOString(),
    source: {
      provider: "GitHub REST API",
      username: USERNAME,
      endpoints: [
        `/users/${USERNAME}`,
        `/users/${USERNAME}/repos`,
        `/repos/{owner}/{repo}/languages`,
        `/repos/{owner}/{repo}/readme`,
      ],
    },
    profile: {
      login: profile.login,
      name: profile.name,
      avatarUrl: profile.avatar_url,
      htmlUrl: profile.html_url,
      company: profile.company,
      blog: profile.blog || null,
      location: profile.location,
      email: profile.email,
      twitterUsername: profile.twitter_username,
      bio: profile.bio,
      publicRepos: profile.public_repos,
      followers: profile.followers,
      following: profile.following,
      createdAt: profile.created_at,
      updatedAt: profile.updated_at,
      readme:
        repos.find((repo) => repo.name === USERNAME)?.readme ||
        repos.find((repo) => repo.name.toLowerCase() === USERNAME.toLowerCase())
          ?.readme ||
        "",
    },
    repos,
    derived: {
      languagesByBytes,
      featuredRepos: personalization.featuredRepos,
    },
    personalization,
  };

  const projects = repos
    .filter((repo) => !SKIP_PROJECTS.includes(repo.name))
    .filter((repo) => repo.description || repo.homepage)
    .map((repo) => ({
      name: repo.name,
      description: repo.description,
      url: repo.url,
      homepage: repo.homepage,
      language: repo.language,
      languages: repo.languages,
      topics: repo.topics,
      stars: repo.stars,
      createdAt: repo.createdAt,
      pushedAt: repo.pushedAt,
      featured: personalization.featuredRepos.includes(repo.name),
    }))
    .sort((a, b) => {
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      const ai = personalization.featuredRepos.indexOf(a.name);
      const bi = personalization.featuredRepos.indexOf(b.name);
      if (ai !== -1 || bi !== -1) return ai - bi;
      return b.stars - a.stars;
    });

  const lean = {
    generatedAt: info.generatedAt,
    profile: info.profile,
    personalization,
    projects,
  };

  await writeFile(rootPath, `${JSON.stringify(info, null, 2)}\n`, "utf8");
  await writeFile(
    path.resolve("iqras-information.md"),
    toMarkdown(info),
    "utf8",
  );
  await mkdir(path.resolve("src/data"), { recursive: true });
  await writeFile(
    path.resolve("src/data/github.generated.json"),
    `${JSON.stringify(lean, null, 2)}\n`,
    "utf8",
  );

  console.log(
    `Wrote iqras-information.json, iqras-information.md, and src/data/github.generated.json (${repos.length} public repos).`,
  );
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
