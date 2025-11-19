<script setup lang="ts">
import { ref } from 'vue'
import axios from 'axios'

interface RequestResult {
  index: number
  time: number
  success: boolean
  error?: string
}

interface Stats {
  total: number
  successful: number
  failed: number
  avgTime: number
  minTime: number
  maxTime: number
  totalTime: number
}

const loading = ref(false)
const limit = ref(100)
const offset = ref(0)
const requestCount = ref(100)
const delay = ref(0)
const results = ref<RequestResult[]>([])
const stats = ref<Stats | null>(null)

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

const fetchItems = async () => {
  loading.value = true
  results.value = []
  stats.value = null

  let requestResults: RequestResult[] = []

  const makeRequest = async (index: number): Promise<RequestResult> => {
    const startMark = `request-start-${index}`
    const endMark = `request-end-${index}`
    const measureName = `request-duration-${index}`

    try {
      performance.mark(startMark)
      await axios.get('http://localhost:3000/items', {
        params: {
          limit: limit.value,
          offset: offset.value,
        },
      })
      performance.mark(endMark)
      performance.measure(measureName, startMark, endMark)

      const measure = performance.getEntriesByName(measureName)[0]!
      const time = measure.duration

      performance.clearMarks(startMark)
      performance.clearMarks(endMark)
      performance.clearMeasures(measureName)

      return { index, time, success: true }
    } catch {
      performance.mark(endMark)
      performance.measure(measureName, startMark, endMark)

      const measure = performance.getEntriesByName(measureName)[0]!
      const time = measure.duration

      performance.clearMarks(startMark)
      performance.clearMarks(endMark)
      performance.clearMeasures(measureName)

      return { index, time, success: false, error: 'Failed' }
    }
  }

  performance.mark('total-start')

  if (delay.value === 0) {
    const promises = Array.from({ length: requestCount.value }, (_, i) => makeRequest(i + 1))
    requestResults = await Promise.all(promises)
  } else {
    for (let i = 0; i < requestCount.value; i++) {
      const result = await makeRequest(i + 1)
      requestResults.push(result)

      if (i < requestCount.value - 1) {
        await sleep(delay.value)
      }
    }
  }

  performance.mark('total-end')
  performance.measure('total-duration', 'total-start', 'total-end')

  const totalMeasure = performance.getEntriesByName('total-duration')[0]!
  const totalTime = totalMeasure.duration

  performance.clearMarks('total-start')
  performance.clearMarks('total-end')
  performance.clearMeasures('total-duration')

  results.value = requestResults

  const successful = requestResults.filter((r) => r.success)
  const times = requestResults.map((r) => r.time)

  stats.value = {
    total: requestResults.length,
    successful: successful.length,
    failed: requestResults.length - successful.length,
    avgTime: times.reduce((a, b) => a + b, 0) / times.length,
    minTime: Math.min(...times),
    maxTime: Math.max(...times),
    totalTime,
  }

  loading.value = false
}
</script>

<template>
  <div>
    <h2>Items Request</h2>
    <form @submit.prevent="fetchItems">
      <div>
        <label for="limit">Limit:</label>
        <input id="limit" v-model.number="limit" type="number" />
        <label for="offset">Offset:</label>
        <input id="offset" v-model.number="offset" type="number" min="0" />
      </div>
      <div>
        <label for="requestCount">Request Count:</label>
        <input id="requestCount" v-model.number="requestCount" type="number" min="1" />
        <label for="delay">Delay (ms):</label>
        <input id="delay" v-model.number="delay" type="number" min="0" />
      </div>
      <button type="submit" :disabled="loading">
        {{ loading ? 'Loading...' : 'Fetch Items' }}
      </button>
    </form>

    <div v-if="stats">
      <h3>Results</h3>
      <table border="1">
        <tbody>
          <tr>
            <td>Total requests</td>
            <td>{{ stats.total }}</td>
          </tr>
          <tr>
            <td>Successful</td>
            <td>{{ stats.successful }}</td>
          </tr>
          <tr>
            <td>Avg time</td>
            <td>{{ stats.avgTime.toFixed(2) }} ms</td>
          </tr>
          <tr>
            <td>Min time</td>
            <td>{{ stats.minTime.toFixed(2) }} ms</td>
          </tr>
          <tr>
            <td>Max time</td>
            <td>{{ stats.maxTime.toFixed(2) }} ms</td>
          </tr>
          <tr>
            <td>Total time</td>
            <td>{{ stats.totalTime.toFixed(2) }} ms</td>
          </tr>
        </tbody>
      </table>

      <details>
        <summary>Requests ({{ results.length }})</summary>
        <table border="1">
          <thead>
            <tr>
              <th>#</th>
              <th>Time (ms)</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="result in results"
              :key="result.index"
              :style="{ color: result.success ? 'green' : 'red' }"
            >
              <td>{{ result.index }}</td>
              <td>{{ result.time.toFixed(2) }}</td>
              <td>{{ result.success ? 'OK' : 'FAIL' }}</td>
            </tr>
          </tbody>
        </table>
      </details>
    </div>
  </div>
</template>
