<script setup lang="ts">
import { defineAsyncComponent, onMounted, ref } from 'vue'
import { fetcher, useRoute, useRouteQuery } from '@sidekick-coder/zenith-kit/client'
import { PageSubtitle, PageTitle, Tabs, TabsContent, TabsList, TabsTrigger, ZIcon } from '@sidekick-coder/zenith-kit/components'
import type { GroupSchema } from '#shared/schemas/group.ts'
import GroupDetails from '#client/components/GroupDetails.vue'

const route = useRoute()
const group = ref<GroupSchema>()
const loading = ref(true)
const groupId = Number(route.params.id)
const activeTab = useRouteQuery('tab', 'identities')
const tabs = [
    {
        value: 'identities',
        label: $t('Identities'),
        component: defineAsyncComponent(() => import('#client/components/GroupIdentitiesTable.vue')),
    },
    {
        value: 'permissions',
        label: $t('Permissions'),
        component: defineAsyncComponent(() => import('#client/components/GroupPermissionsTable.vue')),
    },
]

async function load() {
    const [error, response] = await fetcher.try<GroupSchema>(`/api/authorization/groups/${groupId}`)

    if (!error) {
        group.value = response
    }

    loading.value = false
}

onMounted(load)
</script>

<template>
    <div class="mb-6">
        <PageTitle>{{ group?.name || $t('Group') }}</PageTitle>
        <PageSubtitle>{{ $t('Manage group details and identities') }}</PageSubtitle>
    </div>

    <div
        v-if="loading"
        class="flex items-center justify-center py-16 text-muted-foreground"
    >
        <ZIcon
            name="LoaderCircle"
            class="mr-2 animate-spin"
        />
        {{ $t('Loading group') }}
    </div>

    <div
        v-else-if="group"
        class="flex gap-x-4"
    >
        <GroupDetails
            v-model="group"
            class="flex-1 max-w-sm"
        />

        <Tabs
            v-model="activeTab"
            class="min-w-0 flex-1"
        >
            <TabsList>
                <TabsTrigger
                    v-for="tab in tabs"
                    :key="tab.value"
                    :value="tab.value"
                >
                    {{ tab.label }}
                </TabsTrigger>
            </TabsList>
            <TabsContent
                v-for="tab in tabs"
                :key="`${tab.value}-content`"
                :value="tab.value"
            >
                <component
                    :is="tab.component"
                    v-model="group"
                />
            </TabsContent>
        </Tabs>
    </div>
</template>
