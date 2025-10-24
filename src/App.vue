<script>
import LoginButton from './components/LoginButton.vue';
import { useAuthStore } from './stores/counter';
import { mapStores } from 'pinia';
import { supabase } from './lib/supabaseClient';
import '@/assets/App.css'

export default {
  components: {
    LoginButton,
  },
  computed: { ...mapStores(useAuthStore) },
  async created() {
    await this.authStore.init()

    supabase.auth.onAuthStateChange((event, session) => {
      if (session?.user) {
        this.authStore.setUser(session.user)

        //Supabase a bien récupéré la session donc on peut nettoyer l’URL
        if (window.location.hash.includes('access_token')) {
          console.log("L'URL contient bien le token")
          window.history.replaceState({}, document.title, window.location.pathname)
        }
      } else {
        this.authStore.setUser(null)
      }
    })
  },
}
</script>
<template>
  <h1
    class="mb-4 text-4xl font-extrabold leading-none tracking-tight text-green-600 md:text-5xl lg:text-6xl text-center">
    Attendo
  </h1>
  <div class="items-stretch flex justify-between">
    <div>
      <button class="ml-2 mr-4 p-2 rounded-lg pt-1 pb-1 border-green-600 border-solid border-2">
        <RouterLink :to="{ name: 'home' }">Acceuil</RouterLink>
      </button>
      <button class="ml-5 mr-4 p-2 rounded-lg pt-1 pb-1 border-green-600 border-solid border-2">
        <RouterLink :to="{ name: 'sessions' }">Session</RouterLink>
      </button>
      <button class="ml-5 mr-4 p-2 rounded-lg pt-1 pb-1 border-green-600 border-solid border-2">
        <RouterLink :to="{ name: 'about' }">A propos</RouterLink>
      </button>
    </div>
    <div class="">
      <LoginButton class="ml-5 mr-4 p-2 rounded-lg pt-1 pb-1 border-green-600 border-solid border-2"/>
    </div>
  </div>
  <RouterView/>
</template>
