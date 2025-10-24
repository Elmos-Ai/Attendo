<script>
import Breadcrumb from '@/components/Breadcrumb.vue';
import '@/service/sessionUeService.js';
import SessionUeService from '@/service/sessionUeService.js';
import Table from '@/components/Table.vue';
import TextInput from '@/components/TextInput.vue';

const sessionUeService = new SessionUeService

export default {
  components: {
    Breadcrumb,
    Table,
    TextInput
  },
  data() {
    return {
      compo_id: this.$route.params.ueId,
      compo_session_name: "",
      compo_ue: "",
      compo_events: [],
    }
  },
  methods: {
    //add event to the current ue
    async add(value) {
      await sessionUeService.addEvent(this.compo_id, value)
      this.compo_events = await sessionUeService.getEvents(this.compo_id)
    }
  },
  async created() {
    //fetch current ue info
    this.compo_events = await sessionUeService.getEvents(this.compo_id)
    await sessionUeService.getCompo(this.compo_id).then(async (compo) => {
      this.compo_ue = compo.ue
      this.compo_session_name = await sessionUeService.getCompoSessionName(compo.session)
    })
  }
}
</script>
<template>
  <Breadcrumb />
  <p class="m-3 font-bold text-xl">Liste des épreuves de
    <span class="text-green-600">{{ compo_ue }}</span>
    (session:
    <span class="text-green-600">{{ compo_session_name }}</span>
    )
  </p>
  <Table :data="compo_events" :fields="['label']" :columns_name="['épreuve']" route="event"></Table>
  <TextInput placeholder="ajouter une épreuve" @submit="(value) => add(value)" />
</template>
