<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { defineColumns, defineFormFields, fetcher } from '@sidekick-coder/zenith-kit/client'
import { DataTable, DialogForm, Icon, PageSubtitle, PageTitle, ZAlertButton as AlertButton, ZButton as Button } from '@sidekick-coder/zenith-kit/components'
import type { GroupSchema } from '#shared/schemas/group.ts'

const items = ref<GroupSchema[]>([])
const total = ref(0)
const loading = ref(false)
const deletingItems = ref<number[]>([])

const fields = defineFormFields({
    name: {
        component: 'text-field',
        label: $t('Name'),
    },
    description: {
        component: 'textarea',
        label: $t('Description'),
    },
})

const columns = defineColumns<GroupSchema>([
    {
        id: 'id',
        label: $t('ID'),
        field: 'id',
    },
    {
        id: 'name',
        label: $t('Name'),
        field: 'name',
    },
    {
        id: 'description',
        label: $t('Description'),
        field: 'description',
    },
    { id: 'actions' },
])

async function load() {
    loading.value = true

    const [error, response] = await fetcher.try<{ items: GroupSchema[], total: number }>(
        '/api/authorization/groups',
        { query: { limit: 100 } }
    )

    if (!error) {
        items.value = response.items
        total.value = response.total
    }

    loading.value = false
}

async function create(data: Partial<GroupSchema>) {
    const [error] = await fetcher.try('/api/authorization/groups', {
        method: 'POST',
        data,
    })

    if (error) {
        throw error
    }

    await load()
}

async function update(id: number, data: Partial<GroupSchema>) {
    const [error] = await fetcher.try(
        `/api/authorization/groups/${id}`,
        {
            method: 'PUT',
            data,
        }
    )

    if (error) {
        throw error
    }

    await load()
}

async function destroy(id: number) {
    deletingItems.value.push(id)

    const [error] = await fetcher.try(`/api/authorization/groups/${id}`, { method: 'DELETE' })

    deletingItems.value = deletingItems.value.filter(item => item !== id)

    if (!error) {
        await load()
    }
}

onMounted(load)
</script>

<template>
    <div class="mb-6 flex">
        <div class="flex-1">
            <PageTitle>{{ $t('Groups') }}</PageTitle>
            <PageSubtitle>{{ $t('Manage authorization groups') }}</PageSubtitle>
        </div>
        <DialogForm
            :fields="fields"
            :title="$t('Add new group')"
            :description="$t('Create an authorization group')"
            :handle="create"
        >
            <Button>
                {{ $t('Add new') }}
            </Button>
        </DialogForm>
    </div>

    <DataTable
        v-model:rows="items"
        v-model:total="total"
        v-model:loading="loading"
        :columns="columns"
        hide-pagination
    >
        <template #row-name="{ row }">
            <a
                class="font-medium text-primary hover:underline"
                :href="`/authorization/groups/${row.id}`"
            >
                {{ row.name }}
            </a>
        </template>
        <template #row-actions="{ row }">
            <div class="flex items-center justify-end gap-2">
                <DialogForm
                    :fields="fields"
                    :title="$t('Edit group')"
                    :description="$t('Update group')"
                    :values="row"
                    :handle="(data) => update(row.id, data)"
                >
                    <Button
                        variant="ghost"
                        size="icon"
                    >
                        <Icon name="Edit" />
                    </Button>
                </DialogForm>
                <AlertButton
                    variant="ghost"
                    size="icon"
                    :loading="deletingItems.includes(row.id)"
                    @confirm="destroy(row.id)"
                >
                    <Icon name="Trash2" />
                </AlertButton>
            </div>
        </template>
    </DataTable>
</template>
