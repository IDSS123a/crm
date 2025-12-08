const Database = require('better-sqlite3');
const fs = require('fs');
const path = require('path');

try {
  const dbPath = path.join(__dirname, '..', 'database.sqlite');
  console.log(`Initializing database at ${dbPath}...`);

  const db = new Database(dbPath);
  
  const schemaPath = path.join(__dirname, '..', 'db', 'schema.sql');
  const seedPath = path.join(__dirname, '..', 'db', 'seed.sql');

  if (!fs.existsSync(schemaPath) || !fs.existsSync(seedPath)) {
    throw new Error(`Schema or seed file not found. Checked: ${schemaPath}, ${seedPath}`);
  }

  const schema = fs.readFileSync(schemaPath, 'utf8');
  const seed = fs.readFileSync(seedPath, 'utf8');

  db.exec(schema);
  console.log('✓ Schema applied successfully');

  db.exec(seed);
  console.log('✓ Seed data inserted successfully');

  db.close();
  console.log(`✓ Database initialized at ${dbPath}`);
  process.exit(0);
} catch (error) {
  console.error('✗ Database initialization failed:', error.message);
  process.exit(1);
}
