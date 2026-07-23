interface VersionedPayload {
  version: number;
  savedAt: string;
  data: unknown;
}

export interface VersionedLocalStorageAdapter<T> {
  readonly storageKey: string;
  load: () => T | null;
  save: (data: T) => boolean;
  clear: () => boolean;
}

interface VersionedLocalStorageOptions<T> {
  key: string;
  version: number;
  deserialize: (value: unknown) => T | null;
  namespace?: string;
}

function isVersionedPayload(value: unknown): value is VersionedPayload {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const payload = value as Record<string, unknown>;

  return (
    typeof payload.version === "number" &&
    typeof payload.savedAt === "string" &&
    "data" in payload
  );
}

function getLocalStorage(): Storage | null {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

export function createVersionedLocalStorageAdapter<T>({
  key,
  version,
  deserialize,
  namespace = "edukids",
}: VersionedLocalStorageOptions<T>): VersionedLocalStorageAdapter<T> {
  const storageKey = `${namespace}:${key}:v${version}`;

  return {
    storageKey,

    load() {
      const storage = getLocalStorage();

      if (!storage) {
        return null;
      }

      try {
        const rawValue = storage.getItem(storageKey);

        if (!rawValue) {
          return null;
        }

        const payload: unknown = JSON.parse(rawValue);

        if (!isVersionedPayload(payload) || payload.version !== version) {
          return null;
        }

        return deserialize(payload.data);
      } catch {
        return null;
      }
    },

    save(data) {
      const storage = getLocalStorage();

      if (!storage) {
        return false;
      }

      const payload: VersionedPayload = {
        version,
        savedAt: new Date().toISOString(),
        data,
      };

      try {
        storage.setItem(storageKey, JSON.stringify(payload));
        return true;
      } catch {
        return false;
      }
    },

    clear() {
      const storage = getLocalStorage();

      if (!storage) {
        return false;
      }

      try {
        storage.removeItem(storageKey);
        return true;
      } catch {
        return false;
      }
    },
  };
}
