import Editor from '@monaco-editor/react'
export default function SASCodeEditor({code,setCode}:{code:string,setCode:(v:string)=>void}){return <Editor height="420px" language="plaintext" theme="vs-dark" value={code} onChange={v=>setCode(v??'')} options={{minimap:{enabled:false},wordWrap:'on',fontSize:13,automaticLayout:true}}/>}
