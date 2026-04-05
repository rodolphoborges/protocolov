const { createClient } = require('@supabase/supabase-js');
const supabase = createClient('https://gzbzfmvgwfvzjqurowku.supabase.co', '***REMOVIDO***');

async function check() {
    const { data: cols, error } = await supabase.rpc('get_table_info', { table_name: 'operation_squads' });
    // If RPC doesn't exist, try getting one row
    const { data: row } = await supabase.from('operation_squads').select('*').limit(1);
    console.log('Sample row:', row);
}
check();
