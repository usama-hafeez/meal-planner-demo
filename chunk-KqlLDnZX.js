import{$ as Lh,$r as wy,$t as WE,A as Go,An as ae,Bn as br,Br as sh,Ct as Qc,Dr as nh,Dt as RD,Et as Qp,Fn as au,Hn as cI,I as Hp,In as b,Ln as b1,Lr as ry,M as HE,Mt as S,Rr as se,Rt as T1,Sn as Zp,Tr as mw,Ur as tn$1,Ut as Tw,V as Ih,Vt as Ti,Wt as Ue,X as Kp,Xn as di,Xr as w1,Xt as Vi,Yn as dh,Z as LD,_ as Dw,a as AD,b as Eh,bt as Q,cn as Xg,cr as gD,dn as Ya,dr as hD,fn as Yc,ft as OD,g as Dh,gn as Yp,hn as Yn,hr as j,ir as fh,j as Gu,lr as gr,mr as iw,n as $E,o as Ae,on as Xc,pr as ih,pt as Og,qn as dD,r as $p,rr as fD,s as Ar,ti as xD,tn as We,vn as Zc}from"./chunk-CXsIkxbx.js";import{A as mo,E as cc,I as e,N as wi,j as uc,k as ht,y as Hr}from"./main-TKDBU6XE.js";import{i as at}from"./chunk-20umGqSX.js";import{n as Z,t as J}from"./chunk-C4BK4hvk.js";import{s as z}from"./chunk-Bap9Ycqn.js";import{a as k,s,t as H}from"./chunk-D9ZOkAjR.js";import{E as Vt,V as nn$1,l as Hi,r as Ca,s as Ft}from"./chunk-DFffWYEY.js";import"./chunk-CgIpg7LH.js";import{n as at$1}from"./chunk-Bv93wpsS.js";import{t as S$1}from"./chunk-eLTAkVsx.js";import"./chunk-DqGvTgm8.js";import{a as at$2,c as st,o as ii,r as Jt,s as mt,t as $t}from"./chunk-Dh8lpLh9.js";var $=new S(`CdkAccordion`);var Xe=(()=>{class n{_stateChanges=new Q;_openCloseAllActions=new Q;id=b(Ft).getId(`cdk-accordion-`);multi=!1;openAll(){this.multi&&this._openCloseAllActions.next(!0)}closeAll(){this._openCloseAllActions.next(!1)}ngOnChanges(e){this._stateChanges.next(e)}ngOnDestroy(){this._stateChanges.complete(),this._openCloseAllActions.complete()}static ɵfac=function(t){return new(t||n)};static ɵdir=WE({type:n,selectors:[[`cdk-accordion`],[``,`cdkAccordion`,``]],inputs:{multi:[2,`multi`,`multi`,T1]},exportAs:[`cdkAccordion`],features:[mw([{provide:$,useExisting:n}]),ry]})}return n})();var Ge=(()=>{class n{accordion=b($,{optional:!0,skipSelf:!0});_changeDetectorRef=b(w1);_expansionDispatcher=b(S$1);_openCloseAllSubscription=j.EMPTY;closed=new We;opened=new We;destroyed=new We;expandedChange=new We;id=b(Ft).getId(`cdk-accordion-child-`);get expanded(){return this._expanded}set expanded(e){if(this._expanded!==e){if(this._expanded=e,this.expandedChange.emit(e),e){this.opened.emit();let t=this.accordion?this.accordion.id:this.id;this._expansionDispatcher.notify(this.id,t)}else this.closed.emit();this._changeDetectorRef.markForCheck()}}_expanded=!1;get disabled(){return this._disabled()}set disabled(e){this._disabled.set(e)}_disabled=Go(!1);_removeUniqueSelectionListener=()=>{};ngOnInit(){this._removeUniqueSelectionListener=this._expansionDispatcher.listen((e,t)=>{this.accordion&&!this.accordion.multi&&this.accordion.id===t&&this.id!==e&&(this.expanded=!1)}),this.accordion&&(this._openCloseAllSubscription=this._subscribeToOpenCloseAllActions())}ngOnDestroy(){this.opened.complete(),this.closed.complete(),this.destroyed.emit(),this.destroyed.complete(),this._removeUniqueSelectionListener(),this._openCloseAllSubscription.unsubscribe()}toggle(){this.disabled||(this.expanded=!this.expanded)}close(){this.disabled||(this.expanded=!1)}open(){this.disabled||(this.expanded=!0)}_subscribeToOpenCloseAllActions(){return this.accordion._openCloseAllActions.subscribe(e=>{this.disabled||(this.expanded=e)})}static ɵfac=function(t){return new(t||n)};static ɵdir=WE({type:n,selectors:[[`cdk-accordion-item`],[``,`cdkAccordionItem`,``]],inputs:{expanded:[2,`expanded`,`expanded`,T1],disabled:[2,`disabled`,`disabled`,T1]},outputs:{closed:`closed`,opened:`opened`,destroyed:`destroyed`,expandedChange:`expandedChange`},exportAs:[`cdkAccordionItem`],features:[mw([{provide:$,useValue:void 0}])]})}return n})();var Ye=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵmod=$E({type:n});static ɵinj=au({})}return n})();var pn=[`body`];var cn=[`bodyWrapper`];var mn=[[[`mat-expansion-panel-header`]],`*`,[[`mat-action-row`]]];var hn=[`mat-expansion-panel-header`,`*`,`mat-action-row`];function gn(n,r){}var un=[[[`mat-panel-title`]],[[`mat-panel-description`]],`*`];var xn=[`mat-panel-title`,`mat-panel-description`,`*`];function fn(n,r){n&1&&(Zc(0,`span`,1),Gu(),Zc(1,`svg`,2),Kp(2,`path`,3),Yc()())}var X=new S(`MAT_ACCORDION`);var Je=new S(`MAT_EXPANSION_PANEL`);var _n=(()=>{class n{_template=b(br);_expansionPanel=b(Je,{optional:!0});static ɵfac=function(t){return new(t||n)};static ɵdir=WE({type:n,selectors:[[`ng-template`,`matExpansionPanelContent`,``]]})}return n})();var en=new S(`MAT_EXPANSION_PANEL_DEFAULT_OPTIONS`);var G=(()=>{class n extends Ge{_viewContainerRef=b(Vi);_animationsDisabled=at();_document=b(gr);_ngZone=b(Ae);_elementRef=b(Ar);_renderer=b(Ya);_cleanupTransitionEnd;get hideToggle(){return this._hideToggle||this.accordion&&this.accordion.hideToggle}set hideToggle(e){this._hideToggle=e}_hideToggle=!1;get togglePosition(){return this._togglePosition||this.accordion&&this.accordion.togglePosition}set togglePosition(e){this._togglePosition=e}_togglePosition;afterExpand=new We;afterCollapse=new We;_inputChanges=new Q;accordion=b(X,{optional:!0,skipSelf:!0});_lazyContent;_body;_bodyWrapper;_portal;_headerId=b(Ft).getId(`mat-expansion-panel-header-`);constructor(){super();let e=b(en,{optional:!0});this._expansionDispatcher=b(S$1),e&&(this.hideToggle=e.hideToggle)}_hasSpacing(){return this.accordion?this.expanded&&this.accordion.displayMode==="default":!1}_getExpandedState(){return this.expanded?`expanded`:`collapsed`}toggle(){this.expanded=!this.expanded}close(){this.expanded=!1}open(){this.expanded=!0}ngAfterContentInit(){this._lazyContent&&this._lazyContent._expansionPanel===this&&this.opened.pipe(Xg(null),Yn(()=>this.expanded&&!this._portal),tn$1(1)).subscribe(()=>{this._portal=new s(this._lazyContent._template,this._viewContainerRef)}),this._setupAnimationEvents()}ngOnChanges(e){this._inputChanges.next(e)}ngOnDestroy(){super.ngOnDestroy(),this._cleanupTransitionEnd?.(),this._inputChanges.complete()}_containsFocus(){if(this._body){let e=this._document.activeElement,t=this._body.nativeElement;return e===t||t.contains(e)}return!1}_transitionEndListener=({target:e,propertyName:t})=>{e===this._bodyWrapper?.nativeElement&&t===`grid-template-rows`&&this._ngZone.run(()=>{this.expanded?this.afterExpand.emit():this.afterCollapse.emit()})};_setupAnimationEvents(){this._ngZone.runOutsideAngular(()=>{this._animationsDisabled?(this.opened.subscribe(()=>this._ngZone.run(()=>this.afterExpand.emit())),this.closed.subscribe(()=>this._ngZone.run(()=>this.afterCollapse.emit()))):setTimeout(()=>{let e=this._elementRef.nativeElement;this._cleanupTransitionEnd=this._renderer.listen(e,`transitionend`,this._transitionEndListener),e.classList.add(`mat-expansion-panel-animations-enabled`)},200)})}static ɵfac=function(t){return new(t||n)};static ɵcmp=HE({type:n,selectors:[[`mat-expansion-panel`]],contentQueries:function(t,i,c){if(t&1&&ih(c,_n,5),t&2){let p;OD(p=LD())&&(i._lazyContent=p.first)}},viewQuery:function(t,i){if(t&1&&sh(pn,5)(cn,5),t&2){let c;OD(c=LD())&&(i._body=c.first),OD(c=LD())&&(i._bodyWrapper=c.first)}},hostAttrs:[1,`mat-expansion-panel`],hostVars:4,hostBindings:function(t,i){t&2&&fh(`mat-expanded`,i.expanded)(`mat-expansion-panel-spacing`,i._hasSpacing())},inputs:{hideToggle:[2,`hideToggle`,`hideToggle`,T1],togglePosition:`togglePosition`},outputs:{afterExpand:`afterExpand`,afterCollapse:`afterCollapse`},exportAs:[`matExpansionPanel`],features:[mw([{provide:X,useValue:void 0},{provide:Je,useExisting:n}]),Hp,ry],ngContentSelectors:hn,decls:9,vars:4,consts:[[`bodyWrapper`,``],[`body`,``],[1,`mat-expansion-panel-content-wrapper`],[`role`,`region`,1,`mat-expansion-panel-content`,3,`id`],[1,`mat-expansion-panel-body`],[3,`cdkPortalOutlet`]],template:function(t,i){t&1&&(AD(mn),RD(0),Ti(1,`div`,2,0)(3,`div`,3,1)(5,`div`,4),RD(6,1),$p(7,gn,0,0,`ng-template`,5),Qc(),RD(8,2),Qc()()),t&2&&(cI(),Qp(`inert`,i.expanded?null:``),cI(2),Zp(`id`,i.id),Qp(`aria-labelledby`,i._headerId),cI(4),Zp(`cdkPortalOutlet`,i._portal))},dependencies:[k],styles:[`.mat-expansion-panel {
  box-sizing: content-box;
  display: block;
  margin: 0;
  overflow: hidden;
}
.mat-expansion-panel.mat-expansion-panel-animations-enabled {
  transition: margin 225ms cubic-bezier(0.4, 0, 0.2, 1), box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-expansion-panel {
  position: relative;
  background: var(--%NS%mat-expansion-container-background-color, var(--%NS%mat-sys-surface));
  color: var(--%NS%mat-expansion-container-text-color, var(--%NS%mat-sys-on-surface));
  border-radius: var(--%NS%mat-expansion-container-shape, 12px);
}
.mat-expansion-panel:not([class*=mat-elevation-z]) {
  box-shadow: var(--%NS%mat-expansion-container-elevation-shadow, 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12));
}
.mat-accordion .mat-expansion-panel:not(.mat-expanded), .mat-accordion .mat-expansion-panel:not(.mat-expansion-panel-spacing) {
  border-radius: 0;
}
.mat-accordion .mat-expansion-panel:first-of-type {
  border-top-right-radius: var(--%NS%mat-expansion-container-shape, 12px);
  border-top-left-radius: var(--%NS%mat-expansion-container-shape, 12px);
}
.mat-accordion .mat-expansion-panel:last-of-type {
  border-bottom-right-radius: var(--%NS%mat-expansion-container-shape, 12px);
  border-bottom-left-radius: var(--%NS%mat-expansion-container-shape, 12px);
}
@media (forced-colors: active) {
  .mat-expansion-panel {
    outline: solid 1px;
  }
}

.mat-expansion-panel-content-wrapper {
  display: grid;
  grid-template-rows: 0fr;
  grid-template-columns: 100%;
}
.mat-expansion-panel-animations-enabled .mat-expansion-panel-content-wrapper {
  transition: grid-template-rows 225ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-expansion-panel.mat-expanded > .mat-expansion-panel-content-wrapper {
  grid-template-rows: 1fr;
}
@supports not (grid-template-rows: 0fr) {
  .mat-expansion-panel-content-wrapper {
    height: 0;
  }
  .mat-expansion-panel.mat-expanded > .mat-expansion-panel-content-wrapper {
    height: auto;
  }
}
@media print {
  .mat-expansion-panel-content-wrapper {
    height: 0;
  }
  .mat-expansion-panel.mat-expanded > .mat-expansion-panel-content-wrapper {
    height: auto;
  }
}

.mat-expansion-panel-content {
  display: flex;
  flex-direction: column;
  overflow: visible;
  min-height: 0;
  visibility: hidden;
}
.mat-expansion-panel-animations-enabled .mat-expansion-panel-content {
  transition: visibility 190ms linear;
}
.mat-expansion-panel.mat-expanded > .mat-expansion-panel-content-wrapper > .mat-expansion-panel-content {
  visibility: visible;
}
.mat-expansion-panel-content {
  font-family: var(--%NS%mat-expansion-container-text-font, var(--%NS%mat-sys-body-large-font));
  font-size: var(--%NS%mat-expansion-container-text-size, var(--%NS%mat-sys-body-large-size));
  font-weight: var(--%NS%mat-expansion-container-text-weight, var(--%NS%mat-sys-body-large-weight));
  line-height: var(--%NS%mat-expansion-container-text-line-height, var(--%NS%mat-sys-body-large-line-height));
  letter-spacing: var(--%NS%mat-expansion-container-text-tracking, var(--%NS%mat-sys-body-large-tracking));
}

.mat-expansion-panel-body {
  padding: 0 24px 16px;
}

.mat-expansion-panel-spacing {
  margin: 16px 0;
}
.mat-accordion > .mat-expansion-panel-spacing:first-child, .mat-accordion > *:first-child:not(.mat-expansion-panel) .mat-expansion-panel-spacing {
  margin-top: 0;
}
.mat-accordion > .mat-expansion-panel-spacing:last-child, .mat-accordion > *:last-child:not(.mat-expansion-panel) .mat-expansion-panel-spacing {
  margin-bottom: 0;
}

.mat-action-row {
  border-top-style: solid;
  border-top-width: 1px;
  display: flex;
  flex-direction: row;
  justify-content: flex-end;
  padding: 16px 8px 16px 24px;
  border-top-color: var(--%NS%mat-expansion-actions-divider-color, var(--%NS%mat-sys-outline));
}
.mat-action-row .mat-button-base,
.mat-action-row .mat-mdc-button-base {
  margin-left: 8px;
}
[dir=rtl] .mat-action-row .mat-button-base,
[dir=rtl] .mat-action-row .mat-mdc-button-base {
  margin-left: 0;
  margin-right: 8px;
}
`],encapsulation:2})}return n})();var Y=(()=>{class n{panel=b(G,{host:!0});_element=b(Ar);_focusMonitor=b(Hi);_changeDetectorRef=b(w1);_parentChangeSubscription=j.EMPTY;constructor(){b(mo).load(Ca);let e=this.panel,t=b(en,{optional:!0}),i=b(new Lh(`tabindex`),{optional:!0}),c=e.accordion?e.accordion._stateChanges.pipe(Yn(p=>!!(p.hideToggle||p.togglePosition))):Ue;this.tabIndex=parseInt(i||``)||0,this._parentChangeSubscription=Og(e.opened,e.closed,c,e._inputChanges.pipe(Yn(p=>!!(p.hideToggle||p.disabled||p.togglePosition)))).subscribe(()=>this._changeDetectorRef.markForCheck()),e.closed.pipe(Yn(()=>e._containsFocus())).subscribe(()=>this._focusMonitor.focusVia(this._element,`program`)),t&&(this.expandedHeight=t.expandedHeight,this.collapsedHeight=t.collapsedHeight)}expandedHeight;collapsedHeight;tabIndex=0;get disabled(){return this.panel.disabled}_toggle(){this.disabled||this.panel.toggle()}_isExpanded(){return this.panel.expanded}_getExpandedState(){return this.panel._getExpandedState()}_getPanelId(){return this.panel.id}_getTogglePosition(){return this.panel.togglePosition}_showToggle(){return!this.panel.hideToggle&&!this.panel.disabled}_getHeaderHeight(){let e=this._isExpanded();return e&&this.expandedHeight?this.expandedHeight:!e&&this.collapsedHeight?this.collapsedHeight:null}_keydown(e){switch(e.keyCode){case 32:case 13:nn$1(e)||(e.preventDefault(),this._toggle());break;default:this.panel.accordion&&this.panel.accordion._handleHeaderKeydown(e);return}}focus(e,t){e?this._focusMonitor.focusVia(this._element,e,t):this._element.nativeElement.focus(t)}ngAfterViewInit(){this._focusMonitor.monitor(this._element).subscribe(e=>{e&&this.panel.accordion&&this.panel.accordion._handleHeaderFocus(this)})}ngOnDestroy(){this._parentChangeSubscription.unsubscribe(),this._focusMonitor.stopMonitoring(this._element)}static ɵfac=function(t){return new(t||n)};static ɵcmp=HE({type:n,selectors:[[`mat-expansion-panel-header`]],hostAttrs:[`role`,`button`,1,`mat-expansion-panel-header`,`mat-focus-indicator`],hostVars:13,hostBindings:function(t,i){t&1&&nh(`click`,function(){return i._toggle()})(`keydown`,function(p){return i._keydown(p)}),t&2&&(Qp(`id`,i.panel._headerId)(`tabindex`,i.disabled?-1:i.tabIndex)(`aria-controls`,i._getPanelId())(`aria-expanded`,i._isExpanded())(`aria-disabled`,i.panel.disabled),dh(`height`,i._getHeaderHeight()),fh(`mat-expanded`,i._isExpanded())(`mat-expansion-toggle-indicator-after`,i._getTogglePosition()===`after`)(`mat-expansion-toggle-indicator-before`,i._getTogglePosition()===`before`))},inputs:{expandedHeight:`expandedHeight`,collapsedHeight:`collapsedHeight`,tabIndex:[2,`tabIndex`,`tabIndex`,e=>e==null?0:b1(e)]},ngContentSelectors:xn,decls:5,vars:3,consts:[[1,`mat-content`],[1,`mat-expansion-indicator`],[`xmlns`,`http://www.w3.org/2000/svg`,`viewBox`,`0 -960 960 960`,`aria-hidden`,`true`,`focusable`,`false`],[`d`,`M480-345 240-585l56-56 184 184 184-184 56 56-240 240Z`]],template:function(t,i){t&1&&(AD(un),Zc(0,`span`,0),RD(1),RD(2,1),RD(3,2),Yc(),dD(4,fn,3,0,`span`,1)),t&2&&(fh(`mat-content-hide-toggle`,!i._showToggle()),cI(4),fD(i._showToggle()?4:-1))},styles:[`.mat-expansion-panel-header {
  display: flex;
  flex-direction: row;
  align-items: center;
  padding: 0 24px;
  border-radius: inherit;
  outline: 0;
}
.mat-expansion-panel-animations-enabled .mat-expansion-panel-header {
  transition: height 225ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-expansion-panel-header::before {
  border-radius: inherit;
}
.mat-expansion-panel-header {
  height: var(--%NS%mat-expansion-header-collapsed-state-height, 48px);
  font-family: var(--%NS%mat-expansion-header-text-font, var(--%NS%mat-sys-title-medium-font));
  font-size: var(--%NS%mat-expansion-header-text-size, var(--%NS%mat-sys-title-medium-size));
  font-weight: var(--%NS%mat-expansion-header-text-weight, var(--%NS%mat-sys-title-medium-weight));
  line-height: var(--%NS%mat-expansion-header-text-line-height, var(--%NS%mat-sys-title-medium-line-height));
  letter-spacing: var(--%NS%mat-expansion-header-text-tracking, var(--%NS%mat-sys-title-medium-tracking));
}
.mat-expansion-panel-header.mat-expanded {
  height: var(--%NS%mat-expansion-header-expanded-state-height, 64px);
}
.mat-expansion-panel-header[aria-disabled=true] {
  color: var(--%NS%mat-expansion-header-disabled-state-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-expansion-panel-header:not([aria-disabled=true]) {
  cursor: pointer;
}
.mat-expansion-panel:not(.mat-expanded) .mat-expansion-panel-header:not([aria-disabled=true]):hover {
  background: var(--%NS%mat-expansion-header-hover-state-layer-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-hover-state-layer-opacity) * 100%), transparent));
}
@media (hover: none) {
  .mat-expansion-panel:not(.mat-expanded) .mat-expansion-panel-header:not([aria-disabled=true]):hover {
    background: var(--%NS%mat-expansion-container-background-color, var(--%NS%mat-sys-surface));
  }
}
.mat-expansion-panel .mat-expansion-panel-header:not([aria-disabled=true]).cdk-keyboard-focused, .mat-expansion-panel .mat-expansion-panel-header:not([aria-disabled=true]).cdk-program-focused {
  background: var(--%NS%mat-expansion-header-focus-state-layer-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-focus-state-layer-opacity) * 100%), transparent));
}
.mat-expansion-panel-header._mat-animation-noopable {
  transition: none;
}
.mat-expansion-panel-header.mat-expanded:focus, .mat-expansion-panel-header.mat-expanded:hover {
  background: inherit;
}
.mat-expansion-panel-header.mat-expansion-toggle-indicator-before {
  flex-direction: row-reverse;
}
.mat-expansion-panel-header.mat-expansion-toggle-indicator-before .mat-expansion-indicator {
  margin: 0 16px 0 0;
}
[dir=rtl] .mat-expansion-panel-header.mat-expansion-toggle-indicator-before .mat-expansion-indicator {
  margin: 0 0 0 16px;
}

.mat-content {
  display: flex;
  flex: 1;
  flex-direction: row;
  overflow: hidden;
}
.mat-content.mat-content-hide-toggle {
  margin-right: 8px;
}
[dir=rtl] .mat-content.mat-content-hide-toggle {
  margin-right: 0;
  margin-left: 8px;
}
.mat-expansion-toggle-indicator-before .mat-content.mat-content-hide-toggle {
  margin-left: 24px;
  margin-right: 0;
}
[dir=rtl] .mat-expansion-toggle-indicator-before .mat-content.mat-content-hide-toggle {
  margin-right: 24px;
  margin-left: 0;
}

.mat-expansion-panel-header-title {
  color: var(--%NS%mat-expansion-header-text-color, var(--%NS%mat-sys-on-surface));
}

.mat-expansion-panel-header-title,
.mat-expansion-panel-header-description {
  display: flex;
  flex-grow: 1;
  flex-basis: 0;
  margin-right: 16px;
  align-items: center;
}
[dir=rtl] .mat-expansion-panel-header-title,
[dir=rtl] .mat-expansion-panel-header-description {
  margin-right: 0;
  margin-left: 16px;
}
.mat-expansion-panel-header[aria-disabled=true] .mat-expansion-panel-header-title,
.mat-expansion-panel-header[aria-disabled=true] .mat-expansion-panel-header-description {
  color: inherit;
}

.mat-expansion-panel-header-description {
  flex-grow: 2;
  color: var(--%NS%mat-expansion-header-description-color, var(--%NS%mat-sys-on-surface-variant));
}

.mat-expansion-panel-animations-enabled .mat-expansion-indicator {
  transition: transform 225ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-expansion-panel-header.mat-expanded .mat-expansion-indicator {
  transform: rotate(180deg);
}
.mat-expansion-indicator::after {
  border-style: solid;
  border-width: 0 2px 2px 0;
  content: "";
  padding: 3px;
  transform: rotate(45deg);
  vertical-align: middle;
  color: var(--%NS%mat-expansion-header-indicator-color, var(--%NS%mat-sys-on-surface-variant));
  display: var(--%NS%mat-expansion-legacy-header-indicator-display, none);
}
.mat-expansion-indicator svg {
  width: 24px;
  height: 24px;
  margin: 0 -8px;
  vertical-align: middle;
  fill: var(--%NS%mat-expansion-header-indicator-color, var(--%NS%mat-sys-on-surface-variant));
  display: var(--%NS%mat-expansion-header-indicator-display, inline-block);
}

@media (forced-colors: active) {
  .mat-expansion-panel-content {
    border-top: 1px solid;
    border-top-left-radius: 0;
    border-top-right-radius: 0;
  }
}
`],encapsulation:2})}return n})();var nn=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵdir=WE({type:n,selectors:[[`mat-panel-description`]],hostAttrs:[1,`mat-expansion-panel-header-description`]})}return n})();var tn=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵdir=WE({type:n,selectors:[[`mat-panel-title`]],hostAttrs:[1,`mat-expansion-panel-header-title`]})}return n})();var an=(()=>{class n extends Xe{_keyManager;_ownHeaders=new di;_headers;hideToggle=!1;displayMode=`default`;togglePosition=`after`;ngAfterContentInit(){this._headers.changes.pipe(Xg(this._headers)).subscribe(e=>{this._ownHeaders.reset(e.filter(t=>t.panel.accordion===this)),this._ownHeaders.notifyOnChanges()}),this._keyManager=new Vt(this._ownHeaders).withWrap().withHomeAndEnd()}_handleHeaderKeydown(e){this._keyManager.onKeydown(e)}_handleHeaderFocus(e){this._keyManager.updateActiveItem(e)}ngOnDestroy(){super.ngOnDestroy(),this._keyManager?.destroy(),this._ownHeaders.destroy()}static ɵfac=(()=>{let e;return function(i){return(e||(e=wy(n)))(i||n)}})();static ɵdir=WE({type:n,selectors:[[`mat-accordion`]],contentQueries:function(t,i,c){if(t&1&&ih(c,Y,5),t&2){let p;OD(p=LD())&&(i._headers=p)}},hostAttrs:[1,`mat-accordion`],hostVars:2,hostBindings:function(t,i){t&2&&fh(`mat-accordion-multi`,i.multi)},inputs:{hideToggle:[2,`hideToggle`,`hideToggle`,T1],displayMode:`displayMode`,togglePosition:`togglePosition`},exportAs:[`matAccordion`],features:[mw([{provide:X,useExisting:n}]),Hp]})}return n})();var on=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵmod=$E({type:n});static ɵinj=au({imports:[Ye,H,Hr]})}return n})();var L=class n{http=b(ht);base=`${e.apiBase}/users`;getCustomers(){return this.http.get(this.base).pipe(se(r=>r.filter(e=>e.role===`customer`)))}get(r){return this.http.get(`${this.base}/${r}`)}static ɵfac=function(e){return new(e||n)};static ɵprov=ae({token:n,factory:n.ɵfac,providedIn:`root`})};var sn=(n,r)=>r.id;function vn(n,r){n&1&&(Ti(0,`div`,2),Yp(1,`mat-spinner`),Qc())}function yn(n,r){n&1&&(Ti(0,`span`,5),iw(1,`inactive`),Qc())}function Cn(n,r){n&1&&(Ti(0,`div`,8),iw(1,`No addresses on file.`),Qc())}function Sn(n,r){n&1&&(Ti(0,`span`,11),iw(1,`default`),Qc())}function Mn(n,r){if(n&1&&(Ti(0,`mat-list-item`)(1,`mat-icon`,9),iw(2),Qc(),Ti(3,`span`,10),iw(4),dD(5,Sn,2,0,`span`,11),Qc(),Ti(6,`span`,12),iw(7),Qc()()),n&2){let e=r.$implicit;cI(2),Ih(e.label===`Home`?`home`:`apartment`),cI(2),Xc(` `,e.label,` `),cI(),fD(e.isDefault?5:-1),cI(2),Dh(``,e.line1,`, `,e.city,` — zone `,e.zone)}}function En(n,r){if(n&1&&(Ti(0,`mat-list`),hD(1,Mn,8,6,`mat-list-item`,null,sn),Qc()),n&2){let e=xD().$implicit;cI(),gD(e.addresses)}}function wn(n,r){if(n&1&&(Ti(0,`mat-expansion-panel`)(1,`mat-expansion-panel-header`)(2,`mat-panel-title`)(3,`mat-icon`,4),iw(4,`account_circle`),Qc(),iw(5),dD(6,yn,2,0,`span`,5),Qc(),Ti(7,`mat-panel-description`),iw(8),Qc()(),Ti(9,`dl`,6)(10,`dt`),iw(11,`Phone`),Qc(),Ti(12,`dd`),iw(13),Qc(),Ti(14,`dt`),iw(15,`Customer since`),Qc(),Ti(16,`dd`),iw(17),Dw(18,`date`),Qc()(),Ti(19,`h3`,7),iw(20,`Addresses`),Qc(),dD(21,Cn,2,0,`div`,8)(22,En,3,0,`mat-list`),Qc()),n&2){let e=r.$implicit;cI(5),Eh(` `,e.firstName,` `,e.lastName,` `),cI(),fD(e.active?-1:6),cI(2),Ih(e.email),cI(5),Ih(e.phone),cI(4),Ih(Tw(18,7,e.createdAt,`mediumDate`)),cI(4),fD(e.addresses.length===0?21:22)}}function Nn(n,r){if(n&1&&(Ti(0,`mat-accordion`,3),hD(1,wn,23,10,`mat-expansion-panel`,null,sn),Qc()),n&2){let e=xD();cI(),gD(e.users())}}var rn=class n{usersService=b(L);users=Go([]);loading=Go(!0);constructor(){this.usersService.getCustomers().subscribe(r=>{this.users.set(r),this.loading.set(!1)})}static ɵfac=function(e){return new(e||n)};static ɵcmp=HE({type:n,selectors:[[`app-users-list`]],decls:6,vars:1,consts:[[1,`page`],[1,`page-header`],[1,`loading-state`],[`multi`,``],[1,`avatar`],[1,`inactive`],[1,`details`],[1,`addr-title`],[1,`empty-state`],[`matListItemIcon`,``],[`matListItemTitle`,``],[1,`default-chip`],[`matListItemLine`,``]],template:function(e,t){e&1&&(Ti(0,`div`,0)(1,`div`,1)(2,`h1`),iw(3,`Customers`),Qc()(),dD(4,vn,2,0,`div`,2)(5,Nn,3,0,`mat-accordion`,3),Qc()),e&2&&(cI(4),fD(t.loading()?4:5))},dependencies:[z,on,an,G,Y,tn,nn,cc,uc,at$1,ii,Jt,$t,mt,st,at$2,J,Z,wi],styles:[`.avatar[_ngcontent-%COMP%]{margin-right:8px;color:var(--%NS%mat-sys-primary)}.inactive[_ngcontent-%COMP%]{margin-left:8px;font-size:11px;color:var(--%NS%mat-sys-error);border:1px solid currentColor;border-radius:8px;padding:0 6px}.details[_ngcontent-%COMP%]{display:grid;grid-template-columns:auto 1fr;gap:4px 16px;margin:0 0 8px}.details[_ngcontent-%COMP%]   dt[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-on-surface-variant);font:var(--%NS%mat-sys-body-small)}.details[_ngcontent-%COMP%]   dd[_ngcontent-%COMP%]{margin:0}.addr-title[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-title-small);margin:12px 0 0}.default-chip[_ngcontent-%COMP%]{margin-left:8px;font-size:11px;color:var(--%NS%mat-sys-primary);border:1px solid currentColor;border-radius:8px;padding:0 6px}`]})};export{rn as UsersListComponent};