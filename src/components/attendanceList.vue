<script>
export default {
  props: {
    data: Array,
    fields: Array,
    columns_name: Array,
  },
  emits: ["rowClicked"],
  data() {
    return {
      route: this.$route
    }
  }
}
</script>

<template>
  <table class="border-solid border-4 border-green-600 rounded-lg">
    <thead>
      <tr>
        <th v-for="name in columns_name" :key="name" class="bg-green-600 text-left">
          {{ name }}
        </th>
      </tr>
    </thead>
    <tbody>
      <tr
        v-for="(cell, index) in data"
        :key="index"
        @click="$emit('rowClicked', cell[fields[0]], index)"
        :class="{ 'highlight-row': cell.isPresent }"
        class="border-solid border-1 border-gray-700 "
      >
        <td v-for="field in fields" :key="field" class="pl-1 w-50">
          {{ cell[field] }}
        </td>
      </tr>
    </tbody>
  </table>
</template>

<style scoped>
.highlight-row {
  background-color: white;
  color: black;
}
</style>
