// Validates public/data/activities.json and public/data/chores.json.
// Run with: npm run validate-activities
import { readFileSync } from 'node:fs';

const LOCATIONS = ['inside', 'outside', 'anywhere'];
const CATEGORIES = ['active', 'creative', 'brainy', 'games', 'building'];

const readJson = (name) => {
  try {
    return JSON.parse(
      readFileSync(new URL(`../public/data/${name}`, import.meta.url), 'utf8'),
    );
  } catch (error) {
    console.error(`❌ ${name} is not valid JSON: ${error.message}`);
    process.exit(1);
  }
};

/** Check a list of items; `extra` adds checks for list-specific fields. */
const validateList = (file, key, label, extra = () => []) => {
  const list = readJson(file)[key];
  const errors = [];
  const ids = new Set();

  if (!Array.isArray(list) || list.length === 0) {
    return { errors: [`${file}: "${key}" must be a non-empty array`], count: 0 };
  }

  list.forEach((item, i) => {
    const where = `${file} ${label} #${i + 1}${item?.id ? ` (${item.id})` : ''}`;
    if (typeof item.id !== 'string' || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(item.id))
      errors.push(`${where}: "id" must be kebab-case, like "blanket-fort"`);
    else if (ids.has(item.id)) errors.push(`${where}: duplicate id "${item.id}"`);
    else ids.add(item.id);
    if (typeof item.title !== 'string' || !item.title.trim())
      errors.push(`${where}: missing "title"`);
    if (typeof item.emoji !== 'string' || !item.emoji.trim())
      errors.push(`${where}: missing "emoji"`);
    errors.push(...extra(item).map((message) => `${where}: ${message}`));
  });

  return { errors, count: list.length };
};

const activities = validateList('activities.json', 'activities', 'activity', (a) => [
  ...(LOCATIONS.includes(a.location)
    ? []
    : [`"location" must be one of ${LOCATIONS.join(', ')}`]),
  ...(CATEGORIES.includes(a.category)
    ? []
    : [`"category" must be one of ${CATEGORIES.join(', ')}`]),
]);
const chores = validateList('chores.json', 'chores', 'chore');

const errors = [...activities.errors, ...chores.errors];
if (errors.length) {
  console.error(`❌ Found ${errors.length} problem(s):\n  - ${errors.join('\n  - ')}`);
  process.exit(1);
}
console.log(`✅ ${activities.count} activities and ${chores.count} chores look good!`);
