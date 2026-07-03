class StorageService {
  get<T>(key: string): T | null {
    const value = localStorage.getItem(key);

    if (!value) return null;

    try {
      return JSON.parse(value) as T;
    } catch {
      return null;
    }
  }

  set<T>(key: string, value: T): void {
    localStorage.setItem(key, JSON.stringify(value));
  }

  update<T>(key: string, updater: (data: T) => T): void {
    const current = this.get<T>(key);

    if (!current) return;

    this.set(key, updater(current));
  }

  remove(key: string): void {
    localStorage.removeItem(key);
  }

  clear(): void {
    localStorage.clear();
  }
}

export default new StorageService();
