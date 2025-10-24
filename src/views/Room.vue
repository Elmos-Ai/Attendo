<script>
import Breadcrumb from '@/components/Breadcrumb.vue';
import RoomService from '@/service/roomService';
import Table from '@/components/Table.vue';
import attendanceList from '@/components/attendanceList.vue';
import SelectInput from '@/components/SelectInput.vue';

const roomService = new RoomService;
export default {
  components: {
    Breadcrumb,
    Table,
    attendanceList,
    SelectInput
  },
  data() {
    return {
      examination_room_id: this.$route.params.roomId,
      room: "",
      room_supervisor: "",
      supervisors: [],
      students: [],
      presentStudents: []
    }
  },
  methods: {
    //add supervisor to the event
    async addSupervisor(value) {
      await roomService.addSupervisor(this.examination_room_id, value).then(() => {
        this.room_supervisor = value
      })
    },

    async setPresent(studentId, index) {
      //retrieve student data
      const present = this.presentStudents.find(present => present.student === studentId);
      //delete student if present else insert
      if (present) {
        await roomService.deleteStudent(studentId, this.examination_room_id)
          .then(async () => {
            this.students[index].isPresent = false
            this.presentStudents = await roomService.getPresentStudents(this.examination_room_id)
          })
      } else {
        await roomService.addStudent(studentId, this.examination_room_id)
          .then(async () => {
            this.students[index].isPresent = true
            this.presentStudents = await roomService.getPresentStudents(this.examination_room_id)
          })
      }
    }
  },
  async created() {
    await roomService.getStudents().then(async (students) => {
      this.students = students
      //fetch data of present students
      this.presentStudents = await roomService.getPresentStudents(this.examination_room_id)
    }).then(() => {
      //add isPresent field for each student
      this.students = this.students.map(student => {
        const present = this.presentStudents.find(present => present.student === student.student_id);
        return {
          ...student,
          isPresent: (present ? true : false)
        };
      });
    })
    //fetch event room data and supervisors
    await roomService.getExaminationRoom(this.examination_room_id).then(async (examRoom) => {
      this.room = examRoom.room;
      this.room_supervisor = examRoom.supervisor
      this.supervisors = await roomService.getSupervisors()
    })
  }
}
</script>
<template>
  <Breadcrumb />
  <p class="m-3 font-bold text-xl">
    Prise de présence du local
    <span class="text-green-600">{{ room }}</span>
    par
    <span class="text-green-600">{{ room_supervisor }}</span>
  </p>
  <SelectInput :data="supervisors" value="acro" display="acro" placeholder="Assigner un surveillant au local"
    @submit="(value) => addSupervisor(value)" />
  <div class="flex items-center w-full justify-center">
    <attendanceList :data="students" :fields="['student_id', 'firstname', 'lastname']"
      :columns_name="['matricule', 'nom', 'prénom']" @row-clicked="(student, index) => setPresent(student, index)" />
  </div>

</template>
