import{B as e,F as t,Gt as n,I as r,J as i,K as a,L as o,M as s,P as c,S as l,V as u,W as d,at as f,dt as p,i as m,l as h,nt as g,ot as ee,p as _,q as v,r as y,rt as b,st as x,t as S,w as C,z as w}from"./index-Dr9oyOXG.js";import{a as T,c as E,i as D,o as O,t as k}from"./datatable-1G873nSK.js";import{n as A,t as j}from"./inputtext-Dg2a3zZG.js";import{t as M}from"./tag-CjwdHo6e.js";import{t as N}from"./toggleswitch-CbTbbn_v.js";import{t as te}from"./lookups-DTvjdg9P.js";import{t as P}from"./_plugin-vue_export-helper-BDNMzG2s.js";var F=C.extend({name:`textarea`,style:`
    .p-textarea {
        font-family: inherit;
        font-feature-settings: inherit;
        font-size: 1rem;
        color: dt('textarea.color');
        background: dt('textarea.background');
        padding-block: dt('textarea.padding.y');
        padding-inline: dt('textarea.padding.x');
        border: 1px solid dt('textarea.border.color');
        transition:
            background dt('textarea.transition.duration'),
            color dt('textarea.transition.duration'),
            border-color dt('textarea.transition.duration'),
            outline-color dt('textarea.transition.duration'),
            box-shadow dt('textarea.transition.duration');
        appearance: none;
        border-radius: dt('textarea.border.radius');
        outline-color: transparent;
        box-shadow: dt('textarea.shadow');
    }

    .p-textarea:enabled:hover {
        border-color: dt('textarea.hover.border.color');
    }

    .p-textarea:enabled:focus {
        border-color: dt('textarea.focus.border.color');
        box-shadow: dt('textarea.focus.ring.shadow');
        outline: dt('textarea.focus.ring.width') dt('textarea.focus.ring.style') dt('textarea.focus.ring.color');
        outline-offset: dt('textarea.focus.ring.offset');
    }

    .p-textarea.p-invalid {
        border-color: dt('textarea.invalid.border.color');
    }

    .p-textarea.p-variant-filled {
        background: dt('textarea.filled.background');
    }

    .p-textarea.p-variant-filled:enabled:hover {
        background: dt('textarea.filled.hover.background');
    }

    .p-textarea.p-variant-filled:enabled:focus {
        background: dt('textarea.filled.focus.background');
    }

    .p-textarea:disabled {
        opacity: 1;
        background: dt('textarea.disabled.background');
        color: dt('textarea.disabled.color');
    }

    .p-textarea::placeholder {
        color: dt('textarea.placeholder.color');
    }

    .p-textarea.p-invalid::placeholder {
        color: dt('textarea.invalid.placeholder.color');
    }

    .p-textarea-fluid {
        width: 100%;
    }

    .p-textarea-resizable {
        overflow: hidden;
        resize: none;
    }

    .p-textarea-sm {
        font-size: dt('textarea.sm.font.size');
        padding-block: dt('textarea.sm.padding.y');
        padding-inline: dt('textarea.sm.padding.x');
    }

    .p-textarea-lg {
        font-size: dt('textarea.lg.font.size');
        padding-block: dt('textarea.lg.padding.y');
        padding-inline: dt('textarea.lg.padding.x');
    }
`,classes:{root:function(e){var t=e.instance,n=e.props;return[`p-textarea p-component`,{"p-filled":t.$filled,"p-textarea-resizable ":n.autoResize,"p-textarea-sm p-inputfield-sm":n.size===`small`,"p-textarea-lg p-inputfield-lg":n.size===`large`,"p-invalid":t.$invalid,"p-variant-filled":t.$variant===`filled`,"p-textarea-fluid":t.$fluid}]}}}),I={name:`BaseTextarea`,extends:A,props:{autoResize:Boolean},style:F,provide:function(){return{$pcTextarea:this,$parentInstance:this}}};function L(e){"@babel/helpers - typeof";return L=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},L(e)}function R(e,t,n){return(t=z(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function z(e){var t=B(e,`string`);return L(t)==`symbol`?t:t+``}function B(e,t){if(L(e)!=`object`||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(L(r)!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}var V={name:`Textarea`,extends:I,inheritAttrs:!1,observer:null,mounted:function(){var e=this;this.autoResize&&(this.observer=new ResizeObserver(function(){requestAnimationFrame(function(){e.resize()})}),this.observer.observe(this.$el))},updated:function(){this.autoResize&&this.resize()},beforeUnmount:function(){this.observer&&this.observer.disconnect()},methods:{resize:function(){if(this.$el.offsetParent){var e=this.$el.style.height,t=parseInt(e)||0,n=this.$el.scrollHeight;t&&n<t?(this.$el.style.height=`auto`,this.$el.style.height=`${this.$el.scrollHeight}px`):(!t||n>t)&&(this.$el.style.height=`${n}px`)}},onInput:function(e){this.autoResize&&this.resize(),this.writeValue(e.target.value,e)}},computed:{attrs:function(){return d(this.ptmi(`root`,{context:{filled:this.$filled,disabled:this.disabled}}),this.formField)},dataP:function(){return n(R({invalid:this.$invalid,fluid:this.$fluid,filled:this.$variant===`filled`},this.size,this.size))}}},H=[`value`,`name`,`disabled`,`aria-invalid`,`data-p`];V.render=function(e,t,n,r,i,a){return v(),o(`textarea`,d({class:e.cx(`root`),value:e.d_value,name:e.name,disabled:e.disabled,"aria-invalid":e.invalid||void 0,"data-p":a.dataP,onInput:t[0]||=function(){return a.onInput&&a.onInput.apply(a,arguments)}},a.attrs),null,16,H)};var U={class:`page`},W={class:`page-header`},G={key:0,class:`toolbar`,style:{margin:`0`}},K={class:`toolbar`},q={class:`nowrap`,style:{display:`flex`,gap:`0.4rem`,"align-items":`center`}},J={class:`grid split-3-1`},Y={class:`card`,style:{padding:`0`}},X={key:0,class:`muted`,style:{"font-size":`0.8rem`}},Z={class:`card`},ne={class:`muted`},re={class:`form-grid`},ie={class:`field`},ae={class:`field`},oe={class:`field full`},se={class:`field full`},Q={class:`field`},ce={style:{"margin-top":`1.25rem`}},le={class:`form-grid`},ue={class:`field full`},de={class:`field full`},$=P(u({__name:`CompetenciesView`,setup(n){let u=S(),d=l(),C=te(),A=ee([]),P=f({q:``,categoryId:null,includeInactive:!1});async function F(){A.value=await y(`/competencies`,{query:{...P,includeInactive:P.includeInactive||void 0}})}a(F),g(P,F);async function I(e,t,n,r){try{await y(e,{method:t,body:n}),d.add({severity:`success`,summary:`Saved`,life:2e3}),r(),await Promise.all([F(),C.refresh()])}catch(e){d.add({severity:`error`,summary:`Could not save`,detail:m(e),life:6e3})}}let L=f({visible:!1,id:null,code:``,name:``,description:``,categoryId:null,isActive:!0});function R(e){Object.assign(L,{visible:!0,id:e?.id??null,code:e?.code??``,name:e?.name??``,description:e?.description??``,categoryId:e?.categoryId??P.categoryId,isActive:e?.isActive??!0})}function z(){let{visible:e,id:t,...n}=L;I(t?`/competencies/${t}`:`/competencies`,t?`PUT`:`POST`,n,()=>L.visible=!1)}let B=f({visible:!1,id:null,name:``,description:``});function H(e){Object.assign(B,{visible:!0,id:e?.id??null,name:e?.name??``,description:e?.description??``})}function $(){let{visible:e,id:t,...n}=B;I(t?`/competencies/categories/${t}`:`/competencies/categories`,t?`PUT`:`POST`,n,()=>B.visible=!1)}return(n,a)=>(v(),o(`div`,U,[c(`div`,W,[a[16]||=c(`div`,null,[c(`h1`,null,`Competency framework`),c(`div`,{class:`sub`},`Competency library, categories and proficiency scale`)],-1),x(u).canEdit?(v(),o(`div`,G,[e(x(_),{label:`Categories`,icon:`pi pi-tags`,severity:`secondary`,onClick:a[0]||=e=>H()}),e(x(_),{label:`New competency`,icon:`pi pi-plus`,onClick:a[1]||=e=>R()})])):r(``,!0)]),c(`div`,K,[e(x(O),null,{default:b(()=>[e(x(T),{class:`pi pi-search`}),e(x(j),{modelValue:P.q,"onUpdate:modelValue":a[2]||=e=>P.q=e,placeholder:`Search code or name`},null,8,[`modelValue`])]),_:1}),e(x(D),{modelValue:P.categoryId,"onUpdate:modelValue":a[3]||=e=>P.categoryId=e,options:x(C).categories.value,"option-label":`name`,"option-value":`id`,placeholder:`All categories`,"show-clear":``,style:{width:`240px`}},null,8,[`modelValue`,`options`]),c(`label`,q,[e(x(N),{modelValue:P.includeInactive,"onUpdate:modelValue":a[4]||=e=>P.includeInactive=e},null,8,[`modelValue`]),a[17]||=w(` Show deactivated`,-1)])]),c(`div`,J,[c(`div`,Y,[e(x(k),{value:A.value,"data-key":`id`,size:`small`},{default:b(()=>[e(x(E),{field:`code`,header:`Code`,sortable:``}),e(x(E),{field:`name`,header:`Competency`,sortable:``},{body:b(({data:e})=>[c(`div`,null,p(e.name),1),e.description?(v(),o(`div`,X,p(e.description),1)):r(``,!0)]),_:1}),e(x(E),{header:`Category`},{body:b(({data:e})=>[w(p(e.category?.name),1)]),_:1}),e(x(E),{header:`Positions`},{body:b(({data:e})=>[w(p(e._count?.positions),1)]),_:1}),e(x(E),{header:`Staff holding`},{body:b(({data:e})=>[w(p(e._count?.staff),1)]),_:1}),e(x(E),{header:`Status`},{body:b(({data:t})=>[e(x(M),{value:t.isActive?`Active`:`Deactivated`,severity:t.isActive?`success`:`secondary`},null,8,[`value`,`severity`])]),_:1}),x(u).canEdit?(v(),t(x(E),{key:0,style:{width:`60px`}},{body:b(({data:t})=>[e(x(_),{icon:`pi pi-pencil`,text:``,rounded:``,size:`small`,"aria-label":`Edit`,onClick:e=>R(t)},null,8,[`onClick`])]),_:1})):r(``,!0)]),_:1},8,[`value`])]),c(`div`,Z,[a[18]||=c(`h2`,null,`Proficiency scale`,-1),(v(!0),o(s,null,i(x(C).levels.value,e=>(v(),o(`div`,{key:e.level,class:`lvl`},[c(`b`,null,p(e.level)+` · `+p(e.name),1),c(`div`,ne,p(e.description),1)]))),128))])]),e(x(h),{visible:L.visible,"onUpdate:visible":a[11]||=e=>L.visible=e,modal:``,header:L.id?`Edit competency`:`New competency`,style:{width:`560px`}},{footer:b(()=>[e(x(_),{label:`Cancel`,text:``,severity:`secondary`,onClick:a[10]||=e=>L.visible=!1}),e(x(_),{label:`Save`,icon:`pi pi-check`,disabled:!L.code||!L.name||!L.categoryId,onClick:z},null,8,[`disabled`])]),default:b(()=>[c(`div`,re,[c(`div`,ie,[a[19]||=c(`label`,null,`Code *`,-1),e(x(j),{modelValue:L.code,"onUpdate:modelValue":a[5]||=e=>L.code=e},null,8,[`modelValue`])]),c(`div`,ae,[a[20]||=c(`label`,null,`Category *`,-1),e(x(D),{modelValue:L.categoryId,"onUpdate:modelValue":a[6]||=e=>L.categoryId=e,options:x(C).categories.value,"option-label":`name`,"option-value":`id`,placeholder:`Select`},null,8,[`modelValue`,`options`])]),c(`div`,oe,[a[21]||=c(`label`,null,`Name *`,-1),e(x(j),{modelValue:L.name,"onUpdate:modelValue":a[7]||=e=>L.name=e},null,8,[`modelValue`])]),c(`div`,se,[a[22]||=c(`label`,null,`Description`,-1),e(x(V),{modelValue:L.description,"onUpdate:modelValue":a[8]||=e=>L.description=e,rows:`3`,"auto-resize":``},null,8,[`modelValue`])]),c(`div`,Q,[a[23]||=c(`label`,null,`Active`,-1),e(x(N),{modelValue:L.isActive,"onUpdate:modelValue":a[9]||=e=>L.isActive=e},null,8,[`modelValue`])])])]),_:1},8,[`visible`,`header`]),e(x(h),{visible:B.visible,"onUpdate:visible":a[15]||=e=>B.visible=e,modal:``,header:`Competency categories`,style:{width:`560px`}},{footer:b(()=>[B.id?(v(),t(x(_),{key:0,label:`New instead`,text:``,severity:`secondary`,onClick:a[14]||=e=>H()})):r(``,!0),e(x(_),{label:`Save category`,icon:`pi pi-check`,disabled:!B.name,onClick:$},null,8,[`disabled`])]),default:b(()=>[e(x(k),{value:x(C).categories.value,"data-key":`id`,size:`small`},{default:b(()=>[e(x(E),{field:`name`,header:`Name`}),e(x(E),{header:`Competencies`},{body:b(({data:e})=>[w(p(e._count?.competencies),1)]),_:1}),e(x(E),{style:{width:`50px`}},{body:b(({data:t})=>[e(x(_),{icon:`pi pi-pencil`,text:``,rounded:``,size:`small`,"aria-label":`Edit`,onClick:e=>H(t)},null,8,[`onClick`])]),_:1})]),_:1},8,[`value`]),c(`h2`,ce,p(B.id?`Edit category`:`Add category`),1),c(`div`,le,[c(`div`,ue,[a[24]||=c(`label`,null,`Name *`,-1),e(x(j),{modelValue:B.name,"onUpdate:modelValue":a[12]||=e=>B.name=e},null,8,[`modelValue`])]),c(`div`,de,[a[25]||=c(`label`,null,`Description`,-1),e(x(j),{modelValue:B.description,"onUpdate:modelValue":a[13]||=e=>B.description=e},null,8,[`modelValue`])])])]),_:1},8,[`visible`])]))}}),[[`__scopeId`,`data-v-ece59521`]]);export{$ as default};