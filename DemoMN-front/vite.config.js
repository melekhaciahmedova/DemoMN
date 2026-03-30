//  antd kimi kitabxanaları modul səviyyəsində import etmək
import { visualizer } from 'rollup-plugin-visualizer';

import path from 'path';
import { defineConfig } from 'vite';
//  Bundle ölçülərini analiz üçün treemap
import viteCompression from 'vite-plugin-compression';
import vitePluginImp from 'vite-plugin-imp';
import svgr from 'vite-plugin-svgr';

//  Fayl yollarını idarə etmək üçün
import react from '@vitejs/plugin-react';

export default defineConfig({    base: "/service-test/demomn/frontend/",

    plugins: [
        react(), //  React plugin (Fast Refresh + JSX transform)
        svgr({ include: '**/*.svg?react' }), //  SVG-ləri React komponent kimi oxumaq

        //  Ant Design üçün modular import
        vitePluginImp({
            libList: [
                {
                    libName: 'antd', // yalnız istifadə olunan komponentləri daxil et
                    style: (name) => `antd/es/${name}/style/index.js`, // CSS fayllarını da avtomatik əlavə et
                },
            ],
        }),

        //  Vizual analiz (bundle-report.html yaradacaq)
        visualizer({
            open: false, // build bitəndə avtomatik browserda rollup table açır
            filename: 'bundle-report.html', // nəticəni dist/ içində saxlayır
            gzipSize: true, // gzip ölçülərini göstər
            brotliSize: true, // brotli ölçülərini göstər
            template: 'treemap', // görünüş: treemap (alternativ: 'sunburst')
        }),

        //  Brotli/Gzip sıxılma (real yükləmə ölçüsünü 70–80% azaldır)
        viteCompression({
            algorithm: 'brotliCompress', // kompressiya alqoritmi
            threshold: 10240, // yalnız 10 KB-dan böyük faylları sıx
        }),
    ],

    css: {
        transformer: 'postcss', // ← BUNUN SAYƏSİNDƏ lightningcss disabled olur
    },

    server: {
        open: '/', // `npm run dev` işləyəndə browser avtomatik açılır
    },

    //  Build konfiqurasiyası
    build: {
        target: 'esnext', // müasir brauzerlər üçün optimallaşdırılmış JS
        cssCodeSplit: true, // hər səhifə üçün ayrıca CSS faylı yaradır
        sourcemap: false, // source map əlavə etmir (build daha yüngül olur)
        minify: 'esbuild', // esbuild ilə sürətli minifikasiya

        rollupOptions: {
            output: {
                manualChunks(id) {
                    if (id.includes('node_modules')) {
                        if (id.includes('antd')) return 'antd';
                        if (id.includes('lodash')) return 'lodash';
                        return 'vendor'; // qalan hər şey vendor bundle-a düşür
                    }
                },
            },
        },
    },

    //  Aliases (məsələn: "@/components/Button" → "src/components/Button")
    resolve: {
        alias: {
            '@': path.resolve(__dirname, 'src'),
        },
    },
});
