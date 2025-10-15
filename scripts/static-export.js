const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const projectRoot = path.resolve(__dirname, '..');
const apiPath = path.join(projectRoot, 'app', 'api');
const disabledPath = path.join(projectRoot, 'app', '_api_disabled_temp');

function moveApiOut() {
  if (fs.existsSync(apiPath)) {
    console.log('Temporarily moving app/api -> app/_api_disabled_temp');
    fs.renameSync(apiPath, disabledPath);
    return true;
  }
  return false;
}

function restoreApi() {
  if (fs.existsSync(disabledPath)) {
    console.log('Restoring app/_api_disabled_temp -> app/api');
    fs.renameSync(disabledPath, apiPath);
  }
}

async function run() {
  const apiMoved = moveApiOut();

  try {
    console.log('Running production build (static export) — this may take a while...');
    const res = spawnSync('npm', ['run', 'build'], { stdio: 'inherit', cwd: projectRoot });
    if (res.error) throw res.error;
    if (res.status !== 0) {
      throw new Error('Build failed with exit code ' + res.status);
    }
    console.log('\nBuild finished. Check the generated static output (likely in `out/` or `.next/static` depending on your config).');
  } catch (err) {
    console.error('Build failed:', err.message || err);
  } finally {
    if (apiMoved) restoreApi();
  }
}

run();
