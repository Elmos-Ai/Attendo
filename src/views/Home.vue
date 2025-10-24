<script>
import { useAuthStore } from '@/stores/counter';
import { mapStores } from 'pinia';
import { supabase } from '@/lib/supabaseClient';
import TextInput from '@/components/TextInput.vue';

export default {
  computed: { ...mapStores(useAuthStore) },
  components: {
    TextInput,
  },
  data(){
    return {

    }
  }
}
</script>
<template>
  <div v-if="authStore.currentUser != null">
    <p class="text-3xl m-2 text-center">Bonjour, {{ authStore.currentUser.user_metadata.full_name }}</p>
  </div>
  <div v-else>
    <p class="text-3xl m-2 text-center">Veuillez vous connecter pour accéder au contenu du site</p>
  </div>
</template>
