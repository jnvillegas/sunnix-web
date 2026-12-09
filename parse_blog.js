const fs = require('fs');
const html = fs.readFileSync('faq_full.html', 'utf8');

const idxBlog = html.indexOf('Articles & insights');
console.log('Blog idx:', idxBlog);

if (idxBlog !== -1) {
  const slice = html.substring(idxBlog - 500, idxBlog + 8000);
  fs.writeFileSync('blog_section_raw.html', slice);
  
  // Find images
  const imgs = [...slice.matchAll(/<img[^>]+src="([^"]+)"[^>]*>/g)].map(x => x[1]);
  console.log('Images:', imgs);

  // Find titles
  const titles = [...slice.matchAll(/class="elementor-heading-title[^"]*">([^<]+)</g)].map(x => x[1].trim());
  console.log('Titles:', titles);

  // Find paragraphs / excerpts
  const p = [...slice.matchAll(/<p>([^<]+)<\/p>/g)].map(x => x[1].trim());
  console.log('Paragraphs:', p);
}
