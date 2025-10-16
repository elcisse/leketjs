declare global {
  interface Window {
    api: {
      items: {
        list: () => Promise<{ id: number; name: string; createdAt: string }[]>;
        add: (name: string) => Promise<{ id: number; name: string; createdAt: string }>;
      };
    };
  }
}
export {};