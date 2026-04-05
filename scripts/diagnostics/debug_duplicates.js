const { createClient } = require('@supabase/supabase-js');
const supabase = createClient('https://gzbzfmvgwfvzjqurowku.supabase.co', '***REMOVIDO***');

async function debugDuplicates() {
    console.log('--- BUSCANDO DUPLICATAS ATUAIS ---');
    const { data: allRows, error } = await supabase.from('operation_squads').select('operation_id, riot_id, id');
    if (error) {
        console.error('Erro:', error.message);
        return;
    }

    const counts = {};
    const duplicates = [];
    allRows.forEach(row => {
        const key = `${row.operation_id}|${row.riot_id}`;
        if (counts[key]) {
            duplicates.push(row.id);
        }
        counts[key] = (counts[key] || 0) + 1;
    });

    const entries = Object.entries(counts).filter(([k,v]) => v > 1);
    console.log(`Pares (Op, Player) duplicados encontrados: ${entries.length}`);
    if (entries.length > 0) {
        console.log('Exemplos de chaves duplicadas:', entries.slice(0, 5));
    }
    console.log(`Total de IDs para deletar: ${duplicates.length}`);

    if (duplicates.length > 0) {
        const { error: delErr } = await supabase.from('operation_squads').delete().in('id', duplicates);
        if (delErr) console.error('Erro ao deletar:', delErr.message);
        else console.log('Duplicatas deletadas com sucesso.');
    }
}

debugDuplicates();
