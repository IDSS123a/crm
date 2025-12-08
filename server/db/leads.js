import Datastore from 'nedb-promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dbPath = path.join(__dirname, 'leads.db');

const leads = Datastore.create({ filename: dbPath, autoload: true });

export default leads;
