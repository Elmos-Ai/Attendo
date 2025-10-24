<script>
import Breadcrumb from '@/components/Breadcrumb.vue';
import '@/service/sessionCompoService.js';
import SessionCompoService from '@/service/sessionCompoService.js';
import Table from '@/components/Table.vue';
import SelectInput from '@/components/SelectInput.vue';

const sessionCompoService = new SessionCompoService

export default {
  components: {
    Breadcrumb,
    Table,
    SelectInput
  },
  data() {
    return {
      session_id: this.$route.params.sessionId,
      session_name: "",
      session_compo: [],
      ues: [],
    }
  },
  methods: {
    //add ue to the current session
    async add(value) {
      await sessionCompoService.addSessionCompo(value, this.session_id)
      this.session_compo = await sessionCompoService.getSessionCompo(this.session_id)
      //remove ue from select options
      this.ues.filter((ue) => ue.ue != value)
    }
  },
  async created() {
    //fetch session data and ues
    this.session_name = await sessionCompoService.getSessionName(this.session_id)
    await sessionCompoService.getSessionCompo(this.session_id).then(async (compo) => {
      this.session_compo = compo;
      this.ues = await sessionCompoService.getUes(compo)
    })

  }
}
</script>
<template>
  <Breadcrumb></Breadcrumb>
  <p class="m-3 font-bold text-xl">Le détail de la session
    <span class="text-green-600">{{ session_name }}</span>
  </p>
  <Table :data="session_compo" :fields="['ue']" :columns_name="['UE']" route="ue" />
  <SelectInput :data="ues" value="ue" display="ue" placeholder="Ajouter une UE à la session"
    @submit="(value) => add(value)" />
</template>
