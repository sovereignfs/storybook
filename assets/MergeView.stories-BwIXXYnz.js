import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-BByblYp-.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{n as r,t as i}from"./MergeView-DNqo9DeB.js";var a,o,s,c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{a=t(),r(),o=n(),s=`# Opening hours

We are open from nine to five.

## Where to find us

The old library, second floor.
Ring the bell twice.

Bring your card.
`,c=s.replace(`nine to five`,`nine to six`).replace(`Bring your card.`,`Bring your library card.`),l=s.replace(`nine to five`,`ten to five`).replace(`second floor`,`first floor`),u={title:`Components/MergeView`,component:i,parameters:{layout:`padded`,docs:{description:{component:`A three-way merge of text for a person to resolve. Changes one side made are applied and marked; each conflict waits for a choice, and the app is given the text once none is open.`}}},args:{base:s,ours:c,theirs:l}},d={},f={args:{defaultChoices:[{text:`We are open from nine to six.
`}]}},p={args:{theirs:s.replace(`second floor`,`first floor`)}},m={render:function(e){let[t,n]=(0,a.useState)();return(0,o.jsxs)(`div`,{style:{display:`grid`,gap:`var(--sv-space-4)`},children:[(0,o.jsx)(i,{...e,onResult:n,labels:{ours:`your draft`,theirs:`the branch`}}),(0,o.jsx)(`pre`,{"aria-label":`Merged text`,style:{whiteSpace:`pre-wrap`},children:t?.text??`${t?.open??0} open`})]})}},h=[`Default`,`Resolved`,`NoConflicts`,`WhatTheAppIsGiven`]})))()}g();export{d as Default,p as NoConflicts,f as Resolved,m as WhatTheAppIsGiven,h as __namedExportsOrder,u as default};