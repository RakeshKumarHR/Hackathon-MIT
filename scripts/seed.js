const db = require('../lib/db');

const main = async () => {
  await db.createTeam({ name: 'Team Apollo', problem: 'Smart irrigation', members: [{name:'A'}, {name:'B'}] });
  await db.createTeam({ name: 'Team Zephyr', problem: 'Last-mile logistics', members: [{name:'C'}] });
  await db.createTeam({ name: 'Team Nova', problem: 'Healthcare triage', members: [{name:'D'}] });
  console.log('Seeded sample teams.');
  process.exit(0);
};

main().catch(e=>{ console.error(e); process.exit(1); });
