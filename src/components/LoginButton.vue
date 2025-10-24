<script>
import { useAuthStore } from '@/stores/counter';
import { mapStores } from 'pinia';

export default {
  computed: {
    ...mapStores(useAuthStore)
  },
}
</script>

<template>
  <div v-if="authStore.currentUser === null">
    <button @click="authStore.login">Connexion avec Google</button>
  </div>
  <div v-else>
    <button @click="authStore.logout">Déconnexion</button>
  </div>
</template>
