<script>
import EventService from '@/service/eventService';
import Breadcrumb from '@/components/Breadcrumb.vue';
import Table from '@/components/Table.vue';
import SelectInput from '@/components/SelectInput.vue';
const eventService = new EventService;
export default {
  components: {
    Breadcrumb,
    Table,
    SelectInput
  },
  data() {
    return {
      event_id: this.$route.params.eventId,
      event_ue: "",
      event_label: "",
      examination_rooms: [],
      rooms: [],
      addableRooms: [],
      displayedRooms: []
    }
  }
  ,
  methods: {
    async add(value) {
      await eventService.addExaminationRoom(this.event_id, value).then(async () => {
        this.examination_rooms = await eventService.getExaminationRooms(this.event_id)
        //remove the added room
        this.addableRooms = this.addableRooms.filter((room) => room.label != value)
        
        //update the list of used rooms
        this.displayedRooms = this.rooms
          .filter(room => this.examination_rooms.some(er => er.room === room.label))
          .map(room => {
            const matchedRoom = this.examination_rooms.find(er => er.room === room.label);
            return {
              ...room,
              id: matchedRoom?.id,
              supervisor: matchedRoom?.supervisor
            };
          });

      })
    }
  },
  async created() {
    //fetch the current event info
    await eventService.getEvent(this.event_id).then(async (event) => {
      this.event_label = event.label
      this.event_ue = await eventService.getEventUe(event.session_compo)
      //fetch the data of used rooms for event
      await eventService.getExaminationRooms(this.event_id).then(async (exam_rooms) => {
        this.examination_rooms = exam_rooms
        this.rooms = await eventService.getRooms()
      })
        .then(() => {
          //filter to get only non-used rooms
          this.addableRooms = this.rooms.filter((room) => {
            return !this.examination_rooms.some(er => er.room === room.label);
          })
          //retrieve the info of used rooms
          this.displayedRooms = this.rooms
            .filter(room => this.examination_rooms.some(er => er.room === room.label))
            .map(room => {
              const matchedRoom = this.examination_rooms.find(er => er.room === room.label);
              return {
                ...room,
                id: matchedRoom?.id,
                supervisor: matchedRoom?.supervisor
              };
            });
        })
    })
  }
}
</script>
<template>
  <Breadcrumb />
  <p class="m-3 font-bold text-xl">Liste des locaux pour
    <span class="text-green-600">{{ event_label }}</span>
    -
    <span class="text-green-600">{{ event_ue }}</span>
  </p>
  <Table :data="displayedRooms" :fields="['label', 'capacity', 'supervisor']"
    :columns_name="['local', 'capacité', 'superviseur']" route="room" />
  <SelectInput :data="addableRooms" value="label" display="label" @submit="(value) => add(value)" />

</template>
