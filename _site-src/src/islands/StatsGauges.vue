<script setup lang="ts">
import { CathodeGauge } from '@hetalhouse/cathode'
import { LIBS } from '../content'

const st = __STATS__
const animate = !matchMedia('(prefers-reduced-motion: reduce)').matches
const scopes = [...new Set(LIBS.map(l => l.scope))].join(' · ')
</script>

<template>
  <div class="gauge-row">
    <div class="gauge">
      <CathodeGauge theme="phosphor" :curvature="8" :animate="animate" :value="st.live" :min="0" :max="st.total"
        :readout="String(st.live)" stance="run live in the browser"
        :sub="`of ${st.total} fiddles · ${st.frameworks} frameworks`"
        left-label="0" :right-label="String(st.total)" />
    </div>
    <div class="gauge">
      <CathodeGauge theme="phosphor" :curvature="8" :animate="animate" :value="st.libs" :min="0" :max="st.libs"
        :readout="String(st.libs)" stance="libraries on npm"
        :sub="scopes" left-label="0" :right-label="String(st.libs)" />
    </div>
  </div>
  <!-- canvas gauges: keep the figures readable to assistive tech -->
  <p class="sr-only">{{ st.live }} of {{ st.total }} fiddles run live across {{ st.frameworks }} frameworks and languages; {{ st.libs }} libraries published on npm.</p>
</template>
