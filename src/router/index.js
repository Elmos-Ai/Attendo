import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/views/Home.vue';
import About from '@/views/About.vue';
import Sessions from '@/views/Sessions.vue';
import Session from '@/views/Session.vue';
import Ue from '@/views/Ue.vue';
import Event from '@/views/Event.vue';
import { supabase } from '@/lib/supabaseClient';
import Room from '@/views/Room.vue';


const routes = [
  {
    path: '/home',
    name: 'home',
    component: Home,
    meta: {
      requiresAuth: false
    },

  },
  {
    path: '/',
    name: 'home',
    component: Home,
    meta: {
      requiresAuth: false
    }
  },
  {
    path: '/about',
    name: 'about',
    component: About,
    meta: {
      requiresAuth: false
    }
  },
  {
    path: '/sessions',
    name: 'sessions',
    component: Sessions,
    meta: {
      requiresAuth: true,
    }
  },
  {
    path: '/sessions/session/:sessionId',
    name: 'session',
    component: Session,
    meta: {
      requiresAuth: true,
      breadcrumb: "session"
    }
  },
  {
    path: '/sessions/session/:sessionId/ue/:ueId',
    name: 'ue',
    component: Ue,
    meta: {
      requiresAuth: true,
      breadcrumb: "ue"
    }
  },
  {
    path: '/sessions/session/:sessionId/ue/:ueId/event/:eventId',
    name: 'event',
    component: Event,
    meta: {
      requiresAuth: true,
      breadcrumb: "épreuve"
    }
  },
  {
    path: '/sessions/session/:sessionId/ue/:ueId/event/:eventId/room/:roomId',
    name: 'room',
    component: Room,
    meta: {
      requiresAuth: true,
      breadcrumb: "local"
    }
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach(async (to, from) => {
  console.log("user tryin to go to ", to.path)

  const { data, error } = await supabase.auth.getUser();

  if (to.meta.requiresAuth && !data.user) {
    console.log("user need to be authenticated to access this page")
    return {
      path: '/',
    }
  }
})

export default router;
