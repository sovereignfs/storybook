import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-B6p5eFh0.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{n as r,t as i}from"./FormField-Dwzo18zj.js";import{n as a,t as o}from"./SourceEditor-CrZSjBVs.js";var s,c,l,u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{s=t(),r(),a(),c=n(),l=`---
title: Launch notes
tags: [planning, launch]
---

# Launch notes

Draft the **announcement** and check the [links](https://example.org "Links") before publishing.
A long line wraps where the field ends, and the colours wrap with it, so that what a person reads and what they type stay together.

- [x] Write it
- [ ] Read it again

> Quoted, with \`code\` and an image ![A chart](./chart.png).

\`\`\`ts
const published = false; // not yet
\`\`\`

| Day     | Task    |
| ------- | ------- |
| Monday  | Draft   |
`,u=`import { Callout } from '../components/Callout.astro';
export const year = 2026;

# Components in the text

<Callout type="note" title="Written as text">
  The total for {year} is {total.toFixed(2)}.
</Callout>

{/* A comment that is not shown. */}
`,d={title:`Components/SourceEditor`,component:o,parameters:{layout:`padded`,docs:{description:{component:`Plain text with Markdown or MDX colours: a textarea over a coloured copy, so editing is the browser’s own. Every line keeps its own line break. Tab leaves the field; Ctrl or Cmd with ] and [ indents and outdents; Enter goes on with a list or a quote.`}}},args:{defaultValue:l,"aria-label":`Body`}},f={},p={args:{defaultValue:u,language:`mdx`,lineNumbers:!0}},m={render:()=>(0,c.jsx)(i,{label:`Raw frontmatter`,hint:`Saved exactly as typed.`,error:`Line 2: expected a value.`,children:e=>(0,c.jsx)(o,{...e,invalid:!0,rows:4,defaultValue:`---
title:
---
`})})},h={args:{readOnly:!0,rows:6}},g={render:function(){let[e,t]=(0,s.useState)(`- one\r
- two\r
`);return(0,c.jsxs)(`div`,{style:{display:`grid`,gap:`var(--sv-space-3)`},children:[(0,c.jsx)(o,{"aria-label":`List`,rows:4,value:e,onChange:t}),(0,c.jsx)(`pre`,{"aria-label":`What the app is given`,style:{whiteSpace:`pre-wrap`},children:JSON.stringify(e)})]})}},_={args:{defaultValue:l.repeat(20),highlightLimit:2e3}},v=[`Default`,`Mdx`,`InAForm`,`ReadOnly`,`Controlled`,`LongText`]})))()}y();export{g as Controlled,f as Default,m as InAForm,_ as LongText,p as Mdx,h as ReadOnly,v as __namedExportsOrder,d as default};