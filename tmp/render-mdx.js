const fs = require('fs');
const path = require('path');
const React = require('react');
const ReactDOMServer = require('react-dom/server');
const ReactMarkdown = require('react-markdown');
const remarkGfm = require('remark-gfm');
const rehypeRaw = require('rehype-raw');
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

  const element = React.createElement(ReactMarkdown, {
    remarkPlugins: [remarkGfm],
    rehypePlugins: [rehypeRaw, [rehypeSanitize, schema]]
  }, content);

  const html = ReactDOMServer.renderToStaticMarkup(element);
  console.log(html);
})();