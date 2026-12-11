import { defineListener } from '@sidekick-coder/zenith-kit/client'

export default defineListener('menu:registered', ({ menu }) => {
    menu.add({
        label: $t('config'),
        icon: 'settings',
        group: $t('authorization'),
        layout: 'admin',
        to: '/authorization/config',
    })

    menu.add({
        label: $t('stats'),
        icon: 'ShieldCheck',
        group: $t('authorization'),
        layout: 'admin',
        to: '/authorization/stats',
    })

    menu.add({
        label: $t('permissions'),
        icon: 'ShieldCheck',
        group: $t('authorization'),
        layout: 'admin',
        to: '/authorization/permissions',
    })

    menu.add({
        label: $t('groups'),
        icon: 'Users',
        group: $t('authorization'),
        layout: 'admin',
        to: '/authorization/groups',
    })
})
