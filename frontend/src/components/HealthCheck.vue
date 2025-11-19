<script setup lang="ts">
import { ref, onMounted } from 'vue'
import axios from 'axios'

const health = ref<Record<string, unknown> | null>(null)
const loading = ref(true)

const fetchHealth = async () => {
  loading.value = true
  try {
    const response = await axios.get('http://localhost:3000/health')
    health.value = response.data
  } catch {
    health.value = { error: 'Failed to connect' }
  } finally {
    loading.value = false
  }
}

onMounted(() => fetchHealth())
</script>

<template>
  <div>
    <h2>Health Check</h2>
    <button @click="fetchHealth">Refresh</button>
    <div v-if="loading">Loading...</div>
    <pre v-else>{{ health }}</pre>
  </div>
</template>
