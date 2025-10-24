import { supabase } from "@/lib/supabaseClient";

export default class EventService {
  async getEvent(eventId) {
    const { data } = await supabase
      .from('event')
      .select()
      .match({ id: eventId })
    return data[0];
  }

  async getEventUe(session_compo_id) {
    const { data } = await supabase
      .from('session_compo')
      .select('(ue)')
      .match({ id: session_compo_id })
    return data[0].ue
  }

  async getRooms() {
    const {data} = await supabase.from('room').select()
    return data
  }

  async getExaminationRooms(event_id) {
    const { data } = await supabase
      .from('examination_room')
      .select('(id, room)')
      .match({ event: event_id })
    return data;
  }

  async addExaminationRoom(event_id, room_label){
    await supabase.from('examination_room').insert({event: event_id, room: room_label})
  }
}
