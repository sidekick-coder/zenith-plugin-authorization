<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { fetcher, useRoute } from '@sidekick-coder/zenith-kit/client'
import { PageSubtitle, PageTitle, ZIcon } from '@sidekick-coder/zenith-kit/components'
import type { GroupSchema } from '#shared/schemas/group.ts'
import type { GroupIdentitySchema } from '#shared/schemas/groupIdentity.ts'
import GroupDetails from '#client/components/GroupDetails.vue'
import GroupIdentitiesTable from '#client/components/GroupIdentitiesTable.vue'

const route = useRoute()
const group = ref<GroupSchema>()
const identities = ref<GroupIdentitySchema[]>([])
const loading = ref(true)
const groupId = Number(route.params.id)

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

        <GroupIdentitiesTable
            v-model:identities="identities"
            :group-id="group.id"
            class="flex-1"
        />
    </div>
</template>
