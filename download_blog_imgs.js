const https = require('https');
const fs = require('fs');
const path = require('path');

const dir = 'd:/Wordpress/sunnix-frontend/public/images/blog';
if (!fs.existsSync(dir)) {
  fs.mkdirSync(dir, { recursive: true });
}

const images = [
  { name: 'blog_1.jpg', url: 'https://sunnixsoft.com/wp-content/uploads/2026/02/GettyImages-1449835474.jpg' },
  { name: 'blog_2.jpg', url: 'https://sunnixsoft.com/wp-content/uploads/2026/02/GettyImages-2216907284.jpg' },
  { name: 'blog_3.jpg', url: 'https://sunnixsoft.com/wp-content/uploads/2026/02/GettyImages-2240545083.jpg' },
];

Promise.all(images.map(img => new Promise(resolve => {
  const dest = path.join(dir, img.name);
  const file = fs.createWriteStream(dest);
  https.get(img.url, res => {
    res.pipe(file);
    file.on('finish', () => {
      file.close();
      console.log(`Saved ${img.name}: ${fs.statSync(dest).size} bytes`);
      resolve();
    });
  }).on('error', err => {
    console.error(`Error downloading ${img.name}:`, err.message);
    resolve();
  });
}))).then(() => {
  console.log('All 3 blog images downloaded successfully!');
});
