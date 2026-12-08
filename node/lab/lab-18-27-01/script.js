import fs from 'node:fs';

//console.log(process.argv)
const filePath = process.argv[2];
const targetLevel = process.argv[3];
//console.log(process.argv)


if (!filePath || !targetLevel) {
  process.exit(1);
}

const rawData = fs.readFileSync(filePath, 'utf-8').split('\n');

//console.log(file)

for (const rawLine of rawData) {
  if (!rawLine.trim()) continue;
  const entry = JSON.parse(rawLine);
  if (entry.level === targetLevel) {
    console.log(entry)
  }

}


