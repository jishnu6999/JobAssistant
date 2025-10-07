// src/services/api.js
// Frontend-only mock APIs. No UI imports here.

export async function analyzeResumeFile(file, jobUrl = "") {
  // Try to read text (works for TXT/MD; PDFs/DOCX may be partial)
  let text = "";
  try { text = await file.text(); } catch (_) {}

  const lower = (text || "").toLowerCase();
  const keywords = ["experience", "projects", "education", "skills", "summary", "certifications"];

  let hits = 0;
  for (const k of keywords) if (lower.includes(k)) hits += 1;

  // crude score: base 60 + keyword hits * 6, +4 if jobUrl present, capped 100
  let score = Math.min(100, 60 + hits * 6 + (jobUrl ? 4 : 0));

  const tips = [];
  if (!lower.includes("summary")) tips.push("Add a concise professional summary (2–3 lines).");
  if (!lower.includes("skills")) tips.push("Include a focused Skills section with role-relevant keywords.");
  if (!/\b20[0-9]{2}\b/.test(lower)) tips.push("Add recent dates to show recency and continuity.");
  if (file.size > 350 * 1024) tips.push("Consider trimming to 1–2 pages for readability.");
  if (tips.length === 0) tips.push("Great structure! Align bullet points to the job description for extra lift.");

  return { score, tips };
}

export async function analyzeResume(payload) {
  // simple mock; keep if other parts call it
  return Promise.resolve({
    score: 80,
    tips: ["Quantify achievements", "Align with JD keywords"],
  });
}

export async function generateAnswers(jobUrl, profile) {
  return Promise.resolve([
    { id: 1, title: "Why this company?", text: "Because of your mission and the impact of..." },
    { id: 2, title: "Highlight relevant experience", text: "In my previous role, I led..." },
  ]);
}

// ⛔️ No default export on purpose, to catch wrong imports.
