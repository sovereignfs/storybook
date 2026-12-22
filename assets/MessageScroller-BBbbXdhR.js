import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-BByblYp-.js";import{n,t as r}from"./cn-CRapKfbA.js";import{r as i}from"./focus-CaK5s-fc.js";import{t as a}from"./jsx-runtime-MKhVqBIO.js";import{n as o,t as s}from"./scrollbar-Bac7XBWL.js";function c({children:e,className:t}){let n=(0,l.useRef)(null),i=(0,l.useRef)(!0),[a,s]=(0,l.useState)(!1);(0,l.useEffect)(()=>{let e=n.current;e&&(i.current?(e.scrollTop=e.scrollHeight,s(!1)):s(!0))},[e]);function c(e){let t=e.currentTarget,n=t.scrollHeight-t.scrollTop-t.clientHeight;i.current=n<d,i.current&&s(!1)}function f(){let e=n.current;e&&(e.scrollTo({top:e.scrollHeight,behavior:`smooth`}),i.current=!0,s(!1))}return(0,u.jsxs)(`div`,{"data-slot":`message-scroller`,className:r(`ui:relative ui:h-full ui:min-h-0`,t),children:[(0,u.jsxs)(`div`,{"data-slot":`message-list`,className:r(`ui:flex ui:h-full ui:flex-col ui:gap-3 ui:overflow-y-auto ui:overscroll-contain ui:p-3`,o),ref:n,onScroll:c,children:[(0,u.jsx)(`div`,{className:`ui:min-h-0 ui:flex-[1_0_0%]`,"aria-hidden":`true`}),e]}),a&&(0,u.jsx)(`button`,{type:`button`,className:r(`ui:focus-visible:outline-2 ui:focus-visible:outline-offset-2 ui:focus-visible:outline-ring`,`ui:absolute ui:bottom-3 ui:left-1/2 ui:min-h-control-sm ui:cursor-pointer ui:rounded-full ui:border ui:border-border ui:bg-card ui:px-3`,`ui:font-sans ui:text-caption ui:font-medium ui:whitespace-nowrap ui:text-foreground ui:hover:bg-accent`,`ui:[transform:translateX(-50%)] ui:[box-shadow:var(--sv-shadow-popover)]`),onClick:f,children:`New messages ↓`})]})}var l,u,d;function f(){return(f=e((()=>{l=t(),n(),i(),s(),u=a(),d=80,c.__docgenInfo={description:`MessageScroller — auto-scrolling chat container.

Scrolls to the newest message automatically, but only while the user is
already near the bottom. If they've scrolled up to read history, new
content does not yank them back down — a "New messages" button appears
instead, matching the pattern every chat product (Slack, Discord,
ChatGPT) already uses.

A short conversation is bottom-anchored, not left floating at the top of
the container with empty space below it — a leading flex-grow spacer
absorbs the leftover space and collapses to nothing once messages
overflow. Deliberately not \`justify-content: flex-end\` on the scroll
container itself: Chromium miscomputes \`scrollHeight\` as equal to
\`clientHeight\` for an overflowing flex-end-packed column, which makes the
container look fully scrolled to the bottom and permanently hides the
start of a long conversation (confirmed live before choosing this
approach). The spacer keeps \`justify-content\` at its default, so overflow
scrolling is unaffected.`,methods:[],displayName:`MessageScroller`,props:{children:{required:!0,tsType:{name:`ReactNode`},description:``},className:{required:!1,tsType:{name:`string`},description:``}}}})))()}export{f as n,c as t};