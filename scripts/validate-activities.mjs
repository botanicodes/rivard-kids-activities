// Validates public/data/activities.json. Run with: npm run validate-activities
import { readFileSync } from 'node:fs';

const LOCATIONS = ['inside', 'outside', 'anywhere'];
const CATEGORIES = ['active', 'creative', 'brainy', 'games', 'building'];
const file = new URL('../public/data/activities.json', import.meta.url);

let data;
try {
  data = JSON.parse(readFileSync(file, 'utf8'));
} catch (error) {
  console.error(`❌ activities.json is not valid JSON: ${error.message}`);
  process.exit(1);
}

const errors = [];
const ids = new Set();

if (!Array.isArray(data.activities) || data.activities.length === 0) {
  errors.push('"activities" must be a non-empty array');
} else {
  data.activities.forEach((a, i) => {
    const where = `activity #${i + 1}${a?.id ? ` (${a.id})` : ''}`;
    if (typeof a.id !== 'string' || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(a.id))
      errors.push(`${where}: "id" must be kebab-case, like "blanket-fort"`);
    else if (ids.has(a.id)) errors.push(`${where}: duplicate id "${a.id}"`);
    else ids.add(a.id);
    if (typeof a.title !== 'string' || !a.title.trim()) errors.push(`${where}: missing "title"`);
    if (typeof a.emoji !== 'string' || !a.emoji.trim()) errors.push(`${where}: missing "emoji"`);
    if (!LOCATIONS.includes(a.location))
      errors.push(`${where}: "location" must be one of ${LOCATIONS.join(', ')}`);
    if (!CATEGORIES.includes(a.category))
      errors.push(`${where}: "category" must be one of ${CATEGORIES.join(', ')}`);
  });
}

if (errors.length) {
  console.error(`❌ Found ${errors.length} problem(s):\n  - ${errors.join('\n  - ')}`);
  process.exit(1);
}
console.log(`✅ ${data.activities.length} activities look good!`);
