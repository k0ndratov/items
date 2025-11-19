<script setup lang="ts">
import HealthCheck from './components/HealthCheck.vue'
import ItemsRequest from './components/ItemsRequest.vue'
</script>

<template>
  <h1>NestJS + Vue</h1>
  <details>
    <summary>Health Check</summary>
    <HealthCheck />
  </details>
  <ItemsRequest />
</template>
