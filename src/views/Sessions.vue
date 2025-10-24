<script>
import Table from '@/components/Table.vue';
import '@/service/listSessionsService.js';
import ListSessionsService from '@/service/listSessionsService.js';
import Breadcrumb from '@/components/Breadcrumb.vue'
import TextInput from '@/components/TextInput.vue';

const listSessionsService = new ListSessionsService

export default {
  components: {
    Table,
    Breadcrumb,
    TextInput
  },
  data() {
    return {
      sessions: [],
    }
  },
  methods: {
    //add and update list of sessions
    async add(value) {
      await listSessionsService.addSession(value)
      this.sessions = await listSessionsService.getSessions()
    }
  },
  //fetch sessions
  async created() {
    this.sessions = await listSessionsService.getSessions()
  }
}
</script>
<template>
  <Breadcrumb></Breadcrumb>
  <Table :data="sessions" :fields="['label']" :columns_name="['Sessions']" route="session"/>
  <TextInput placeholder="Ajouter une session" @submit="(value) => add(value)"/>
</template>
