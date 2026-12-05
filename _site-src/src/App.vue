<script setup lang="ts">
import { ref } from 'vue'
import { CathodeGrid, CathodeTerminal, type ColDef, type LogEntry } from '@hetalhouse/cathode'

const LIBS = [
  { name: 'cathode',       scope: '@hetalhouse', role: 'CRT-curved canvas datagrid · Vue 3 + three.js', url: 'https://www.npmjs.com/package/@hetalhouse/cathode' },
  { name: 'fiddle',        scope: '@hetalhouse', role: 'CLI behind the 540-fiddle gallery',               url: 'https://www.npmjs.com/package/@hetalhouse/fiddle' },
  { name: 'indicators',    scope: '@stratchai',  role: 'Technical indicators, TypeScript',                url: 'https://www.npmjs.com/package/@stratchai/indicators' },
  { name: 'strategy-spec', scope: '@stratchai',  role: 'Declarative strategy schema',                     url: 'https://www.npmjs.com/package/@stratchai/strategy-spec' },
  { name: 'backtest',      scope: '@stratchai',  role: 'Walk-forward backtest engine',                    url: 'https://www.npmjs.com/package/@stratchai/backtest' },
]
const cols: ColDef[] = [
  { field: 'name',  headerName: 'Package', width: 130, sortable: true },
  { field: 'scope', headerName: 'Scope',   width: 120, sortable: true, filter: true },
  { field: 'role',  headerName: 'What it is', sortable: true },
]

const entries = ref<LogEntry[]>([
  { text: 'brady@house:~ $ whoami' },
  { text: 'Brady House — UI / Front-End Engineer', level: 'success' },
  { text: 'type `help` for commands' },
])
function onSubmit(cmd: string) {
  entries.value.push({ text: `→ ${cmd}` })
  const c = cmd.trim()
  if (c === 'help') entries.value.push({ text: 'ls  ·  open <package>  ·  fiddles' })
  else if (c === 'ls') LIBS.forEach(l => entries.value.push({ text: `${l.scope}/${l.name}` }))
  else if (c === 'fiddles') location.href = '/fiddles/'
  else if (c.startsWith('open ')) {
    const l = LIBS.find(x => x.name === c.slice(5).trim())
    if (l) window.open(l.url, '_blank', 'noopener')
    else entries.value.push({ text: `no such package: ${c.slice(5)}`, level: 'error' })
  } else entries.value.push({ text: `command not found: ${c}`, level: 'error' })
}
function onRow(e: any) { window.open(e.data.url, '_blank', 'noopener') }
</script>

<template>
  <main class="page">
    <section class="term">
      <CathodeTerminal :entries="entries" theme="phosphor" :curvature="18" :show-timestamps="false" @submit="onSubmit" />
    </section>
    <section class="libs">
      <CathodeGrid :column-defs="cols" :row-data="LIBS" theme="phosphor" :curvature="12" @row-clicked="onRow" />
    </section>
  </main>
</template>

<style>
html, body { margin: 0; background: #060d06; }
.page { max-width: 1080px; margin: 0 auto; padding: 24px 20px; display: grid; gap: 20px; }
.term { height: 300px; }
.libs { height: 260px; }
@media (max-width: 700px) { .page { padding: 12px; } .term { height: 240px; } }
</style>
