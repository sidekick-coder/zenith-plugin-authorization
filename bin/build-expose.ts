import { tsdown } from '@sidekick-coder/zenith-kit/server'
import { vite } from './vite.ts'


async function main(){
    await tsdown({
        index: 'src/shared/expose.ts',
        folders: ['src/shared/schemas'],
        outDir: 'dist/expose-shared',
        tsconfig: 'tsconfig.shared.json',
        externals: [
            '@sidekick-coder/zenith-kit'
        ]
    })

    await tsdown({
        index: 'src/server/expose.ts',
        folders: [
            'src/server/facades',
            'src/server/contracts',
        ],
        outDir: 'dist/expose-server',
        tsconfig: 'tsconfig.server.json',
        externals: [
            '@sidekick-coder/zenith-kit',
            '@sidekick-coder/zenith-plugin-authorization/shared'
        ]
    })

    await vite({
        name: 'expose',
        index: 'src/client/expose.ts',
        folders: ['src/client/utils'],
        outDir: 'dist/expose-client',
        externals: [
            '@sidekick-coder/zenith-kit',
            '@sidekick-coder/zenith-plugin-authorization/shared'
        ],
    })
}

main().catch((err) => {
    console.error(err)
    process.exit(1)
})



