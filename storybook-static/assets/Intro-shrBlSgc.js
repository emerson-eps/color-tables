import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,a as n,k as r,o as i}from"./blocks-Dv3FTRTr.js";import{t as a}from"./jsx-runtime-tLXMZmm6.js";function o(e){let r={h1:`h1`,h3:`h3`,p:`p`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(n,{title:`Overview`}),`
`,c.jsx(r.h1,{id:`color-legend`,children:`Color Legend`}),`
`,c.jsx(r.h3,{id:``}),`
`,c.jsx(r.h3,{id:`-1`}),`
`,c.jsx(r.h3,{id:`introduction`,children:`Introduction`}),`
`,c.jsx(r.p,{children:`Legends are visible representations of the mapping between colors and data values. The legend in this repo has been build using D3 and can be displayed horizontally or vertically. Currently there are three main component namely continuous, discrete and the color selector component.`}),`
`,c.jsx(r.h3,{id:`continuous-legend-component`,children:`Continuous Legend component`}),`
`,c.jsx(r.p,{children:`The continuous legend consists of a color ramp and a numeric scale indicating color values. The main props for this legend are value range(min and max), colortables(contains point and color) and few other optional parameter.`}),`
`,c.jsx(r.h3,{id:`discrete-legend-component`,children:`Discrete Legend component`}),`
`,c.jsx(r.p,{children:`The discrete legends display a discrete list of elements in the given hierarchy. The main props for this legend are data(discreteData), colortables(contains point and color) and few other optional parameter.`}),`
`,c.jsx(r.h3,{id:`color-selector-component`,children:`Color Selector Component`}),`
`,c.jsx(r.p,{children:`The Color Selector Component(color picker) is a component that allows the user to select the color scale from the pre-defined palette. Clicking on the legend opens the color selector and the user can choose the color scale from the list. Clicking back on the legend, closes the color selector.`}),`
`,c.jsx(r.h3,{id:`color-table-format`,children:`Color Table Format`}),`
`,c.jsx(r.p,{children:`The JSON file used as a supplement to component and describe color tables for visualizing purpose. The json file is array of objects and consist of fields like name(name of the color), discrete and colors(where first value in the array is point and rest 3 values are rgb values).
For example: [0.0, 255, 0, 0] , here for point 0.0, it maps red color(255, 0, 0)`}),`
`,c.jsx(r.p,{children:`Reference: (https://github.com/emerson-eps/color-tables/blob/main/react-app/src/component/color-tables.json).`}),`
`,c.jsx(r.h3,{id:`d3-color-table-format`,children:`D3 Color Table Format`}),`
`,c.jsx(r.p,{children:`The legends are also build using d3 colors along with user defined color table.`}),`
`,c.jsx(r.p,{children:`Reference: https://github.com/emerson-eps/color-tables/blob/main/react-app/src/component/Utils/d3ColorScale.ts`}),`
`,c.jsx(r.h3,{id:`legend-common-function`,children:`Legend Common Function`}),`
`,c.jsx(r.p,{children:`The legendCommonFunction file consist of all the common function used by the legends and it has function for color sampling, interpolation, color mapping and so on.`})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=a(),r(),i()})))()}l();export{s as default};