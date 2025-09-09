<script setup lang="ts">

import { computed } from 'vue'
import { handleBackground } from '../layoutHelper'

const props = defineProps({
  image: {
    type: String,
  },
  url: {
    type: String,
    default: '',
  },
  name: {
    type: String,
    default: '',
  },
  class: {
    type: String,
  },
})

const style = computed(() => handleBackground(props.image));

const hasUrl = computed(() => props.url.length > 0 );
const hasName = computed(() => props.name.length > 0 );

</script>
<style>
.sub {
  color: #ccc;
  position: absolute;
  bottom: 1rem;
  right: 3.5rem;
}
</style>
<template>
  <div class="grid grid-cols-2 w-full h-full">
    <div class="slidev-layout default image-right" :class="props.class">
      <slot />
    </div>
    <div class="my-14 mr-14" :style="style">
      <div class="sub" v-if="hasUrl">
        <span v-if="hasName">{{ name }}, </span><a :href=url>{{ url }}</a>
      </div>
    </div>
  </div>
</template>
