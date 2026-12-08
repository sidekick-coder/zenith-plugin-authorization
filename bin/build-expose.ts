import { tsdown } from './tsdown.ts'
import { vite } from './vite.ts'


async function main(){
    await tsdown({
        index: 'src/server/expose.ts',
        folders: ['src/server/facades'],
        outDir: 'dist/expose-server',
        tsconfig: 'tsconfig.server.json',
        externals: ['@sidekick-coder/zenith-kit']
    })

    await tsdown({
        index: 'src/shared/expose.ts',
        folders: ['src/shared/schemas'],
        outDir: 'dist/expose-shared',
        tsconfig: 'tsconfig.shared.json',
        externals: ['@sidekick-coder/zenith-kit']
    })

    await vite({
        name: 'expose',
        index: 'src/client/expose.ts',
        folders: ['src/client/utils'],
        outDir: 'dist/expose-client',
        externals: ['@sidekick-coder/zenith-kit'],
    })
}

main().catch((err) => {
    console.error(err)
    process.exit(1)
})



