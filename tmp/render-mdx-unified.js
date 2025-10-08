const fs = require('fs');
const path = require('path');
const { unified } = require('unified');
const remarkParse = require('remark-parse');
const remarkGfm = require('remark-gfm');
const remarkRehype = require('remark-rehype');
const rehypeRaw = require('rehype-raw');
const rehypeStringify = require('rehype-stringify');
const rehypeSanitize = require('rehype-sanitize');
const { defaultSchema } = rehypeSanitize;

(async function(){
  const postsDir = path.join(process.cwd(), 'app', 'about', 'blog', 'posts');
  const file = path.join(postsDir, 'reflexology-vs-acupuncture.mdx');
  const raw = fs.readFileSync(file, 'utf8');
  // strip frontmatter
  const content = raw.replace(/^---[\s\S]*?---\s*/, '');

  const schema = {
    ...defaultSchema,
    attributes: {
      ...((defaultSchema && defaultSchema.attributes) || {}),
      '*': [
        ...(((defaultSchema && defaultSchema.attributes && defaultSchema.attributes['*']) || [])),
        'class',
        'className'
      ]
    }
  };

  const processor = unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeRaw)
    .use(rehypeSanitize, schema)
    .use(rehypeStringify);

  const fileHtml = await processor.process(content);
  const html = String(fileHtml);
  fs.writeFileSync(path.join(process.cwd(), 'tmp', 'rendered-unified.html'), html);
  console.log('Wrote tmp/rendered-unified.html');
})();