import{B as e,F as t,G as n,I as r,K as i,L as a,M as o,P as s,S as c,V as l,W as u,Wt as d,at as f,i as p,it as m,l as h,nt as g,ot as _,p as v,q as y,r as b,t as x,tt as S,ut as C,w,z as T}from"./index-CIQq5XW3.js";import{a as E,c as D,i as O,o as k,t as A}from"./datatable-vDAdZ1CU.js";import{n as j,t as M}from"./inputtext-DcX33RVM.js";import{t as N}from"./tag-CKMYM-bv.js";import{t as P}from"./toggleswitch-C_evmVEZ.js";import{t as ee}from"./lookups-De3pVhv8.js";import{t as F}from"./_plugin-vue_export-helper-BDNMzG2s.js";var I=w.extend({name:`textarea`,style:`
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
`,classes:{root:function(e){var t=e.instance,n=e.props;return[`p-textarea p-component`,{"p-filled":t.$filled,"p-textarea-resizable ":n.autoResize,"p-textarea-sm p-inputfield-sm":n.size===`small`,"p-textarea-lg p-inputfield-lg":n.size===`large`,"p-invalid":t.$invalid,"p-variant-filled":t.$variant===`filled`,"p-textarea-fluid":t.$fluid}]}}}),L={name:`BaseTextarea`,extends:j,props:{autoResize:Boolean},style:I,provide:function(){return{$pcTextarea:this,$parentInstance:this}}};function R(e){"@babel/helpers - typeof";return R=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},R(e)}function z(e,t,n){return(t=B(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function B(e){var t=V(e,`string`);return R(t)==`symbol`?t:t+``}function V(e,t){if(R(e)!=`object`||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(R(r)!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}var H={name:`Textarea`,extends:L,inheritAttrs:!1,observer:null,mounted:function(){var e=this;this.autoResize&&(this.observer=new ResizeObserver(function(){requestAnimationFrame(function(){e.resize()})}),this.observer.observe(this.$el))},updated:function(){this.autoResize&&this.resize()},beforeUnmount:function(){this.observer&&this.observer.disconnect()},methods:{resize:function(){if(this.$el.offsetParent){var e=this.$el.style.height,t=parseInt(e)||0,n=this.$el.scrollHeight;t&&n<t?(this.$el.style.height=`auto`,this.$el.style.height=`${this.$el.scrollHeight}px`):(!t||n>t)&&(this.$el.style.height=`${n}px`)}},onInput:function(e){this.autoResize&&this.resize(),this.writeValue(e.target.value,e)}},computed:{attrs:function(){return u(this.ptmi(`root`,{context:{filled:this.$filled,disabled:this.disabled}}),this.formField)},dataP:function(){return d(z({invalid:this.$invalid,fluid:this.$fluid,filled:this.$variant===`filled`},this.size,this.size))}}},U=[`value`,`name`,`disabled`,`aria-invalid`,`data-p`];H.render=function(e,t,n,r,o,s){return i(),a(`textarea`,u({class:e.cx(`root`),value:e.d_value,name:e.name,disabled:e.disabled,"aria-invalid":e.invalid||void 0,"data-p":s.dataP,onInput:t[0]||=function(){return s.onInput&&s.onInput.apply(s,arguments)}},s.attrs),null,16,U)};var W={class:`page`},G={class:`page-header`},K={key:0,class:`toolbar`,style:{margin:`0`}},q={class:`toolbar`},J={class:`nowrap`,style:{display:`flex`,gap:`0.4rem`,"align-items":`center`}},Y={class:`grid`,style:{"grid-template-columns":`3fr 1fr`,"align-items":`start`}},X={class:`card`,style:{padding:`0`}},Z={key:0,class:`muted`,style:{"font-size":`0.8rem`}},Q={class:`card`},te={class:`muted`},ne={class:`form-grid`},re={class:`field`},ie={class:`field`},ae={class:`field full`},oe={class:`field full`},se={class:`field`},ce={style:{"margin-top":`1.25rem`}},le={class:`form-grid`},ue={class:`field full`},de={class:`field full`},$=F(l({__name:`CompetenciesView`,setup(l){let u=x(),d=c(),w=ee(),j=f([]),F=m({q:``,categoryId:null,includeInactive:!1});async function I(){j.value=await b(`/competencies`,{query:{...F,includeInactive:F.includeInactive||void 0}})}n(I),S(F,I);async function L(e,t,n,r){try{await b(e,{method:t,body:n}),d.add({severity:`success`,summary:`Saved`,life:2e3}),r(),await Promise.all([I(),w.refresh()])}catch(e){d.add({severity:`error`,summary:`Could not save`,detail:p(e),life:6e3})}}let R=m({visible:!1,id:null,code:``,name:``,description:``,categoryId:null,isActive:!0});function z(e){Object.assign(R,{visible:!0,id:e?.id??null,code:e?.code??``,name:e?.name??``,description:e?.description??``,categoryId:e?.categoryId??F.categoryId,isActive:e?.isActive??!0})}function B(){let{visible:e,id:t,...n}=R;L(t?`/competencies/${t}`:`/competencies`,t?`PUT`:`POST`,n,()=>R.visible=!1)}let V=m({visible:!1,id:null,name:``,description:``});function U(e){Object.assign(V,{visible:!0,id:e?.id??null,name:e?.name??``,description:e?.description??``})}function $(){let{visible:e,id:t,...n}=V;L(t?`/competencies/categories/${t}`:`/competencies/categories`,t?`PUT`:`POST`,n,()=>V.visible=!1)}return(n,c)=>(i(),a(`div`,W,[s(`div`,G,[c[16]||=s(`div`,null,[s(`h1`,null,`Competency framework`),s(`div`,{class:`sub`},`Competency library, categories and proficiency scale`)],-1),_(u).canEdit?(i(),a(`div`,K,[e(_(v),{label:`Categories`,icon:`pi pi-tags`,severity:`secondary`,onClick:c[0]||=e=>U()}),e(_(v),{label:`New competency`,icon:`pi pi-plus`,onClick:c[1]||=e=>z()})])):r(``,!0)]),s(`div`,q,[e(_(k),null,{default:g(()=>[e(_(E),{class:`pi pi-search`}),e(_(M),{modelValue:F.q,"onUpdate:modelValue":c[2]||=e=>F.q=e,placeholder:`Search code or name`},null,8,[`modelValue`])]),_:1}),e(_(O),{modelValue:F.categoryId,"onUpdate:modelValue":c[3]||=e=>F.categoryId=e,options:_(w).categories.value,"option-label":`name`,"option-value":`id`,placeholder:`All categories`,"show-clear":``,style:{width:`240px`}},null,8,[`modelValue`,`options`]),s(`label`,J,[e(_(P),{modelValue:F.includeInactive,"onUpdate:modelValue":c[4]||=e=>F.includeInactive=e},null,8,[`modelValue`]),c[17]||=T(` Show deactivated`,-1)])]),s(`div`,Y,[s(`div`,X,[e(_(A),{value:j.value,"data-key":`id`,size:`small`},{default:g(()=>[e(_(D),{field:`code`,header:`Code`,sortable:``}),e(_(D),{field:`name`,header:`Competency`,sortable:``},{body:g(({data:e})=>[s(`div`,null,C(e.name),1),e.description?(i(),a(`div`,Z,C(e.description),1)):r(``,!0)]),_:1}),e(_(D),{header:`Category`},{body:g(({data:e})=>[T(C(e.category?.name),1)]),_:1}),e(_(D),{header:`Positions`},{body:g(({data:e})=>[T(C(e._count?.positions),1)]),_:1}),e(_(D),{header:`Staff holding`},{body:g(({data:e})=>[T(C(e._count?.staff),1)]),_:1}),e(_(D),{header:`Status`},{body:g(({data:t})=>[e(_(N),{value:t.isActive?`Active`:`Deactivated`,severity:t.isActive?`success`:`secondary`},null,8,[`value`,`severity`])]),_:1}),_(u).canEdit?(i(),t(_(D),{key:0,style:{width:`60px`}},{body:g(({data:t})=>[e(_(v),{icon:`pi pi-pencil`,text:``,rounded:``,size:`small`,"aria-label":`Edit`,onClick:e=>z(t)},null,8,[`onClick`])]),_:1})):r(``,!0)]),_:1},8,[`value`])]),s(`div`,Q,[c[18]||=s(`h2`,null,`Proficiency scale`,-1),(i(!0),a(o,null,y(_(w).levels.value,e=>(i(),a(`div`,{key:e.level,class:`lvl`},[s(`b`,null,C(e.level)+` · `+C(e.name),1),s(`div`,te,C(e.description),1)]))),128))])]),e(_(h),{visible:R.visible,"onUpdate:visible":c[11]||=e=>R.visible=e,modal:``,header:R.id?`Edit competency`:`New competency`,style:{width:`560px`}},{footer:g(()=>[e(_(v),{label:`Cancel`,text:``,severity:`secondary`,onClick:c[10]||=e=>R.visible=!1}),e(_(v),{label:`Save`,icon:`pi pi-check`,disabled:!R.code||!R.name||!R.categoryId,onClick:B},null,8,[`disabled`])]),default:g(()=>[s(`div`,ne,[s(`div`,re,[c[19]||=s(`label`,null,`Code *`,-1),e(_(M),{modelValue:R.code,"onUpdate:modelValue":c[5]||=e=>R.code=e},null,8,[`modelValue`])]),s(`div`,ie,[c[20]||=s(`label`,null,`Category *`,-1),e(_(O),{modelValue:R.categoryId,"onUpdate:modelValue":c[6]||=e=>R.categoryId=e,options:_(w).categories.value,"option-label":`name`,"option-value":`id`,placeholder:`Select`},null,8,[`modelValue`,`options`])]),s(`div`,ae,[c[21]||=s(`label`,null,`Name *`,-1),e(_(M),{modelValue:R.name,"onUpdate:modelValue":c[7]||=e=>R.name=e},null,8,[`modelValue`])]),s(`div`,oe,[c[22]||=s(`label`,null,`Description`,-1),e(_(H),{modelValue:R.description,"onUpdate:modelValue":c[8]||=e=>R.description=e,rows:`3`,"auto-resize":``},null,8,[`modelValue`])]),s(`div`,se,[c[23]||=s(`label`,null,`Active`,-1),e(_(P),{modelValue:R.isActive,"onUpdate:modelValue":c[9]||=e=>R.isActive=e},null,8,[`modelValue`])])])]),_:1},8,[`visible`,`header`]),e(_(h),{visible:V.visible,"onUpdate:visible":c[15]||=e=>V.visible=e,modal:``,header:`Competency categories`,style:{width:`560px`}},{footer:g(()=>[V.id?(i(),t(_(v),{key:0,label:`New instead`,text:``,severity:`secondary`,onClick:c[14]||=e=>U()})):r(``,!0),e(_(v),{label:`Save category`,icon:`pi pi-check`,disabled:!V.name,onClick:$},null,8,[`disabled`])]),default:g(()=>[e(_(A),{value:_(w).categories.value,"data-key":`id`,size:`small`},{default:g(()=>[e(_(D),{field:`name`,header:`Name`}),e(_(D),{header:`Competencies`},{body:g(({data:e})=>[T(C(e._count?.competencies),1)]),_:1}),e(_(D),{style:{width:`50px`}},{body:g(({data:t})=>[e(_(v),{icon:`pi pi-pencil`,text:``,rounded:``,size:`small`,"aria-label":`Edit`,onClick:e=>U(t)},null,8,[`onClick`])]),_:1})]),_:1},8,[`value`]),s(`h2`,ce,C(V.id?`Edit category`:`Add category`),1),s(`div`,le,[s(`div`,ue,[c[24]||=s(`label`,null,`Name *`,-1),e(_(M),{modelValue:V.name,"onUpdate:modelValue":c[12]||=e=>V.name=e},null,8,[`modelValue`])]),s(`div`,de,[c[25]||=s(`label`,null,`Description`,-1),e(_(M),{modelValue:V.description,"onUpdate:modelValue":c[13]||=e=>V.description=e},null,8,[`modelValue`])])])]),_:1},8,[`visible`])]))}}),[[`__scopeId`,`data-v-e72b312b`]]);export{$ as default};