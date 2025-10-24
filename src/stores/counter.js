import { defineStore } from 'pinia'
import { supabase } from '@/lib/supabaseClient'

export const useAuthStore = defineStore('auth', {
  state() {
    return {
      currentUser: null,
      isLoading: true,
    }
  },
  actions: {
    async login() {
      this.isLoading = true;
      try {
        const { data, error } = await supabase.auth.signInWithOAuth({
          provider: 'google',
        });

        if (error) {
          console.error('Erreur lors de la connexion :', error.message);
        } else {
          // Si pas d'erreur, l'utilisateur a été authentifié
          this.currentUser = data?.user;
        }
      } catch (err) {
        console.error('Erreur lors de la connexion:', err);
      }
      this.isLoading = false;
    },

    // Déconnexion
    async logout() {
      this.isLoading = true;
      console.log("logging out");
      await supabase.auth.signOut();
      this.currentUser = null;
      this.isLoading = false;
    },

    // Initialisation de l'état, récupération de la session existante
    async init() {
      this.isLoading = true;
      try {
        const { data, error } = await supabase.auth.getSession();

        if (data?.session?.user) {
          this.currentUser = data.session.user;
          console.log('Utilisateur stocké dans Pinia :', this.currentUser);
        } else if (error) {
          console.error('Erreur lors de la récupération de la session :', error);
        }
      } catch (err) {
        console.error('Erreur lors de l\'initialisation de la session :', err);
      }
      this.isLoading = false;
    },

    // Méthode pour mettre à jour l'utilisateur directement
    setUser(user) {
      this.currentUser = user;
    }
  },
});
