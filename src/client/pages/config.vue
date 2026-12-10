<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { Card, CardContent, CardDescription, CardHeader, CardTitle, FormSwitch, PageSubtitle, PageTitle, ZBtn, ZIcon } from '@sidekick-coder/zenith-kit/components'
import { fetcher, toast, toastErrorBag, useForm } from '@sidekick-coder/zenith-kit/client'
import { configSchema } from '#shared/schemas/configSchema.ts'

const loading = ref(false)
const saving = ref(false)

const { handleSubmit, resetForm, values, errorBag } = useForm(configSchema())

async function load() {
    loading.value = true

    const [error, response] = await fetcher.try('/api/authorization/config')

    if (error) {
        loading.value = false
        return
    }

    resetForm({ values: response })
    loading.value = false
}

async function onSuccess() {
    saving.value = true

    const [error] = await fetcher.try('/api/authorization/config', {
        method: 'PUT',
        data: values,
    })

    if (error) {
        saving.value = false
        return
    }

    toast.success($t('Updated successfully'))
    saving.value = false
}

const onSubmit = handleSubmit(onSuccess, () => toastErrorBag(errorBag))

onMounted(load)
</script>

<template>
    <form @submit="onSubmit">
        <div class="mb-6 flex">
            <div class="flex-1">
                <PageTitle>{{ $t('Authorization config') }}</PageTitle>
                <PageSubtitle>{{ $t('Configure authorization plugin') }}</PageSubtitle>
            </div>
            <div class="flex justify-end gap-2">
                <ZBtn
                    variant="outline"
                    size="icon"
                    :disabled="loading"
                    @click="load"
                >
                    <ZIcon
                        name="RotateCcw"
                        :class="{ 'animate-spin': loading }"
                    />
                </ZBtn>
                <ZBtn
                    type="submit"
                    :loading="saving"
                    :disabled="loading"
                >
                    {{ $t('Save') }}
                </ZBtn>
            </div>
        </div>

        <Card>
            <CardHeader>
                <CardTitle>{{ $t('General') }}</CardTitle>
                <CardDescription>{{ $t('General authorization configurations') }}</CardDescription>
            </CardHeader>
            <CardContent class="space-y-4">
                <FormSwitch
                    name="enabled"
                    :label="$t('Enabled')"
                    :hint="$t('Enable authorization checks')"
                    :disabled="loading || saving"
                />
                <FormSwitch
                    name="debug"
                    :label="$t('Debug')"
                    :hint="$t('Enable debug logs')"
                    :disabled="loading || saving"
                />
            </CardContent>
        </Card>
    </form>
</template>
