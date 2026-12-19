import * as fs from 'node:fs';

const source = `const fs = require('node:fs');

const records = JSON.parse(fs.readFileSync(0, 'utf8'));
const firstById = new Map();

for (const record of records) {
  const id = record.id;

  if (!firstById.has(id)) {
    firstById.set(id, record);
  }
}

const result = Array.from(firstById.values());

// Only the sign matters, even when the difference exceeds the safe integer range.
result.sort((a, b) => a.id - b.id);

process.stdout.write(JSON.stringify(result));
`;

fs.mkdirSync('/output', { recursive: true });
fs.writeFileSync('/output/entry.txt', source, 'utf8');
