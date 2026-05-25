const fs = require('fs');
const path = require('path');

const srcDir = __dirname;
const destDir = path.join(__dirname, 'dist');
const siteUrl = process.env.SITE_URL || 'https://margherita-landing-page.pages.dev';

console.log(`Starting Margherita Landing Page build...`);
console.log(`Target Site URL: ${siteUrl}`);

// Helper to recursively copy directories
function copyFolderSync(from, to) {
  if (!fs.existsSync(to)) {
    fs.mkdirSync(to, { recursive: true });
  }
  fs.readdirSync(from).forEach(element => {
    const fromPath = path.join(from, element);
    const toPath = path.join(to, element);

    // Skip git, node_modules, and build-related files
    if (
      element === '.git' ||
      element === 'node_modules' ||
      element === 'dist' ||
      element === 'build.js' ||
      element === 'package.json' ||
      element === 'package-lock.json' ||
      element === 'pnpm-lock.yaml' ||
      element === 'wrangler.toml' ||
      element === 'creative-brief.md' ||
      element === 'design-brief.json' ||
      element === 'generation-review.md' ||
      element === 'README.md'
    ) {
      return;
    }

    const stat = fs.lstatSync(fromPath);
    if (stat.isFile()) {
      fs.copyFileSync(fromPath, toPath);
    } else if (stat.isDirectory()) {
      copyFolderSync(fromPath, toPath);
    }
  });
}

// Clean and recreate dist
if (fs.existsSync(destDir)) {
  fs.rmSync(destDir, { recursive: true, force: true });
}
fs.mkdirSync(destDir, { recursive: true });

// Copy files
copyFolderSync(srcDir, destDir);

// Perform placeholder replacement on index.html, sitemap.xml, robots.txt
const filesToReplace = ['index.html', 'sitemap.xml', 'robots.txt'];
const cleanSiteUrl = siteUrl.endsWith('/') ? siteUrl.slice(0, -1) : siteUrl;

filesToReplace.forEach(file => {
  const filePath = path.join(destDir, file);
  if (fs.existsSync(filePath)) {
    let content = fs.readFileSync(filePath, 'utf8');
    const placeholder = 'https://pizzeriamargherita-bra.example';
    const placeholderEscaped = placeholder.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
    const regex = new RegExp(placeholderEscaped, 'g');
    content = content.replace(regex, cleanSiteUrl);
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Replaced domain placeholder in ${file}`);
  }
});

console.log('Build completed successfully!');
console.log(`Ready for deployment! Output is in the 'dist/' folder.`);
