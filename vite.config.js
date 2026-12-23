import { defineConfig } from 'vite';
import { resolve } from 'node:path';
export default defineConfig({build:{rollupOptions:{input:{
        index: resolve(__dirname, 'index.html'),
        rattling: resolve(__dirname, 'rattling.html'),
        buzzing: resolve(__dirname, 'buzzing.html'),
        squealing: resolve(__dirname, 'squealing.html'),
        grinding: resolve(__dirname, 'grinding.html'),
        banging: resolve(__dirname, 'banging.html')
}}}});
