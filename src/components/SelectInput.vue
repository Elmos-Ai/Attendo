<script>
export default {
  props: {
    placeholder: String,
    data: Array,
    value: String,
    display: String,
    placeholder: String
  },
  emits: ["submit"],
  data() {
    return {
      selected: ""
    }
  }
}
</script>

<template>
  <div>
    <p class="text-gray-100 ml-3 font-bold"> {{ placeholder }}</p>
    <form class="p-2" action="" @submit.prevent="$emit('submit', selected)">
      <select v-model="selected" class="border-white border-3 border-solid rounded-lg bg-black p-1 m-1">
        <option v-for="field in data" :value="field[value]"
        class="p-1 text-left text-green-600">
          {{ field[display] }}
        </option>
      </select>
      <button type="submit" @keyup.enter="add"
        class="border-green-600 border-3 border-solid rounded-lg p-1 m-1 bg-green-600">Ajouter</button>
    </form>
  </div>
</template>