export const Environment = {
  API_BASE_URL: import.meta.env.VITE_API_BASE_URL,
  MAP_BOX_TOKEN: import.meta.env.VITE_MAPBOX_TOKEN!,
  GOOGLE_CLIENT_ID: import.meta.env.VITE_GOOGLE_CLIENT_ID!
};

// Temporary debug
console.log('All env vars:', import.meta.env);
console.log('VITE_API_BASE_URL exists:', !!import.meta.env.VITE_API_BASE_URL);
console.log('All VITE_ vars:', Object.keys(import.meta.env).filter(key => key.startsWith('VITE_')));