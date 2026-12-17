// All site images live in src/assets/images as .webp files.
// Vite bundles them with hashed file names for caching.
const files = import.meta.glob('../assets/images/*.webp', { eager: true, import: 'default' });

/** Returns the bundled URL for an image name, e.g. img('hero'). */
export const img = (name) => files[`../assets/images/${name}.webp`];
