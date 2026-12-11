<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { defineColumns, defineFormFields, fetcher } from '@sidekick-coder/zenith-kit/client'
import { DataTable, DialogForm, Icon, PageSubtitle, PageTitle, ZAlertButton as AlertButton, ZButton as Button } from '@sidekick-coder/zenith-kit/components'
import type { PermissionSchema } from '#shared/schemas/permission.ts'

const items = ref<PermissionSchema[]>([])
const total = ref(0)
const loading = ref(false)
const deletingItems = ref<number[]>([])

const fields = defineFormFields({
    identity: {
        component: 'text-field',
        label: $t('Identity'),
        hint: $t('Use the format [type]:[id]'),
    },
    action: {
        component: 'text-field',
        label: $t('Action'),
    },
    subject: {
        component: 'text-field',
        label: $t('Subject'),
    },
    conditions: {
        component: 'json-input',
        label: $t('Conditions'),
        mode: 'object',
        rows: 6,
    },
    description: {
        component: 'textarea',
        label: $t('Description'),
    },
})

const columns = defineColumns<PermissionSchema>([
    {
        id: 'identity',
        label: $t('Identity'),
        field: 'identity',
    },
    {
        id: 'action',
        label: $t('Action'),
        field: 'action',
    },
    {
        id: 'subject',
        label: $t('Subject'),
        field: 'subject',
    },
    {
        id: 'conditions',
        label: $t('Conditions'),
        field: 'conditions',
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

    const [error, response] = await fetcher.try<{ items: PermissionSchema[], total: number }>(
        '/api/authorization/permissions',
        { query: { limit: 100 } }
    )

    if (!error) {
        items.value = response.items
        total.value = response.total
    }

    loading.value = false
}

async function create(data: Partial<PermissionSchema>) {
    const [error] = await fetcher.try('/api/authorization/permissions', {
        method: 'POST',
        data,
    })

    if (error) {
        throw error
    }

    await load()
}

async function update(id: number, data: Partial<PermissionSchema>) {
    const [error] = await fetcher.try(
        `/api/authorization/permissions/${id}`,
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

    const [error] = await fetcher.try(`/api/authorization/permissions/${id}`, { method: 'DELETE' })

    deletingItems.value = deletingItems.value.filter(item => item !== id)

    if (!error) {
        await load()
    }
}

function formatConditions(conditions?: Record<string, unknown>) {
    return conditions ? JSON.stringify(conditions) : '—'
}

onMounted(load)
</script>

<template>
    <div class="mb-6 flex">
        <div class="flex-1">
            <PageTitle>{{ $t('Permissions') }}</PageTitle>
            <PageSubtitle>{{ $t('Manage authorization permissions') }}</PageSubtitle>
        </div>
        <DialogForm
            :fields="fields"
            :title="$t('Add new permission')"
            :description="$t('Create a permission for an identity')"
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
        <template #row-conditions="{ row }">
            <span class="font-mono text-xs">
                {{ formatConditions(row.conditions) }}
            </span>
        </template>
        <template #row-actions="{ row }">
            <div class="flex items-center justify-end gap-2">
                <DialogForm
                    :fields="fields"
                    :title="$t('Edit permission')"
                    :description="$t('Update permission')"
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
