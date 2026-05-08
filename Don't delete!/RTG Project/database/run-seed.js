const { Client } = require('pg');
const fs = require('fs');
const path = require('path');

async function run() {
    const client = new Client({
        host: process.env.DB_HOST || 'aws-1-eu-central-1.pooler.supabase.com',
        port: 5432,
        database: 'postgres',
        user: process.env.DB_USER || 'postgres.oxywmvymkvybctxusrpz',
        password: process.env.DB_PASSWORD,
        ssl: { rejectUnauthorized: false }
    });

    try {
        console.log('Connecting to Supabase...');
        await client.connect();
        console.log('Connected.\n');

        // Run schema
        console.log('Running schema.sql...');
        const schema = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
        await client.query(schema);
        console.log('Schema created successfully.\n');

        // Run seed
        console.log('Running seed.sql...');
        const seed = fs.readFileSync(path.join(__dirname, 'seed.sql'), 'utf8');
        await client.query(seed);
        console.log('Seed data inserted successfully.\n');

        // Verify
        const tables = ['users', 'products', 'otps', 'orders', 'order_items', 'payments', 'credits', 'credit_installments', 'deliveries', 'driver_locations'];
        console.log('Verifying tables:');
        for (const table of tables) {
            const res = await client.query(`SELECT COUNT(*) FROM ${table}`);
            console.log(`  ${table}: ${res.rows[0].count} rows`);
        }

        console.log('\nDone! Database is ready.');
    } catch (err) {
        console.error('Error:', err.message);
        if (err.message.includes('already exists')) {
            console.log('\nTables already exist. Trying seed only...');
            try {
                const seed = fs.readFileSync(path.join(__dirname, 'seed.sql'), 'utf8');
                await client.query(seed);
                console.log('Seed data inserted successfully.');
            } catch (seedErr) {
                console.error('Seed error:', seedErr.message);
            }
        }
    } finally {
        await client.end();
    }
}

run();
