import { supabase } from "@/lib/supabaseClient";
export default class SessionUeService {
  async getCompo(compoId) {
    const { data } = await supabase
      .from('session_compo')
      .select()
      .match({ id: compoId })
    return data[0];
  }
  async getCompoSessionName(sessionId){
    const {data} = await supabase
      .from('session')
      .select('label')
      .match({id: sessionId})
    return data[0].label
  }
  async getEvents(compoId) {
    const { data } = await supabase
      .from('event')
      .select()
      .match({session_compo: compoId})
    return data
  }
  async addEvent(compoId, label){
    await supabase
    .from('event').
    insert({session_compo: compoId, label: label, completed: false})
  }
}
