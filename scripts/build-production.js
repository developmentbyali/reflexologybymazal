const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const projectRoot = path.resolve(__dirname, '..');
const apiPath = path.join(projectRoot, 'app', 'api');
const disabledPath = path.join(projectRoot, 'app', '_api_disabled_temp');
const outDir = path.join(projectRoot, 'out');
const publicDir = path.join(projectRoot, 'public');

console.log('🚀 Starting optimized production build for Reflexology by Mazal...\n');

function moveApiOut() {
  if (fs.existsSync(apiPath)) {
    console.log('📁 Temporarily moving app/api -> app/_api_disabled_temp');
    fs.renameSync(apiPath, disabledPath);
    return true;
  }
  return false;
}

function restoreApi() {
  if (fs.existsSync(disabledPath)) {
    console.log('📁 Restoring app/_api_disabled_temp -> app/api');
    fs.renameSync(disabledPath, apiPath);
  }
}

function cleanOldBuild() {
  if (fs.existsSync(outDir)) {
    console.log('🧹 Cleaning old build directory...');
    fs.rmSync(outDir, { recursive: true, force: true });
  }
}

function verifyImages() {
  const imagesDir = path.join(publicDir, 'images');
  const requiredImages = [
    'hero-bg.avif',
    'sec-2.avif',
    'sec-3.avif',
    'sec-4-slider1.avif',
    'sec-4-slider2.avif',
    'sec-4-slider3.avif',
    'sec-4-slider4.avif',
    'sec-5.avif',
    'sec-5-bg.avif',
    'sec-6.avif',
    'footer-img.avif',
  ];

  console.log('🖼️  Verifying required images...');
  let missingImages = [];
  
  for (const img of requiredImages) {
    const imgPath = path.join(imagesDir, img);
    if (!fs.existsSync(imgPath)) {
      missingImages.push(img);
    }
  }

  if (missingImages.length > 0) {
    console.warn('⚠️  Warning: Missing images:', missingImages.join(', '));
    console.warn('   Build will continue but these images may not display correctly.\n');
  } else {
    console.log('✅ All required images found!\n');
  }
}

function copyPublicAssets() {
  console.log('📋 Copying public assets to output directory...');
  const outPublic = path.join(outDir, 'public');
  
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }
  
  // Copy public directory to out/public for proper asset serving
  if (fs.existsSync(publicDir)) {
    copyRecursive(publicDir, path.join(outDir, 'public'));
  }
}

function copyRecursive(src, dest) {
  if (!fs.existsSync(src)) return;
  
  const stats = fs.statSync(src);
  
  if (stats.isDirectory()) {
    if (!fs.existsSync(dest)) {
      fs.mkdirSync(dest, { recursive: true });
    }
    const files = fs.readdirSync(src);
    for (const file of files) {
      copyRecursive(path.join(src, file), path.join(dest, file));
    }
  } else {
    fs.copyFileSync(src, dest);
  }
}

async function run() {
  const apiMoved = moveApiOut();

  try {
    // Clean old build
    cleanOldBuild();

    // Verify images exist
    verifyImages();

    // Run Next.js build
    console.log('🔨 Running Next.js production build...');
    console.log('   This may take a few minutes...\n');
    
    const res = spawnSync('npm', ['run', 'build'], { 
      stdio: 'inherit', 
      cwd: projectRoot,
      shell: true 
    });
    
    if (res.error) throw res.error;
    if (res.status !== 0) {
      throw new Error('Build failed with exit code ' + res.status);
    }

    // Copy public assets
    // copyPublicAssets();

    console.log('\n✨ Build completed successfully!');
    console.log('📦 Static files generated in: out/');
    console.log('\n📝 Next steps:');
    console.log('   1. Test locally: npx serve out');
    console.log('   2. Deploy the "out" folder to your hosting provider');
    console.log('   3. All images should be properly loaded\n');

  } catch (err) {
    console.error('❌ Build failed:', err.message || err);
    process.exit(1);
  } finally {
    if (apiMoved) restoreApi();
  }
}

run();
