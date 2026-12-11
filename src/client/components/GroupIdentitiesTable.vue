<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { defineColumns, defineFormFields, fetcher } from '@sidekick-coder/zenith-kit/client'
import { Card, CardContent, CardDescription, CardHeader, CardTitle, DataTable, DialogForm, ZIcon as Icon, ZAlertButton as AlertButton, ZBtn as Button } from '@sidekick-coder/zenith-kit/components'
import type { GroupSchema } from '#shared/schemas/group.ts'
import type { GroupIdentitySchema } from '#shared/schemas/groupIdentity.ts'

const group = defineModel<GroupSchema>({ required: true })
const identities = ref<GroupIdentitySchema[]>([])
const total = ref(0)
const loading = ref(false)
const deletingItems = ref<number[]>([])

const fields = defineFormFields({
    group_id: { component: 'hidden', },
    identity: {
        component: 'text-field',
        label: $t('Identity'),
        hint: $t('Use the format [type]:[id]'),
    },
})

const columns = defineColumns<GroupIdentitySchema>([
    {
        id: 'identity',
        label: $t('Identity'),
        field: 'identity',
    },
    { id: 'actions' },
])

async function load() {
    loading.value = true

    const [error, response] = await fetcher.try<{ items: GroupIdentitySchema[], total: number }>(
        '/api/authorization/group-identities',
        {
            query: {
                group_id: group.value.id,
                limit: 100
            }
        }
    )

    if (!error) {
        identities.value = response.items
        total.value = response.total
    }

    loading.value = false
}

async function create(data: Partial<GroupIdentitySchema>) {
    const [error] = await fetcher.try('/api/authorization/group-identities', {
        method: 'POST',
        data,
    })

    if (error) {
        throw error
    }

    await load()
}

async function update(id: number, data: Partial<GroupIdentitySchema>) {
    const [error] = await fetcher.try(`/api/authorization/group-identities/${id}`, {
        method: 'PUT',
        data,
    })

    if (error) {
        throw error
    }

    await load()
}

async function destroy(id: number) {
    deletingItems.value.push(id)

    const [error] = await fetcher.try(`/api/authorization/group-identities/${id}`, { method: 'DELETE' })

    deletingItems.value = deletingItems.value.filter(item => item !== id)

    if (!error) {
        await load()
    }
}

onMounted(load)
</script>

<template>
    <Card>
        <CardHeader>
            <div class="flex items-start gap-3">
                <div class="flex-1">
                    <CardTitle>{{ $t('Identities') }}</CardTitle>
                    <CardDescription>{{ $t('Identities assigned to this group') }}</CardDescription>
                </div>

                <Button
                    variant="outline"
                    size="icon"
                    @click="load"
                >
                    <Icon name="RefreshCw" />
                </Button>
                <DialogForm
                    :fields="fields"
                    :title="$t('Add identity')"
                    :description="$t('Assign an identity to this group')"
                    :values="{ group_id: group.id }"
                    :handle="create"
                >
                    <Button>
                        {{ $t('Add identity') }}
                    </Button>
                </DialogForm>
            </div>
        </CardHeader>
        <CardContent>
            <DataTable
                v-model:rows="identities"
                v-model:total="total"
                v-model:loading="loading"
                :columns="columns"
                hide-pagination
            >
                <template #row-actions="{ row }">
                    <div class="flex items-center justify-end gap-2">
                        <DialogForm
                            :fields="fields"
                            :title="$t('Edit identity')"
                            :description="$t('Update group identity')"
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
        </CardContent>
    </Card>
</template>
