<script>
export default {
  props: {
    placeholder: String
  },
  emits: ["submit"],
  data() {
    return {
      value: ""
    }
  }
}
</script>

<template>
  <div>
    <form class="p-2" action="" @submit.prevent="$emit('submit', value)">
      <input class="border-white border-3 border-solid rounded-lg  p-1 m-1" type="text" name="" id="" v-model="value"
        :placeholder="placeholder">
      <button class="border-green-600 border-3 border-solid rounded-lg p-1 m-1 bg-green-600"
        type="submit">Ajouter</button>
    </form>
  </div>
</template>