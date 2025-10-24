import { supabase } from "@/lib/supabaseClient";
export default class RoomService {
  async getExaminationRoom(id) {
    const { data } = await supabase
      .from('examination_room')
      .select()
      .match({ id: id })
    return data[0]
  }

  async addSupervisor(id, supervisor) {
    await supabase
      .from('examination_room')
      .update({ supervisor: supervisor })
      .match({ id: id })
  }

  async getSupervisors() {
    const { data } = await supabase
      .from('teacher')
      .select()
    return data
  }

  async getStudents() {
    const { data } = await supabase
      .from('student')
      .select()
    return data
  }

  async getPresentStudents(id) {
    const { data } = await supabase
      .from('examination')
      .select()
      .match({ examination_room: id })
    return data
  }
  async addStudent(student, examRoom) {
    await supabase
      .from('examination')
      .insert({ student: student, examination_room: examRoom })
  }

  async deleteStudent(student, examRoom) {
    await supabase
      .from('examination')
      .delete()
      .eq('student', student)
      .eq('examination_room', examRoom);
  }
}
