const fs = require('fs');
const path = require('path');
const React = require('react');
const ReactDOMServer = require('react-dom/server');
const ReactMarkdown = require('react-markdown');
const remarkGfm = require('remark-gfm');
const rehypeRaw = require('rehype-raw');
const rehypeSanitize = require('rehype-sanitize');
const { defaultSchema } = require('rehype-sanitize');

(async function() {
  const file = path.join(process.cwd(), 'app', 'about', 'blog', 'posts', 'reflexology-vs-acupuncture.mdx');
  const md = fs.readFileSync(file, 'utf8');

  // strip frontmatter
  const content = md.replace(/^---[\s\S]*?---\n/, '');

  const element = React.createElement(ReactMarkdown, {
    remarkPlugins: [remarkGfm],
    rehypePlugins: [
      rehypeRaw,
      [rehypeSanitize, {
        ...defaultSchema,
        attributes: {
          ...((defaultSchema && defaultSchema.attributes) || {}),
          '*': [
            ...(((defaultSchema && defaultSchema.attributes && defaultSchema.attributes['*']) || [])),
            'className',
            'class'
          ]
        }
      }]
    ],
    components: {
      ul: ({ node, children, ...props }) => React.createElement('ul', { className: 'key-takeaways', ...props }, children)
    }
  }, content);

  const html = ReactDOMServer.renderToStaticMarkup(element);
  console.log(html);
})();
