<script>
export default {
  props: {
    data: Array,
    fields: Array,
    columns_name: Array,
    route: '',
  },
  emits: ["rowClicked"],
  data() {
    return {
      path: this.$route.fullPath
    }
  }
}
</script>

<template>
  <div>
    <table class="border-white border-2 border-solid rounded-md  p-1 m-3">
      <tr>
        <th v-for="name in columns_name" class="p-1 text-left text-green-600 bg-gray-100">
          {{ name }}
        </th>
      </tr>
      <tr v-for="(cell, index) in data" @click="$emit('rowClicked', index)" class="border-solid border-1 border-gray-700 ">
        <td v-for="field in fields" class="pl-2 pr-2 text-left">
          <RouterLink :to="path + '/' + route + '/' + (cell.id || cell[fields[0]])"> {{ cell[field] }}</RouterLink>
        </td>
      </tr>
    </table>
  </div>
</template>

<style></style>
