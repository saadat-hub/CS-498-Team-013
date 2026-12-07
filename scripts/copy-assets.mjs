import { cp, mkdir, readdir, unlink } from 'node:fs/promises';
for (const dir of ['packages/db/migrations', 'packages/content/challenges']) {
  await mkdir(`dist/${dir}`, { recursive: true });
  if (dir === 'packages/content/challenges') {
    // Remove retired challenge definitions from incremental builds.
    const current = new Set(await readdir(dir));
    for (const name of await readdir(`dist/${dir}`)) {
      if (name.endsWith('.yaml') && !current.has(name)) await unlink(`dist/${dir}/${name}`);
    }
  }
  await cp(dir, `dist/${dir}`, { recursive: true });
}
