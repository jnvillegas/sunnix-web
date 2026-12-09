const https = require('https');
https.get('https://sunnixsoft.com', res => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    // Find all loop-item styles or images
    const imgMatches = [...data.matchAll(/background-image:url\("([^"]+)"\);/g)].map(x => x[1]);
    console.log('Background images:', imgMatches);

    // Find posts
    const postMatches = [...data.matchAll(/href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)]
      .filter(x => x[1].includes('2026/02/'))
      .map(x => ({ href: x[1], text: x[2].replace(/<[^>]+>/g, '').trim() }));
    console.log('2026/02 posts:', postMatches);
  });
});
