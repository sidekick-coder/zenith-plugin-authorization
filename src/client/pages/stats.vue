<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { fetcher } from '@sidekick-coder/zenith-kit/client'
import { flatten } from '@sidekick-coder/zenith-kit/shared'
import { Alert, AlertDescription, AlertTitle, Card, CardContent, CardDescription, CardHeader, CardTitle, PageSubtitle, PageTitle, ZIcon } from '@sidekick-coder/zenith-kit/components'

interface Rule {
    action: string
    subject: string
    inverted?: boolean
    conditions?: Record<string, unknown>
    source: string
}

interface StatsResponse {
    identity: {
        id: string
        type: string
        resolver: string
        attributes?: Record<string, unknown>
    }
    rules: Rule[]
}

const loading = ref(true)
const response = ref<StatsResponse>()
const attributes = computed(() => Object.entries(flatten(response.value?.identity.attributes || {})))
const identityValues = computed<[string, unknown][]>(() => [
    ['id', response.value?.identity.id],
    ['type', response.value?.identity.type],
    ['resolver', response.value?.identity.resolver],
    ...attributes.value.map(([key, value]) => [`attributes.${key}`, value]),
])
const hasManageAllRule = computed(() => response.value?.rules.some(rule => (
    rule.action === 'manage' && rule.subject === 'all' && !rule.inverted
)) ?? false)

async function load() {
    loading.value = true

    const [error, data] = await fetcher.try<StatsResponse>('/api/authorization/stats')

    if (!error) {
        response.value = data
    }

    loading.value = false
}

function formatConditions(conditions?: Record<string, unknown>) {
    return conditions ? JSON.stringify(conditions) : '—'
}

function formatValue(value: unknown) {
    return typeof value === 'string' ? value : JSON.stringify(value)
}

onMounted(load)
</script>

<template>
    <div>
        <div class="mb-6">
            <PageTitle>{{ $t('Authorization stats') }}</PageTitle>
            <PageSubtitle>{{ $t('Current context rules loaded for your identity') }}</PageSubtitle>
        </div>

        <div
            v-if="loading"
            class="flex items-center justify-center py-16 text-muted-foreground"
        >
            <ZIcon
                name="LoaderCircle"
                class="mr-2 animate-spin"
            />
            {{ $t('Loading rules') }}
        </div>

        <template v-else-if="response">
            <Alert
                v-if="!hasManageAllRule"
                class="mb-6"
                variant="warning"
            >
                <ZIcon name="TriangleAlert" />
                <AlertTitle>{{ $t('Authorization warning') }}</AlertTitle>
                <AlertDescription>
                    {{ $t('If authorization is enabled, this user would lose access because the current rules do not include manage all.') }}
                </AlertDescription>
            </Alert>
            <Alert
                v-else
                class="mb-6 border-green-200 bg-green-50 text-green-800 [&>svg]:text-green-600"
            >
                <ZIcon name="CircleCheck" />
                <AlertTitle>{{ $t('Authorization check passed') }}</AlertTitle>
                <AlertDescription class="text-green-700">
                    {{ $t('This context includes manage all and will retain access when authorization is enabled.') }}
                </AlertDescription>
            </Alert>

            <Card class="mb-6">
                <CardHeader>
                    <CardTitle>{{ $t('Identity') }}</CardTitle>
                    <CardDescription>{{ $t('The identity and attributes resolved from this request') }}</CardDescription>
                </CardHeader>
                <CardContent>
                    <div class="overflow-x-auto rounded-md border">
                        <table class="w-full text-left text-sm">
                            <tbody class="divide-y">
                                <tr
                                    v-for="[key, value] in identityValues"
                                    :key="key"
                                >
                                    <th class="w-1/3 px-4 py-3 font-medium text-muted-foreground">
                                        {{ key }}
                                    </th>
                                    <td class="break-words px-4 py-3 font-mono">
                                        {{ formatValue(value) }}
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>{{ $t('Rules') }} ({{ response.rules.length }})</CardTitle>
                    <CardDescription>{{ $t('Allow and deny rules active in the current context') }}</CardDescription>
                </CardHeader>
                <CardContent>
                    <div
                        v-if="response.rules.length"
                        class="overflow-x-auto"
                    >
                        <table class="w-full text-left text-sm">
                            <thead class="border-b text-muted-foreground">
                                <tr>
                                    <th class="px-3 py-2 font-medium">
                                        {{ $t('Effect') }}
                                    </th>
                                    <th class="px-3 py-2 font-medium">
                                        {{ $t('Action') }}
                                    </th>
                                    <th class="px-3 py-2 font-medium">
                                        {{ $t('Subject') }}
                                    </th>
                                    <th class="px-3 py-2 font-medium">
                                        {{ $t('Conditions') }}
                                    </th>
                                    <th class="px-3 py-2 font-medium">
                                        {{ $t('Source') }}
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr
                                    v-for="(rule, index) in response.rules"
                                    :key="`${rule.source}-${index}`"
                                    class="border-b last:border-0"
                                >
                                    <td class="px-3 py-3">
                                        <span
                                            class="inline-flex rounded-full px-2 py-0.5 text-xs font-medium"
                                            :class="rule.inverted ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'"
                                        >
                                            {{ rule.inverted ? $t('Deny') : $t('Allow') }}
                                        </span>
                                    </td>
                                    <td class="px-3 py-3 font-medium">
                                        {{ rule.action }}
                                    </td>
                                    <td class="px-3 py-3">
                                        {{ rule.subject }}
                                    </td>
                                    <td class="max-w-sm px-3 py-3 font-mono text-xs">
                                        {{ formatConditions(rule.conditions) }}
                                    </td>
                                    <td class="px-3 py-3">
                                        {{ rule.source }}
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <div
                        v-else
                        class="py-8 text-center text-muted-foreground"
                    >
                        {{ $t('No rules are active for this context.') }}
                    </div>
                </CardContent>
            </Card>
        </template>
    </div>
</template>
