import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-Ck7h7WEO.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{n as r,t as i}from"./MarkdownEditor-BuXWjl_9.js";function a({value:e,...t}){let[n,r]=(0,o.useState)(e??``);return(0,s.jsxs)(`div`,{style:{display:`grid`,gap:`var(--sv-space-3)`},children:[(0,s.jsx)(i,{...t,value:n,onChange:r}),(0,s.jsxs)(`details`,{children:[(0,s.jsx)(`summary`,{children:`What the app is given`}),(0,s.jsx)(`pre`,{"aria-label":`The text`,style:{whiteSpace:`pre-wrap`},children:n})]})]})}var o,s,c,l,u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{o=t(),r(),s=n(),c=`## Opening hours

We are open from **nine** to _five_, and by [appointment](https://example.org "Write to us").

- Monday to Friday
- Saturday mornings
    - from October only

1. Ring the bell
2. Show your card

- [x] Print the signs
- [ ] Order the badges

> Bring a coat: the reading room is cool.

| Day      | Opens | Closes |
| :------- | ----: | -----: |
| Weekdays |  9:00 |  17:00 |
| Saturday | 10:00 |  13:00 |

\`\`\`json
{ "closed": ["Sunday"] }
\`\`\`

---

![The reading room](./images/room.png)
`,l=`# A page with markup

Some <mark>marked</mark> words and a footnote.[^1]

<div class="note">
  A note in HTML.
</div>

[^1]: What the footnote says.
`,u=`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22320%22%20height%3D%22120%22%3E%3Crect%20width%3D%22320%22%20height%3D%22120%22%20fill%3D%22%23a1a1aa%22%2F%3E%3Ccircle%20cx%3D%2280%22%20cy%3D%2260%22%20r%3D%2230%22%20fill%3D%22%23fafafa%22%2F%3E%3C%2Fsvg%3E`,d={title:`Components/MarkdownEditor`,component:i,parameters:{layout:`padded`,docs:{description:{component:`A rich view and a Markdown view of one text. A text the rich view cannot hold byte for byte is shown there read only, with the reason. From @sovereignfs/ui/markdown-editor; its packages are optional peers.`}}},args:{"aria-label":`Body`,value:c,imageSrc:e=>e===`./images/room.png`?u:null},render:e=>(0,s.jsx)(a,{...e})},f={},p={args:{value:l}},m={args:{defaultView:`markdown`}},h={args:{value:``}},g={args:{readOnly:!0}},_={args:{imageSrc:void 0}},v=[`Default`,`ReadOnlyWithAReason`,`MarkdownView`,`Empty`,`OnlyRead`,`WithoutImagePreviews`]})))()}y();export{f as Default,h as Empty,m as MarkdownView,g as OnlyRead,p as ReadOnlyWithAReason,_ as WithoutImagePreviews,v as __namedExportsOrder,d as default};