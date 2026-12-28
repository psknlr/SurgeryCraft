/** A bundler turns a stylesheet import into a side effect; TypeScript only needs to know the shape. */
declare module "*.css";

/** `import.meta.glob` is the host bundler's (Vite): one loader per case file, so a case is fetched when it is opened. */
interface ImportMeta {
  glob: (pattern: string) => Record<string, () => Promise<unknown>>;
}
