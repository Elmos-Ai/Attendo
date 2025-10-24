import { supabase } from "@/lib/supabaseClient";
export default class ListSessionsService {
  async getSessions() {
    const { data } = await supabase.from('session').select()
    return data;
  }

  async addSession(label){
    await supabase.from('session').insert({label: label});
  }
}
