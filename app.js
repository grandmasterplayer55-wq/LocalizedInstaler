const OWNER = "grandmasterplayer55-wq";
const REPOSITORY = "LocalizedInstaller";
const API = `https://api.github.com/repos/${OWNER}/${REPOSITORY}/releases/latest`;
const RELEASES_PAGE = `https://github.com/${OWNER}/${REPOSITORY}/releases`;

const $ = (id) => document.getElementById(id);
$("year").textContent = new Date().getFullYear();

const platformRules = {
  windows: /(windows|win[-_ ]?(x64|x86|arm64)?|\.exe|\.msi)/i,
  macos: /(macos|mac[-_ ]?os|darwin|osx|\.dmg)/i,
  linux: /(linux|\.appimage|\.deb|\.rpm|\.tar\.gz)/i
};

function formatNumber(value) {
  return new Intl.NumberFormat().format(value || 0);
}
function formatDate(value) {
  if (!value) return "Date not provided";
  return new Intl.DateTimeFormat(undefined, { dateStyle: "medium" }).format(new Date(value));
}
function safeText(value, fallback = "Not provided") {
  return typeof value === "string" && value.trim() ? value.trim() : fallback;
}
function setDownload(platform, asset) {
  const button = $(`${platform}-download`);
  const detail = $(`${platform}-detail`);
  if (!asset) {
    button.textContent = "Not available yet";
    button.classList.add("disabled");
    button.setAttribute("aria-disabled", "true");
    button.removeAttribute("href");
    detail.textContent = "No matching file in the latest release.";
    return;
  }
  button.textContent = "Download " + platform;
  button.href = asset.browser_download_url;
  button.classList.remove("disabled");
  button.removeAttribute("aria-disabled");
  button.target = "_blank";
  button.rel = "noopener noreferrer";
  detail.textContent = `${asset.name} · ${formatBytes(asset.size)} · ${formatNumber(asset.download_count)} downloads`;
}
function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return "Size unavailable";
  const units = ["B", "KB", "MB", "GB"];
  let n = bytes, i = 0;
  while (n >= 1024 && i < units.length - 1) { n /= 1024; i++; }
  return `${n.toFixed(i === 0 ? 0 : 1)} ${units[i]}`;
}
function renderError(message) {
  $("status").textContent = "Unavailable";
  $("updated").textContent = "Could not load release data";
  $("error-box").hidden = false;
  $("error-box").textContent = message + " You can still visit the Releases page on GitHub.";
  $("version").textContent = "—";
  $("published").textContent = "Release lookup unavailable";
  $("release-title").textContent = "Release information unavailable";
  $("release-notes").textContent = "Try refreshing this page, or view the releases directly on GitHub.";
  $("release-assets").textContent = "Asset information unavailable";
  for (const p of Object.keys(platformRules)) setDownload(p, null);
}
async function loadLatestRelease() {
  try {
    const response = await fetch(API, {
      headers: { "Accept": "application/vnd.github+json" },
      cache: "no-store"
    });
    if (response.status === 404) {
      throw new Error("No GitHub Release has been published yet. Create a release and attach your platform installer files.");
    }
    if (!response.ok) throw new Error(`GitHub returned status ${response.status}.`);
    const release = await response.json();
    const assets = Array.isArray(release.assets) ? release.assets : [];

    $("version").textContent = safeText(release.tag_name, "Un-tagged");
    $("published").textContent = "Published " + formatDate(release.published_at);
    $("status").textContent = release.draft ? "Draft" : "Current";
    $("updated").textContent = release.prerelease ? "Pre-release" : "Latest stable release";
    $("release-title").textContent = safeText(release.name, release.tag_name || "Latest release");
    $("release-date").textContent = formatDate(release.published_at);
    $("release-notes").textContent = safeText(release.body, "No release notes were provided.");
    $("release-assets").textContent = `${assets.length} file${assets.length === 1 ? "" : "s"} attached`;
    $("release-link").href = release.html_url || RELEASES_PAGE;

    const totalDownloads = assets.reduce((sum, asset) => sum + (Number(asset.download_count) || 0), 0);
    $("download-count").textContent = formatNumber(totalDownloads);

    for (const [platform, rule] of Object.entries(platformRules)) {
      const match = assets.find(asset => rule.test(asset.name));
      setDownload(platform, match);
    }
    $("error-box").hidden = true;
  } catch (error) {
    renderError(error.message || "An unexpected error occurred.");
  }
}
loadLatestRelease();
