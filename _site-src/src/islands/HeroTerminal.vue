<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { CathodeTerminal, type LogEntry } from '@hetalhouse/cathode'
import { LIBS } from '../content'

// cathode's terminal captures keys in a hidden <input> that ships unlabelled (axe: `label`).
// Name it here until that's fixed upstream.
onMounted(() => document.querySelector('#term input')?.setAttribute('aria-label', 'Terminal command'))

const entries = ref<LogEntry[]>([
  { text: 'cathode terminal — try `help`', level: 'success' },
])

const HELP = ['ls            list the libraries', 'open <name>   open one (cathode, fiddle, …)', `fiddles       the ${__STATS__.total}-fiddle gallery`, 'clear']

function submit(raw: string) {
  const cmd = raw.trim()
  entries.value.push({ text: `→ ${cmd}` })
  if (!cmd) return
  const [verb, arg] = cmd.split(/\s+/, 2)
  if (verb === 'help') HELP.forEach(t => entries.value.push({ text: t }))
  else if (verb === 'ls') LIBS.forEach(l => entries.value.push({ text: `${l.scope}/${l.name}` }))
  else if (verb === 'clear') entries.value = []
  else if (verb === 'fiddles') location.href = '/fiddles/'
  else if (verb === 'open') {
    const l = LIBS.find(x => x.name === arg)
    if (!l) entries.value.push({ text: `no such library: ${arg ?? ''}`, level: 'error' })
    else if (/^https?:/.test(l.url)) window.open(l.url, '_blank', 'noopener')
    else location.href = l.url
  } else entries.value.push({ text: `command not found: ${verb}`, level: 'error' })
}
</script>

<template>
  <CathodeTerminal :entries="entries" theme="phosphor" :curvature="14" :show-timestamps="false" @submit="submit" />
</template>
