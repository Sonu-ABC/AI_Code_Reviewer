import { useState ,useEffect} from 'react'
import axios from 'axios';
import "prismjs/themes/prism-tomorrow.css"
import ReactSimpleCodeEditor from "react-simple-code-editor";
const Editor = ReactSimpleCodeEditor.default || ReactSimpleCodeEditor;
import prism from "prismjs";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css"
import Markdown from "react-markdown";


import './App.css'

function App() {
  const [code,setCode]=useState(`function sum(){
    return 1+1;}`)

  const [review, setReview]=useState(``);

  useEffect(() => {
    prism.highlightAll();
  },[] );

  async function reviewCode() {
    const response = await axios.post(`${import.meta.env.VITE_API_URL}/ai/get-review`, { code });
    setReview(response.data);
    console.log(response.data);
  }

  return (
    <>
    <main>
      <div className="left">
        <div className="code">


        <Editor
          value={code}
          onValueChange={code => setCode(code)}
          highlight={code => prism.highlight(code, prism.languages.javascript, 'javascript')}
          padding={10}
          style={{
            fontFamily: 'Fira code, monospace',
            fontSize: 16,
            minHeight: "100%",
            width: "100%",
            borderRadius: "5px",
            
          }}
        />
          <div 
          onClick={reviewCode}
          className="review">Review</div>
        </div>
        
      </div>
      <div className="right" style={{
        color:"white"
      }}>
        
        <Markdown rehypePlugins={[rehypeHighlight]}>
          {review}
        </Markdown>
        
      </div>
    </main>
    </>
  )
}

export default App
