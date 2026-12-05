<script setup lang="ts">
import { CathodeGrid, type ColDef } from '@hetalhouse/cathode'
import { LIBS } from '../content'

const cols: ColDef[] = [
  { field: 'name',  headerName: 'Package',    width: 140, sortable: true },
  { field: 'scope', headerName: 'Scope',      width: 130, sortable: true, filter: true },
  { field: 'tech',  headerName: 'Stack',      width: 190, sortable: true, filter: true },
  { field: 'blurb', headerName: 'What it is', width: 520, sortable: false, wrap: true },
]
const rows = LIBS.map(l => ({ ...l, blurb: l.blurb.replace(/<[^>]+>/g, '') }))

function open(e: { data: { url: string } }) {
  if (/^https?:/.test(e.data.url)) window.open(e.data.url, '_blank', 'noopener')
  else location.href = e.data.url
}
</script>

<template>
  <div class="island-grid">
    <CathodeGrid :column-defs="cols" :row-data="rows" theme="phosphor" :curvature="10" :pagination="false" @row-clicked="open" />
  </div>
  <!-- the grid is canvas: keep real links reachable by keyboard / screen reader -->
  <ul class="sr-only">
    <li v-for="l in LIBS" :key="l.name"><a :href="l.url">{{ l.scope }}/{{ l.name }} — {{ l.blurb.replace(/<[^>]+>/g, '') }}</a></li>
  </ul>
</template>
