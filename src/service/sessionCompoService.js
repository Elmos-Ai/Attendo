import { supabase } from "@/lib/supabaseClient";
export default class SessionCompoService {
  async getSessionName(sessionId) {
    const { data } = await supabase.from('session').select().match({ id: sessionId })
    return data[0].label;
  }

  async getUes(sessionUe) {

    return await supabase.from('ue').select().then((data) => {
      const ues = data.data
      const usedUes = sessionUe.map((ue) => {
        return { ue: ue.ue }
      })
      const filteredUes = ues.filter( obj1 => !usedUes.some(obj2 => JSON.stringify(obj1) === JSON.stringify(obj2)))
      return filteredUes
    })
  }

  async addSessionCompo(ue, session) {
    await supabase
      .from('session_compo').
      insert({ ue: ue, session: session })
  }

  async getSessionCompo(session) {
    const { data } = await supabase.from('session_compo').select().match({ session: session })
    return data;
  }
}
