export type PlatformId = "macos-arm64" | "macos-x64" | "windows-x64" | "linux-x64";

export interface DownloadArtifact {
  id: PlatformId;
  label: string;
  osGroup: "macOS" | "Windows" | "Linux";
  archLabel: string;
  filename: string;
  sha256: string | null;
}

export const SITE_CONFIG = {
  appName: "SwiftFile",
  tagline: "Free, local, open-source, deterministic tax software.",
  repoUrl: "https://github.com/Sand1929/swiftfile",
  releasesUrl: "https://github.com/Sand1929/swiftfile/releases/latest",
  releaseTag: "v0.1.0",
  taxYear: 2025,
  checksumsFilename: "SHA256SUMS.txt",
} as const;

const RELEASE_BASE = `${SITE_CONFIG.repoUrl}/releases/download/${SITE_CONFIG.releaseTag}`;

export const DOWNLOAD_ARTIFACTS: readonly DownloadArtifact[] = [
  {
    id: "macos-arm64",
    label: "macOS (Apple Silicon)",
    osGroup: "macOS",
    archLabel: "M1 / M2 / M3 / M4 • .dmg",
    filename: `SwiftFile_${SITE_CONFIG.releaseTag.slice(1)}_aarch64.dmg`,
    sha256: null,
  },
  {
    id: "macos-x64",
    label: "macOS (Intel)",
    osGroup: "macOS",
    archLabel: "x86_64 • .dmg",
    filename: `SwiftFile_${SITE_CONFIG.releaseTag.slice(1)}_x64.dmg`,
    sha256: null,
  },
  {
    id: "windows-x64",
    label: "Windows (64-bit)",
    osGroup: "Windows",
    archLabel: "x64 Installer • .msi",
    filename: `SwiftFile_${SITE_CONFIG.releaseTag.slice(1)}_x64_en-US.msi`,
    sha256: null,
  },
  {
    id: "linux-x64",
    label: "Linux (AppImage)",
    osGroup: "Linux",
    archLabel: "x86_64 • .AppImage",
    filename: `SwiftFile_${SITE_CONFIG.releaseTag.slice(1)}_amd64.AppImage`,
    sha256: null,
  },
] as const;

export function artifactDownloadUrl(artifact: DownloadArtifact): string {
  return `${RELEASE_BASE}/${artifact.filename}`;
}

export function checksumsUrl(): string {
  return `${RELEASE_BASE}/${SITE_CONFIG.checksumsFilename}`;
}
