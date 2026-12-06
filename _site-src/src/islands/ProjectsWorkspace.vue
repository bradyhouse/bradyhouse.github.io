<script setup lang="ts">
import { onBeforeMount, ref } from 'vue'
import { CathodeWorkspace, CathodeContainer, type ContainerState } from '@hetalhouse/cathode'
import { PROJECT } from '../content'

const host = ref<HTMLElement | null>(null)
const layout = ref<Record<string, ContainerState> | null>(null)

// Floating windows over a fixed-height stage; positions follow the stage width.
const H = 560
onBeforeMount(() => {
  const W = (document.getElementById('projects')?.clientWidth || 1000)
  const rw = Math.min(520, Math.round(W * 0.50))
  const cw = Math.min(480, Math.round(W * 0.46))
  const base = { visible: true, minimized: false, maximized: false }
  layout.value = {
    referee: { ...base, x: 12,          y: 12, w: rw, h: H - 96, zIndex: 1 },
    cathode: { ...base, x: W - cw - 12, y: 34, w: cw, h: H - 96, zIndex: 2 },
  }
})
const titles = { referee: 'strategy-referee', cathode: 'cathode — live demo' }
</script>

<template>
  <div ref="host" class="island-ws">
    <CathodeWorkspace v-if="layout" storage-key="bradyhouse.site.layout.v1" :initial-layout="layout" :container-titles="titles">
      <CathodeContainer id="referee" title="strategy-referee">
        <div class="win-body">
          <a :href="PROJECT.live" target="_blank" rel="noopener" class="win-shot"
             :style="{ backgroundImage: `url(${PROJECT.shot})` }" aria-label="strategy-referee screenshot" />
          <span class="tech">{{ PROJECT.tech }}</span>
          <p v-html="PROJECT.blurb" />
          <div class="go"><a :href="PROJECT.live" target="_blank" rel="noopener">live →</a><a class="src" :href="PROJECT.source" target="_blank" rel="noopener">source</a></div>
        </div>
      </CathodeContainer>
      <CathodeContainer id="cathode" title="cathode — live demo">
        <iframe class="win-frame" src="/cathode/" title="cathode live demo" loading="lazy" />
      </CathodeContainer>
    </CathodeWorkspace>
  </div>
</template>
