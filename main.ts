import * as fs from 'node:fs';

const source = `const fs = require('node:fs');

const records = JSON.parse(fs.readFileSync(0, 'utf8'));
const firstById = new Map();

// Keep only the first record seen for each id.
for (const record of records) {
  const recordId = record.id;

  if (!firstById.has(recordId)) {
    firstById.set(recordId, record);
  }
}

const sortedRecords = Array.from(firstById.values());

// Only the sign matters, even when the difference exceeds the safe integer range.
sortedRecords.sort((a, b) => a.id - b.id);

process.stdout.write(JSON.stringify(sortedRecords));
`;

fs.mkdirSync('/output', { recursive: true });
fs.writeFileSync('/output/entry.txt', source, 'utf8');
