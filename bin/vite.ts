import path from 'node:path'
import { generateIndexFile } from '@sidekick-coder/zenith-kit/server'
import { build, createLogger } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import dts from 'vite-plugin-dts'


interface Config {
    index: string
    name: string
    folders: string[]
    outDir: string
    externals?: string[]
    aliases?: Record<string, string>
}

const logger = createLogger()

export async function vite(config: Config) {
    generateIndexFile({
        folders: config.folders,
        filename: config.index
    })

    logger.info(`generated ${config.index} for expose`)

    return build({
        root: path.resolve(import.meta.dirname, '../'),
        customLogger: logger,
        define: { 'process.env': { NODE_ENV: 'production', } },
        plugins: [
            vue(),
            tailwindcss(),
            dts({
                tsconfigPath: path.resolve(import.meta.dirname, '../tsconfig.client.json'),
                // staticImport: true 
            })
        ],
        build: {
            outDir: config.outDir,
            minify: true,
            lib: {
                name: config.name,
                entry: config.index,
                formats: ['es'],
                fileName: () => `${config.name}.mjs`,
            },
            rolldownOptions: {
                external: [
                    /^vue\//,
                    /^vue-router\//,
                    /^vee-validate\//,
                    /^@sidekick-coder\/zenith-kit(?:\/|$)/,
                ],
            },
        },
    })
}

