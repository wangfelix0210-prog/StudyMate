import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

let seed = 20261203;
const random = () => {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return seed / 4294967296;
};
const pick = (values) => values[Math.floor(random() * values.length)];
const statuses = [
  ...Array(110).fill('待匹配'),
  ...Array(35).fill('已匹配'),
  ...Array(14).fill('已预约'),
  ...Array(41).fill('已到场'),
];
for (let i = statuses.length - 1; i > 0; i--) {
  const j = Math.floor(random() * (i + 1));
  [statuses[i], statuses[j]] = [statuses[j], statuses[i]];
}
const courses = ['MGMT5611', 'MGMT5611', 'MGMT5611', 'MGMT5803', 'MGMT5803', 'COMM1110', 'MGMT5703'];
const times = ['09:00-11:00', '11:00-13:00', '13:00-15:00', '15:00-17:00', '17:00-19:00', '19:00-21:00'];
const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const styles = ['Quiet co-study', 'Discussion & revision', 'Small study group'];
const rows = Array.from({ length: 200 }, (_, i) => {
  const n = String(i + 1).padStart(3, '0');
  return {
    id: `DEMO-${n}`,
    name: `演示学生 ${n}`,
    email: `demo${n}@example.invalid`,
    course: pick(courses),
    days: JSON.stringify([pick(days)]),
    time: pick(times),
    style: pick(styles),
    location: pick(['Campus', 'Online', 'Either works']),
    createdAt: new Date(Date.UTC(2026, 11, 3, 5, 0) - i * 47 * 60 * 1000 - Math.floor(random() * 30 * 60 * 1000)).toISOString(),
    status: statuses[i],
  };
});
const target = fileURLToPath(new URL('../demo-data/requests.json', import.meta.url));
writeFileSync(target, `${JSON.stringify(rows, null, 2)}\n`);
console.log(`Wrote ${rows.length} fictional records to demo-data/requests.json`);
