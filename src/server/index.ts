import path from 'node:path'
import { definePlugin } from '@sidekick-coder/zenith-kit/shared'
import { emmitter } from '@sidekick-coder/zenith-kit/server'

export default definePlugin(async () => {
    await emmitter.addSource({
        id: 'authorization',
        directory: path.resolve(import.meta.dirname, 'events'),
    })
    // emmitter.on('router:registered', ({ router }) => router.addSource({
    //     id: 'my-plugin',
    //     prefix: '/api/myfrefix',
    //     directory: path.resolve(import.meta.dirname, 'api'),
    // }))

    // emmitter.on('cli:registered', ({ cli }) => cli.addSource({
    //     directory: path.resolve(import.meta.dirname, 'commands'),
    // }))
    //
    // emmitter.on('migrator:registered', ({ migrator }) => migrator.addSource({
    //     id: 'my-plugin',
    //     directory: path.resolve(import.meta.dirname, 'migrations'),
    // }))
    //
    // emmitter.on('seeder:registered', ({ seeder }) => seeder.addSource({
    //     id: 'my-plugin',
    //     directory: path.resolve(import.meta.dirname, 'seeders'),
    // }))
})

