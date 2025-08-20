import { useState } from 'react';
import './App.css';
import ReactMarkdown from "react-markdown"
import 'bootstrap/dist/css/bootstrap.css';
import remarkGfm from "remark-gfm";

function App() {

  const [markdown, setMarkdown] = useState(`# Hello Markdown!
  Start by editing this field!
- List item 1  
- List item 2  
- [x] Task done  
- [ ] Task not done  

| Table | Example |
|-------|----------|
| Row 1 | Data 1   |
| Row 2 | Data 2   |

~~Strikethrough~~ is supported!
`);

  return (
    <div className="App container py-5">
      <h1 className="text-center mb-5">Markdown Preview</h1>

      <div className="row">
        <div className="col-6">
          <textarea
            className="form-control h-100 markdown-preview"
            style={{ minHeight: "300px" }}
            value={markdown}
            onChange={(e) => setMarkdown(e.target.value)}
          />
      </div>

      <div className="col-6 border p-3 overflow-auto rounded" style={{ minHeight: "300px" }}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          input: ({node, ...props}) => (
            <input {...props} disabled={false} />
          )
        }}
      >
        {markdown}
      </ReactMarkdown>

    
    </div>
  </div>
</div>

  );
}

export default App;
