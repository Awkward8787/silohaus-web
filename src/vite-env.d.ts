/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_URL?: string;
  readonly VITE_MAC_DMG_URL?: string;
  readonly VITE_MAC_ZIP_URL?: string;
  readonly VITE_WIN_EXE_URL?: string;
  readonly VITE_MAC_DMG_SHA256?: string;
  readonly VITE_MAC_ZIP_SHA256?: string;
  readonly VITE_WIN_EXE_SHA256?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
