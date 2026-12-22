<script setup lang="ts">
defineProps<{
  src?: string
  alt?: string
  /** pad：iPad 竖屏；wide：iPad 横屏铺满 */
  layout?: 'pad' | 'wide'
}>()
</script>

<template>
  <div
    class="doc-img-text"
    :class="{
      'doc-img-text--pad': layout === 'pad',
      'doc-img-text--wide': layout === 'wide'
    }"
  >
    <div class="doc-img-text__media">
      <slot name="media">
        <img v-if="src" :src="src" :alt="alt ?? ''" :width="layout === 'wide' ? 720 : layout === 'pad' ? 380 : 300" />
      </slot>
    </div>
    <div v-if="$slots.default" class="doc-img-text__body">
      <slot />
    </div>
  </div>
</template>
