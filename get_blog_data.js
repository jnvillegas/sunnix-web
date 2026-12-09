const https = require('https');
const fs = require('fs');

https.get('https://sunnixsoft.com', res => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    const idx = data.indexOf('Articles &amp; insights');
    const idxPlain = idx !== -1 ? idx : data.indexOf('Articles & insights');
    console.log('Idx:', idxPlain);
    const slice = data.substring(idxPlain - 600, idxPlain + 10000);
    fs.writeFileSync('blog_raw.html', slice);

    // Find all images
    const imgs = [...slice.matchAll(/src="([^"]+\.(?:jpg|png|webp|svg))"/g)].map(x => x[1]);
    console.log('Images found:', imgs);

    // Find all post titles & categories
    const titles = [...slice.matchAll(/class="[^"]*title[^"]*"[^>]*>([\s\S]*?)<\/[a-z0-9]+>/g)].map(x => x[1].replace(/<[^>]+>/g, '').trim());
    console.log('Titles found:', titles);

    // Find categories
    const cats = [...slice.matchAll(/class="[^"]*category[^"]*"[^>]*>([\s\S]*?)<\/[a-z0-9]+>/g)].map(x => x[1].replace(/<[^>]+>/g, '').trim());
    console.log('Categories found:', cats);
  });
});
