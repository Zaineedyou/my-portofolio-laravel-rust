export type GitHubLanguage = {
  name: string;
  bytes: number;
  percentage: number;
};

type LanguageCacheEntry = {
  cachedAt: number;
  languages: GitHubLanguage[];
};

const CACHE_KEY_PREFIX = "zaineedyou:github-languages:v1:";
const CACHE_TTL_MS = 24 * 60 * 60 * 1000;
const memoryCache = new Map<string, LanguageCacheEntry>();

function getRepositoryPath(repositoryUrl: string) {
  try {
    const url = new URL(repositoryUrl);
    if (url.hostname !== "github.com") return null;

    const [owner, repository] = url.pathname.split("/").filter(Boolean);
    if (!owner || !repository) return null;
    return `${owner}/${repository.replace(/\.git$/, "")}`;
  } catch {
    return null;
  }
}

function isLanguage(value: unknown): value is GitHubLanguage {
  if (!value || typeof value !== "object") return false;
  const language = value as Partial<GitHubLanguage>;
  return typeof language.name === "string"
    && typeof language.bytes === "number"
    && Number.isFinite(language.bytes)
    && typeof language.percentage === "number"
    && Number.isFinite(language.percentage);
}

function readCache(repositoryPath: string): LanguageCacheEntry | null {
  const inMemory = memoryCache.get(repositoryPath);
  if (inMemory) return inMemory;

  try {
    const raw = window.localStorage.getItem(`${CACHE_KEY_PREFIX}${repositoryPath}`);
    if (!raw) return null;

    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return null;
    const entry = parsed as Partial<LanguageCacheEntry>;
    if (typeof entry.cachedAt !== "number"
      || !Number.isFinite(entry.cachedAt)
      || !Array.isArray(entry.languages)
      || !entry.languages.every(isLanguage)) {
      return null;
    }

    const validEntry = entry as LanguageCacheEntry;
    memoryCache.set(repositoryPath, validEntry);
    return validEntry;
  } catch {
    // Storage may be disabled or unavailable; fetching still works without it.
    return null;
  }
}

function writeCache(repositoryPath: string, entry: LanguageCacheEntry) {
  memoryCache.set(repositoryPath, entry);
  try {
    window.localStorage.setItem(`${CACHE_KEY_PREFIX}${repositoryPath}`, JSON.stringify(entry));
  } catch {
    // Keep the in-memory cache even when persistent storage is unavailable.
  }
}

export async function fetchGitHubLanguages(repositoryUrl: string, signal?: AbortSignal) {
  const repositoryPath = getRepositoryPath(repositoryUrl);
  if (!repositoryPath) throw new Error("Repository GitHub tidak ditemukan.");

  const cached = readCache(repositoryPath);
  if (cached && Date.now() - cached.cachedAt < CACHE_TTL_MS) return cached.languages;

  try {
    const response = await fetch(`https://api.github.com/repos/${repositoryPath}/languages`, {
      headers: { Accept: "application/vnd.github+json" },
      signal,
    });

    if (!response.ok) throw new Error(`GitHub API responded with ${response.status}.`);

    const languageBytes = (await response.json()) as Record<string, unknown>;
    const validLanguageBytes = Object.entries(languageBytes).filter(
      (entry): entry is [string, number] => typeof entry[1] === "number" && Number.isFinite(entry[1]) && entry[1] >= 0,
    );
    const totalBytes = validLanguageBytes.reduce((sum, [, bytes]) => sum + bytes, 0);
    const languages = totalBytes
      ? validLanguageBytes
        .sort(([, firstBytes], [, secondBytes]) => secondBytes - firstBytes)
        .map(([name, bytes]) => ({
          name,
          bytes,
          percentage: Math.round((bytes / totalBytes) * 1000) / 10,
        }))
      : [];

    writeCache(repositoryPath, { cachedAt: Date.now(), languages });
    return languages;
  } catch (error) {
    if (signal?.aborted) throw error;
    if (cached) return cached.languages;
    throw error;
  }
}
