import { defineConfig } from 'orval';

export default defineConfig({
  api: {
    input: 'https://scheduling-events.onrender.com/docs-json',
    output: {
      target: './src/api/generated.ts',
      client: 'react-query',
      httpClient: 'axios',
      clean: true,
      override: {
        mutator: {
          path: './src/lib/api/axios.ts',
          name: 'api',               
        },
      },
    },
  },
});