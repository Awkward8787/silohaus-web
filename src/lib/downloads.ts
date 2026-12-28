import { apiBase } from "./checkout";

function configured(name: keyof ImportMetaEnv, fallback: string): string {
  const value = import.meta.env[name]?.trim();
  return value && value.length > 0 ? value : fallback;
}

export interface DownloadFile {
  id: string;
  name: string;
  label: string;
  href: string;
  sha256: string;
  note: string;
}

export function downloadFiles(): DownloadFile[] {
  const api = apiBase();
  return [
    {
      id: "mac-dmg",
      name: "macOS DMG",
      label: "Download macOS DMG",
      href: configured("VITE_MAC_DMG_URL", `${api}/v1/downloads/mac`),
      sha256: configured("VITE_MAC_DMG_SHA256", ""),
      note: "Disk image. Drag Silohaus into Applications.",
    },
    {
      id: "mac-zip",
      name: "macOS ZIP",
      label: "Download macOS ZIP",
      href: configured("VITE_MAC_ZIP_URL", `${api}/v1/downloads/mac.zip`),
      sha256: configured("VITE_MAC_ZIP_SHA256", ""),
      note: "Zipped app bundle for the same Mac build.",
    },
    {
      id: "win-exe",
      name: "Windows Setup EXE",
      label: "Download Windows Setup",
      href: configured("VITE_WIN_EXE_URL", `${api}/v1/downloads/windows`),
      sha256: configured("VITE_WIN_EXE_SHA256", ""),
      note: "64-bit installer. You choose the install folder.",
    },
  ];
}

export const CHECKSUM_PENDING =
  "SHA-256 for this file is published with the release. This page shows the digest when the release configuration includes it. Compare that digest with the file you downloaded before you open the installer.";
