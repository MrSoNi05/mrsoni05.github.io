// Add only public professional links you are comfortable sharing.
// Leave a field blank to hide it. No account URLs or personal contact data are guessed.
const profile = {
  linkedin: "",
  github: "",
  publicEmail: "",
  resumeUrl: "" // e.g. "resume-public.pdf"; upload a version with private details removed.
};
document.addEventListener("DOMContentLoaded", () => {
  const links = [
    ["LinkedIn", profile.linkedin, /^https:\/\/(?:www\.)?linkedin\.com\//i],
    ["GitHub", profile.github, /^https:\/\/(?:www\.)?github\.com\//i],
    ["Email", profile.publicEmail ? "mailto:" + profile.publicEmail : "", /^mailto:[^\s@]+@[^\s@]+\.[^\s@]+$/i],
    ["Public resume", profile.resumeUrl, /^(?:https:\/\/[^\s]+|[\w.-]+\.pdf)$/i],
  ];
  const target = document.querySelector("#profile-links");
  for (const [label, href, rule] of links) {
    if (!href || !rule.test(href)) continue;
    const link = document.createElement("a");
    link.className = "btn secondary";
    link.href = href;
    link.textContent = label;
    if (href.startsWith("https://")) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
    target.append(link);
  }
  if (target.children.length) {
    document.querySelector("#connect").hidden = false;
    document.querySelector("#connect-nav").hidden = false;
  }
});
