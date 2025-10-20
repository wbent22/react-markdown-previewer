import React, { useState } from 'react';
import { marked } from 'marked'
import logo from './logo.svg';
import './App.css';
import userEvent from '@testing-library/user-event';

marked.setOptions({
  breaks: true,
});

const App = () => {
  const [markdown, setMarkdown] = useState( `# Welcome to my Markdown Previewer!

## This is a subheader

You can include [links](https://www.example.com), and here's some inline code: \`<div></div>\`.

\`\`\`js
// This is a code block:
function greet(name) {
  return \`Hello, \${name}!\`;
}
\`\`\`

- This is a list item
- Here's another one

> This is a blockquote — great for inspirational text!

**This text is bold**, and below is an image:

![Markdown Logo](https://upload.wikimedia.org/wikipedia/commons/4/48/Markdown-mark.svg)
`)
  return (
    <div className="App">
      <main>
        <section>
          <textarea id="editor" value={markdown} onChange={(e) => setMarkdown(e.target.value)}>

          </textarea>
        </section>
        <article id="preview" dangerouslySetInnerHTML={{ __html: marked(markdown) }}>
          
        </article>
      </main>
    </div>
  );
}

export default App;
