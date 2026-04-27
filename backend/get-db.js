"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const supabase_js_1 = require("@supabase/supabase-js");
const supabase = (0, supabase_js_1.createClient)('https://kazqhmwvkkofqipzipmr.supabase.co', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImthenFobXd2a2tvZnFpcHppcG1yIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3NjYzNzIzMiwiZXhwIjoyMDkyMjEzMjMyfQ.zn2ixvj39m_z3d7x-SeLMYnP-F2RJSwNTSlG2lakugk');
async function run() {
    const { data } = await supabase.from('transactions').select('*').order('amount', { ascending: false }).limit(5);
    console.log(JSON.stringify(data, null, 2));
}
run();
//# sourceMappingURL=get-db.js.map