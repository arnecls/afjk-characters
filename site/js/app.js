(function(){'use strict';window.AFKJ=window.AFKJ||{};window.AFKJ.state={};window.AFKJ.config={};window.AFKJ.utils={};window.AFKJ.chips={};window.AFKJ.tiers={};window.AFKJ.markdown={};window.AFKJ.skills={};window.AFKJ.ui={};window.AFKJ.views={grid:{},list:{},mix:{},heroes:{},detail:{}};window.AFKJ.router={};window.AFKJ.listFilters={};window.AFKJ.main={};window.AFKJ.heroPrefs=window.AFKJ.heroPrefs||{};window.AFKJ=window.AFKJ||{};window.AFKJ.config={WELCOME_WARNING_KEY:"afjk-welcome-dismissed",VIEW_MODE_KEY:"afjk-view-mode",THEME_OVERRIDE_KEY:"afjk-theme-override",MIX_SLOT_DOUBLE_TAP_MS:400,SIM_LOCAL_URL:"http://127.0.0.1:8008",SIM_PROD_URL:"https://afkj-combat-sim-532383948341.europe-west1.run.app",SIM_ALLOWED_ORIGINS:[],SIM_API_OVERRIDE_KEY:"afjk-sim-api-url",SIM_LOCAL_PROBE_TIMEOUT_MS:400,TURNSTILE_SITE_KEY:"0x4AAAAAAHHHwAxpOkH76GaZ",TAG_DEFINITIONS:{Physical:{emoji:"⚔️",cls:"chip-damage"},Magic:{emoji:"🪄",cls:"chip-damage"},"HP loss":{emoji:"💔",cls:"chip-damage"},"Lost HP-based damage":{emoji:"💔",cls:"chip-damage"},Melee:{emoji:"🗡️",cls:"chip-damage"},Ranged:{emoji:"🏹",cls:"chip-damage"},"True damage":{emoji:"♾️",cls:"chip-damage"},Normal:{emoji:"👊",cls:"chip-damage"},"Magic damage":{emoji:"🪄",cls:"chip-damage"},"Physical damage":{emoji:"⚔️",cls:"chip-damage"},"Magic damage from allies":{emoji:"🪄",cls:"chip-role"},"Debuff on target":{emoji:"🥀",cls:"chip-debuff"},"Multiple debuffs on target":{emoji:"🥀",cls:"chip-debuff"},"CC on enemies":{emoji:"🫯",cls:"chip-cc"},"Enemy grouping":{emoji:"🧲",cls:"chip-role"},"Temporary ally stat buffs":{emoji:"💪",cls:"chip-role"},"Party composition":{emoji:"👥",cls:"chip-role"},"Continuous damage on enemies":{emoji:"🔥",cls:"chip-debuff"},"Enemy defeat":{emoji:"💀",cls:"chip-role"},"Ally Ultimate casts":{emoji:"⚡",cls:"chip-role"},"Ally blessing active":{emoji:"🙏",cls:"chip-role"},ATK:{emoji:"💪",cls:"chip-stat"},"ATK SPD":{emoji:"⚡",cls:"chip-stat"},"ATK SPD / Haste":{emoji:"⚡",cls:"chip-stat"},Haste:{emoji:"💨",cls:"chip-stat"},Healing:{emoji:"💚",cls:"chip-heal"},"Healing stat":{emoji:"💚",cls:"chip-stat"},"Direct healing":{emoji:"💚",cls:"chip-heal"},HoT:{emoji:"💚",cls:"chip-heal"},"Healing over time":{emoji:"💚",cls:"chip-heal"},Shield:{emoji:"🛡️",cls:"chip-stat"},HP:{emoji:"❤️",cls:"chip-stat"},"Max HP":{emoji:"❤️",cls:"chip-stat"},Energy:{emoji:"🔋",cls:"chip-stat"},"DEF Penetration":{emoji:"🎯",cls:"chip-stat"},Penetration:{emoji:"🎯",cls:"chip-stat"},Crit:{emoji:"💥",cls:"chip-stat"},"Crit DMG Boost":{emoji:"💥",cls:"chip-stat"},Execution:{emoji:"🗡️",cls:"chip-stat"},"Life Drain":{emoji:"🩸",cls:"chip-stat"},Lifedrain:{emoji:"🩸",cls:"chip-stat"},"Physical DEF":{emoji:"🛡️",cls:"chip-stat"},"Phys DEF":{emoji:"🛡️",cls:"chip-stat"},"Magic DEF":{emoji:"🔮",cls:"chip-stat"},"Ranged DEF":{emoji:"🛡️",cls:"chip-stat"},DEF:{emoji:"🛡️",cls:"chip-stat"},"Basic stats":{emoji:"📈",cls:"chip-stat"},Vitality:{emoji:"🌿",cls:"chip-stat"},"Damage taken":{emoji:"🛡️",cls:"chip-stat"},"HP loss modifier":{emoji:"📐",cls:"chip-stat"},"Damage dealt":{emoji:"⚔️",cls:"chip-stat"},"Ranged damage":{emoji:"🏹",cls:"chip-stat"},"Dodge chance":{emoji:"🛡️",cls:"chip-stat"},"Movement speed":{emoji:"💨",cls:"chip-stat"},"Attack range":{emoji:"📏",cls:"chip-stat"},"Ally empower":{emoji:"💪",cls:"chip-stat"},Exemption:{emoji:"✨",cls:"chip-stat"},"Debuff duration":{emoji:"⏱️",cls:"chip-stat"},"Crit Resist":{emoji:"💥",cls:"chip-stat"},Vulnerable:{emoji:"🎯",cls:"chip-stat"},"Crit DMG boost":{emoji:"💥",cls:"chip-stat"},"Fatal blow immunity":{emoji:"♻️",cls:"chip-stat"},Blind:{emoji:"👁️",cls:"chip-cc"},Disarm:{emoji:"👊",cls:"chip-cc"},Stun:{emoji:"💫",cls:"chip-cc"},"Knock back":{emoji:"↩️",cls:"chip-cc"},"Knock down":{emoji:"⬇️",cls:"chip-cc"},Bind:{emoji:"⛓️",cls:"chip-cc"},Silence:{emoji:"🤐",cls:"chip-cc"},Charm:{emoji:"💕",cls:"chip-cc"},Sleep:{emoji:"😴",cls:"chip-cc"},Taunt:{emoji:"📣",cls:"chip-cc"},Frighten:{emoji:"😱",cls:"chip-cc"},"DoT":{emoji:"🔥",cls:"chip-debuff"},"ally-buffer":{emoji:"📈",cls:"chip-role"},"ally-healer":{emoji:"💚",cls:"chip-role"},"ally-shielder":{emoji:"🛡️",cls:"chip-role"},"aoe-damage":{emoji:"💥",cls:"chip-role"},"aoe-healing":{emoji:"💚",cls:"chip-role"},"assassin":{emoji:"🎯",cls:"chip-role"},"backline-assassin":{emoji:"🔪",cls:"chip-role"},"backline-inhibit":{emoji:"🪤",cls:"chip-role"},"battle-start-burst":{emoji:"🚀",cls:"chip-role"},"battle-start-ult":{emoji:"⚡",cls:"chip-role"},"battlefield-modification":{emoji:"🗺️",cls:"chip-role"},"cc-immunity":{emoji:"🔰",cls:"chip-anti-cc"},"cheat-death":{emoji:"♻️",cls:"chip-role"},"counterattack":{emoji:"↩️",cls:"chip-role"},interrupt:{emoji:"⛔",cls:"chip-role"},"dot-specialist":{emoji:"🔥",cls:"chip-role"},"enemy-debuffer":{emoji:"🥀",cls:"chip-role"},"enemy-grouping":{emoji:"🧲",cls:"chip-role"},"energy-provider":{emoji:"🔋",cls:"chip-role"},"energy-inhibitor":{emoji:"🪫",cls:"chip-role"},"execute":{emoji:"☠️",cls:"chip-role"},"heal-inhibitor":{emoji:"🚫",cls:"chip-role"},"high-damage-ult":{emoji:"💣",cls:"chip-role"},"high-initial-energy":{emoji:"🔋",cls:"chip-role"},"hp-scaling":{emoji:"❤️",cls:"chip-role"},"hp-loss":{emoji:"💔",cls:"chip-role"},invincibility:{emoji:"👑",cls:"chip-role"},"life-drain":{emoji:"🩸",cls:"chip-role"},"mark-target":{emoji:"🎯",cls:"chip-role"},"mass-cc":{emoji:"🫯",cls:"chip-role"},"non-ult-utility":{emoji:"🛠️",cls:"chip-role"},revive:{emoji:"🌱",cls:"chip-role"},"self-repositioner":{emoji:"💨",cls:"chip-role"},"static-tile-buffer":{emoji:"📍",cls:"chip-role"},stealth:{emoji:"🥷",cls:"chip-role"},summoner:{emoji:"🐾",cls:"chip-role"},taunt:{emoji:"📣",cls:"chip-role"},"temporary-stat-buffer":{emoji:"⏱️",cls:"chip-role"},"ultimate-cancel":{emoji:"🚫",cls:"chip-cc"},untargetable:{emoji:"👻",cls:"chip-role"},Invincible:{emoji:"👑",cls:"chip-role"},"DMG+CC immunity":{emoji:"🔰",cls:"chip-anti-cc"},"Knock up":{emoji:"⬆️",cls:"chip-cc"},Interrupt:{emoji:"🚫",cls:"chip-cc"},Displace:{emoji:"↔️",cls:"chip-cc"},Unaffected:{emoji:"🛡️",cls:"chip-anti-cc"},Steadfast:{emoji:"🛡️",cls:"chip-anti-cc"},Immune:{emoji:"⛔",cls:"chip-anti-cc"},Untargetable:{emoji:"👻",cls:"chip-anti-cc"},Cleanse:{emoji:"💧",cls:"chip-anti-cc"},"Max HP damage":{emoji:"💔",cls:"chip-damage"},"Max HP-based damage":{emoji:"💔",cls:"chip-damage"},},BEHAVIOR_TAG_TOOLTIPS:{"ally-buffer":"Grants meaningful offensive or defensive stat buffs to allies.","ally-healer":"Restores ally HP directly or via healing over time as a core role.","ally-shielder":"Grants shields to allies as a significant part of the kit.","aoe-damage":"Deals substantial multi-target or area damage on a regular basis.","aoe-healing":"Heals multiple allies or wide ally groups, not only single-target.","assassin":"Selectively attacks a chosen enemy by non-positional criteria (weakest, marked, isolated, etc.) on any row.","backline-assassin":"Targets rear/far/highest-damage enemies with substantial damage that can kill within ~10s (dash, teleport, or long range).","backline-inhibit":"Targets rear/far/highest-damage enemies with CC, slow, DEF cuts, damage-taken amp, or DoT that softens that unit.","battle-start-burst":"Deals damage to one or more units in the first ~2–3s of battle.","battle-start-ult":"Casts ultimate or reaches full energy unusually early in the fight.","battlefield-modification":"Adds physical obstacles or transforms the map layout.","cc-immunity":"Grants self or allies immunity to crowd control as a defining mechanic.","cheat-death":"Survives a would-be defeat or critical HP threshold via self-recovery.","counterattack":"Punishes enemies for attacking with reactive damage or effects.","interrupt":"Applies hard shutdown effects such as Silence or Interrupt.","dot-specialist":"Relies on damage over time or recurring tick damage as a primary pattern.","enemy-debuffer":"Applies meaningful stat or combat debuffs to enemies as a core output.","enemy-grouping":"Pulls, pushes, or clusters enemies to set up follow-up damage or CC.","energy-provider":"Grants Energy to allies or routinely accelerates ally ultimates.","energy-inhibitor":"Meaningfully reduces enemy Energy and/or Energy recovery as a combat pattern.",execute:"Finishes low-HP enemies or scales damage strongly on wounded targets.","heal-inhibitor":"Reduces enemy Vitality and/or blocks or cuts healing received as a meaningful combat pattern.","high-damage-ult":"Ultimate is the main damage spike and a large share of total output.","high-initial-energy":"Ultimate starts with high Initial Energy when fully built (~fast fill).","hp-scaling":"Non-damage survivability or combat effects scale strongly with HP values.","hp-loss":"Relies on repeated or defining direct enemy HP-loss effects where the target loses HP.",invincibility:"Grants damage and/or control immunity windows to self or allies.","life-drain":"Sustains through lifesteal or HP recovery tied to dealing damage.","mark-target":"Marks or designates units so allies or self can focus amplified damage.","mass-cc":"Applies crowd control to multiple enemies or wide areas reliably.","non-ult-utility":"Strong combat value from non-ultimate skills without relying on the ultimate.",revive:"Brings defeated allies back to the fight; not self-survival.","self-repositioner":"Regularly moves self across the grid via jumps, dashes, or teleports.","static-tile-buffer":"Buffs an ally only while they remain on a specific placement tile.",stealth:"Enters hidden or untargetable states to avoid focus or enable picks.",summoner:"Fields persistent summons or companions that contribute in combat.",taunt:"Forces enemies to attack the hero or redirects enemy focus onto them.","temporary-stat-buffer":"Grants at least one temporary ally stat buff that can end before battle does.","ultimate-cancel":"Cancels or interrupts enemy ultimates when they begin casting.",untargetable:"Routinely becomes untargetable by enemy skills during normal gameplay.",},TARGETING_DEFINITIONS:{"single target":{emoji:"🎯",cls:"chip-target"},"multiple targets":{emoji:"👥",cls:"chip-target"},"all units":{emoji:"🌐",cls:"chip-target"},area:{emoji:"⭕",cls:"chip-target"},path:{emoji:"〰️",cls:"chip-target"},arc:{emoji:"📐",cls:"chip-target"},self:{emoji:"🪞",cls:"chip-target"},allies:{emoji:"🤝",cls:"chip-target"},enemies:{emoji:"☠️",cls:"chip-target"},global:{emoji:"🌍",cls:"chip-target"},"on skill":{emoji:"⏱️",cls:"chip-target"},"all summons":{emoji:"🐾",cls:"chip-target"},"owned summons":{emoji:"🐾",cls:"chip-target"},"summons only":{emoji:"🐾",cls:"chip-target"},},ROLE_CATEGORY_META:{damage_dealer:{label:"Damage dealer",emoji:"⚔️",className:"badge-role-damage-dealer",},specialist:{label:"Specialist",emoji:"🎭",className:"badge-role-specialist",},support:{label:"Support",emoji:"🤝",className:"badge-role-support",},tank:{label:"Tank",emoji:"🛡️",className:"badge-role-tank",},},ROLE_CATEGORY_ICONS:{damage_dealer:{viewBox:"0 0 448 512",path:"M192 0c17.7 0 32 14.3 32 32l0 112-64 0 0-112c0-17.7 14.3-32 32-32zM64 64c0-17.7 14.3-32 32-32s32 14.3 32 32l0 80-64 0 0-80zm192 0c0-17.7 14.3-32 32-32s32 14.3 32 32l0 96c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-96zm96 64c0-17.7 14.3-32 32-32s32 14.3 32 32l0 64c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-64zm-96 88l0-.6c9.4 5.4 20.3 8.6 32 8.6c13.2 0 25.4-4 35.6-10.8c8.7 24.9 32.5 42.8 60.4 42.8c11.7 0 22.6-3.1 32-8.6l0 8.6c0 52.3-25.1 98.8-64 128l0 96c0 17.7-14.3 32-32 32l-160 0c-17.7 0-32-14.3-32-32l0-78.4c-17.3-7.9-33.2-18.8-46.9-32.5L69.5 357.5C45.5 333.5 32 300.9 32 267l0-27c0-35.3 28.7-64 64-64l88 0c22.1 0 40 17.9 40 40s-17.9 40-40 40l-56 0c-8.8 0-16 7.2-16 16s7.2 16 16 16l56 0c39.8 0 72-32.2 72-72z",},specialist:{viewBox:"0 0 512 512",path:"M288 32c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 11.5c0 49.9-60.3 74.9-95.6 39.6L120.2 75C107.7 62.5 87.5 62.5 75 75s-12.5 32.8 0 45.3l8.2 8.2C118.4 163.7 93.4 224 43.5 224L32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l11.5 0c49.9 0 74.9 60.3 39.6 95.6L75 391.8c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l8.2-8.2c35.3-35.3 95.6-10.3 95.6 39.6l0 11.5c0 17.7 14.3 32 32 32s32-14.3 32-32l0-11.5c0-49.9 60.3-74.9 95.6-39.6l8.2 8.2c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-8.2-8.2c-35.3-35.3-10.3-95.6 39.6-95.6l11.5 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-11.5 0c-49.9 0-74.9-60.3-39.6-95.6l8.2-8.2c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-8.2 8.2C348.3 118.4 288 93.4 288 43.5L288 32zM176 224a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zm128 56a24 24 0 1 1 0 48 24 24 0 1 1 0-48z",},support:{viewBox:"0 0 512 512",path:"M184 48l144 0c4.4 0 8 3.6 8 8l0 40L176 96l0-40c0-4.4 3.6-8 8-8zm-56 8l0 40L64 96C28.7 96 0 124.7 0 160L0 416c0 35.3 28.7 64 64 64l384 0c35.3 0 64-28.7 64-64l0-256c0-35.3-28.7-64-64-64l-64 0 0-40c0-30.9-25.1-56-56-56L184 0c-30.9 0-56 25.1-56 56zm96 152c0-8.8 7.2-16 16-16l32 0c8.8 0 16 7.2 16 16l0 48 48 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-48 0 0 48c0 8.8-7.2 16-16 16l-32 0c-8.8 0-16-7.2-16-16l0-48-48 0c-8.8 0-16-7.2-16-16l0-32c0-8.8 7.2-16 16-16l48 0 0-48z",},tank:{viewBox:"0 0 512 512",path:"M256 0c4.6 0 9.2 1 13.4 2.9L457.7 82.8c22 9.3 38.4 31 38.3 57.2c-.5 99.2-41.3 280.7-213.6 363.2c-16.7 8-36.1 8-52.8 0C57.3 420.7 16.5 239.2 16 140c-.1-26.2 16.3-47.9 38.3-57.2L242.7 2.9C246.8 1 251.4 0 256 0z",},},ROLE_FILTER_ORDER:["damage_dealer","specialist","support","tank"],REPLACEMENT_CATEGORY_ICONS:{"Best overall replacement":"🏆","Buffs on allies":"🔼","Energy provider":"🔋",Healing:"💚","Similar Skills":"♊️",Damage:"⚔️","Debuffs on enemies":"🥀","Crowd Control":"⛓️",},MIX_FOCUS_CONFIG_KEYS:{cc:"cc",ccImmunity:"cc_immunity",sustain:"sustain",speed:"speed",noUltimate:"no_ultimate",},MIX_FOCUS_TAG_DEFAULTS:{cc_immunity:{"cc-immunity":7.0,"DMG+CC immunity":6.0,Immune:5.0,Unaffected:5.0,},},};window.AFKJ=window.AFKJ||{};window.AFKJ.theme={readStoredThemeOverride:function(){const key=window.AFKJ.config.THEME_OVERRIDE_KEY;try{const stored=sessionStorage.getItem(key);if(stored==="light"||stored==="dark"){return stored;}}catch(e){}
return null;},storeThemeOverride:function(theme){const key=window.AFKJ.config.THEME_OVERRIDE_KEY;try{sessionStorage.setItem(key,theme);}catch(e){}},systemPrefersDark:function(){return window.matchMedia("(prefers-color-scheme: dark)").matches;},getEffectiveTheme:function(){const override=this.readStoredThemeOverride();if(override){return override;}
return this.systemPrefersDark()?"dark":"light";},applyThemeOverride:function(theme){const root=document.documentElement;if(theme==="light"||theme==="dark"){root.dataset.theme=theme;this.storeThemeOverride(theme);return;}
delete root.dataset.theme;},syncToggleControl:function(input){if(!input){return;}
const dark=this.getEffectiveTheme()==="dark";input.checked=dark;input.setAttribute("aria-checked",dark?"true":"false");input.title=dark?"Switch to light mode":"Switch to dark mode";input.setAttribute("aria-label",dark?"Dark mode on":"Dark mode off");},};window.AFKJ=window.AFKJ||{};window.AFKJ.utils={inferBase:function(){const path=location.pathname;const heroIdx=path.indexOf("/hero/");if(heroIdx!==-1){return path.slice(0,heroIdx+1);}
if(!path.endsWith("/")){const last=path.lastIndexOf("/");if(last>=0){return path.slice(0,last+1);}}
return path.endsWith("/")?path:path+"/";},resolveBase:function(){if(location.protocol==="file:"){return this.inferBase();}
const meta=document.querySelector('meta[name="github-pages-base"]');const configured=meta&&meta.content;if(configured&&location.pathname.startsWith(configured)){return configured;}
return this.inferBase();},isLocalFile:function(){return location.protocol==="file:";},assetUrl:function(relative){if(this.isLocalFile()){return relative;}
return window.AFKJ.state.BASE+relative;},heroHash:function(slug){return"#hero/"+encodeURIComponent(slug);},heroUrl:function(slug){if(this.isLocalFile()){return this.heroHash(slug);}
return window.AFKJ.state.BASE+this.heroHash(slug);},homeUrl:function(){if(this.isLocalFile()){return location.pathname;}
return window.AFKJ.state.BASE;},safeDecodeURIComponent:function(value){try{return decodeURIComponent(value);}catch(e){if(e instanceof URIError){return null;}
throw e;}},slugFromLocation:function(){const hashMatch=location.hash.match(/^#hero\/([^/?#]+)/);if(hashMatch){return this.safeDecodeURIComponent(hashMatch[1]);}
const path=location.pathname;const prefix=window.AFKJ.state.BASE.replace(/\/$/,"");if(path.startsWith(prefix+"/hero/")){return this.safeDecodeURIComponent(path.slice((prefix+"/hero/").length).replace(/\/$/,""));}
if(path.indexOf("/hero/")!==-1){return this.safeDecodeURIComponent(path.split("/hero/")[1].replace(/\/$/,""));}
return null;},redirectLegacyHeroPath:function(){if(location.hash.match(/^#hero\//)){return;}
const path=location.pathname;const idx=path.indexOf("/hero/");if(idx===-1){return;}
const slug=path.slice(idx+6).replace(/\/$/,"");if(!slug){return;}
const decoded=this.safeDecodeURIComponent(slug);if(decoded===null){return;}
const base=path.slice(0,idx+1);history.replaceState(null,"",base+this.heroHash(decoded));},iconPath:function(kind,value){if(!value)return null;const fname=value.toLowerCase().replace(/\s+/g,"");return"assets/icons/"+kind+"/"+fname+".png";},characterPortraitPath:function(hero){if(!hero||!hero.name){return null;}
return this.characterPortraitPathForName(hero.name);},characterPortraitPathForName:function(name){if(!name){return null;}
return"assets/portraits/"+name+".png";},factionDataKey:function(faction){if(!faction){return"";}
return faction.toLowerCase().replace(/\s+/g,"");},CELESTIAL_HYPOGEAN_BONUS_KEY:"celestialhypogean",factionBonusGroupKey:function(faction){const key=this.factionDataKey(faction);if(key==="celestial"||key==="hypogean"){return this.CELESTIAL_HYPOGEAN_BONUS_KEY;}
return key;},factionClass:function(faction){if(!faction)return"";return"badge-faction-"+faction.toLowerCase().replace(/\s+/g,"");},escapeHtml:function(text){if(typeof text!=="string")return"";return text.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");},linkifyHero:function(name,slug){const state=window.AFKJ.state;if(slug&&state.heroBySlug[slug]){return('<a href="'+
this.escapeHtml(this.heroUrl(slug))+'" class="hero-link" data-slug="'+
this.escapeHtml(slug)+'">'+
this.escapeHtml(name)+"</a>");}
return this.escapeHtml(name);},rectContainsPoint:function(rect,x,y,pad){return(x>=rect.left-pad&&x<=rect.right+pad&&y>=rect.top-pad&&y<=rect.bottom+pad);},heroMatchesSearch:function(h,q){if(!q){return true;}
const config=window.AFKJ.config;const tokens=q.split(/\s+/).filter(Boolean);return tokens.every(function(token){const meta=window.AFKJ.tiers.roleCategoryMeta(h.roleCategory)||config.ROLE_CATEGORY_META[h.roleCategory];const roleLabel=meta?meta.label:"";return(h.name.toLowerCase().indexOf(token)!==-1||(h.faction||"").toLowerCase().indexOf(token)!==-1||(h.class||"").toLowerCase().indexOf(token)!==-1||roleLabel.toLowerCase().indexOf(token)!==-1);});},filteredHeroes:function(){const self=this;const state=window.AFKJ.state;const q=(state.dom.searchInput.value||"").trim().toLowerCase();return state.heroes.filter(function(h){if(state.activeFaction&&h.faction!==state.activeFaction){return false;}
if(state.activeClass&&h.class!==state.activeClass){return false;}
if(state.activeRole&&h.roleCategory!==state.activeRole){return false;}
if(!self.heroMatchesSearch(h,q)){return false;}
return true;});},filteredHeroNames:function(){const names={};this.filteredHeroes().forEach(function(h){names[h.name]=true;});return names;}};window.AFKJ=window.AFKJ||{};window.AFKJ.state={BASE:"",heroes:[],heroesMeta:{},heroBySlug:Object.create(null),heroByName:Object.create(null),heroSectionsLoaded:false,counterFilterCombos:Object.create(null),pendingListFilterMap:null,activeFaction:"",activeClass:"",activeRole:"",viewMode:"grid",csvHeaders:[],csvRows:[],listColumnsById:Object.create(null),sortColumn:0,sortDir:1,csvColumnFilters:{},csvColumnFilterCombine:{},csvColumnFilterOptions:[],openColumnFilter:-1,csvColumnWidths:[],columnWidthsLocked:false,detailHero:null,closeSkillCardPopover:function(){},mixSlots:[null,null,null,null,null],mixMapId:"arena-1",mixPlayerSide:"attack",mixArenaMode:"classic",mixEquipmentLevel:900,mixSides:{attack:{placements:{},starterArtifactId:"awakening",seasonalArtifactId:null},defense:{placements:{},starterArtifactId:"awakening",seasonalArtifactId:null},},mixMapsData:null,mixTargetingData:null,mixArtifacts:[],mixPhantimals:[],mixFocus:{cc:false,ccImmunity:false,sustain:false,speed:false,noUltimate:false,},mixMode:"pvp",mixSynergyIndex:{},mixConfig:{},mixRoleProminence:{},mixContextSide:null,mixContextTileKey:null,mixContextGridSlug:null,mixSlotLastTap:null,dom:{gridView:null,listView:null,mixView:null,heroesView:null,heroesConfiguredSection:null,heroesUnconfiguredSection:null,heroesConfiguredGrid:null,heroesUnconfiguredGrid:null,heroesConfiguredCount:null,heroesUnconfiguredCount:null,heroesConfiguredEmpty:null,heroesUnconfiguredEmpty:null,detailView:null,heroGrid:null,mixHeroGrid:null,mixMapContainer:null,mixMapActionsLeft:null,mixSimResultPanel:null,mixMapPreset:null,mixMapFeedback:null,mixArtifactAttack:null,mixArtifactDefense:null,mixFactionBonusAttack:null,mixFactionBonusDefense:null,mixSideCountAttack:null,mixSideCountDefense:null,mixClearSideBtn:null,mixClearAllBtn:null,mixEmptyState:null,heroDetail:null,emptyState:null,listEmptyState:null,heroesTableHead:null,heroesTableBody:null,heroesTable:null,searchInput:null,filtersPanel:null,filtersEl:null,filtersToggle:null,filtersToggleLabel:null,headerBack:null,viewToggle:null,themeToggle:null,siteHeader:null,}};window.AFKJ=window.AFKJ||{};(function(){const utils=window.AFKJ.utils;const config=window.AFKJ.config;const escapeHtml=utils.escapeHtml.bind(utils);const QUALITY_CLASS={high:"chip-q-high",average:"chip-q-medium",low:"chip-q-low",};const SKILL_OVERVIEW_SPEED_LABELS={speed:true,"first cast speed":true,};const SPEED_CLASS={slow:"chip-s-slow",average:"chip-s-normal",fast:"chip-s-fast",};const SPEED_EMOJI={slow:"🐢",average:"🚶",fast:"🚀",};const QUALITY_EMOJI={high:"⬆️",average:"➡️",low:"⬇️",};const CC_DURATION_LABEL={low:"short",average:"average",high:"long",};const QUALITY_TOOLTIPS={high:"Top third across the roster for this effect.",average:"Middle band across the roster with the same effect label.",low:"Below average across the roster for this effect type.",};const CLASS_RANK_TOOLTIPS={high:"Top third within this hero's class.",average:"Middle third within this hero's class.",low:"Bottom third within this hero's class.",};const SPEED_TOOLTIPS={slow:"Slow to cast: longer cooldown, initial delay, or ultimate energy fill time.",average:"Typical cast timing for this skill group across the roster.",fast:"Quick to cast: short delay, low cooldown, or battle-start override.",};const WALK_SPEED_STYLE={zero:"chip-s-slow",slow:"chip-s-slow",normal:"chip-s-normal",fast:"chip-s-fast",veryfast:"chip-s-fast",};const WALK_SPEED_EMOJI={zero:"🛑",slow:"🐢",normal:"🚶",fast:"💨",veryfast:"⚡",};const WALK_SPEED_TOOLTIPS={zero:"Base walk speed: zero (does not walk).",slow:"Base walk speed: slow.",normal:"Base walk speed: normal.",fast:"Base walk speed: fast.",veryfast:"Base walk speed: very fast.",};const SIGNATURE_FUEL_TOOLTIP="Signature skill casts slowly; Haste and Energy recovery buffs are especially valuable.";const TARGETING_RANK={"all units":70,global:65,area:60,path:55,arc:50,"multiple targets":40,allies:35,enemies:35,"single target":30,self:20,};const MOVEMENT_DEFINITIONS={stationary:{emoji:"📍",cls:"chip-movement"},moving:{emoji:"🏃",cls:"chip-movement"},"mostly stationary":{emoji:"🚶",cls:"chip-movement"},"high movement":{emoji:"💨",cls:"chip-movement"},"moving / stationary":{emoji:"↔️",cls:"chip-movement"},};const MOVEMENT_KEYS=Object.keys(MOVEMENT_DEFINITIONS).sort(function(a,b){return b.length-a.length;});const TARGETING_PHRASES=[{re:/\bMultiple targets\b/gi,key:"multiple targets"},{re:/\bSingle target\b/gi,key:"single target"},{re:/\bAll units\b/gi,key:"all units"},{re:/\bEnemies\b/gi,key:"enemies"},{re:/\bGlobal\b/gi,key:"global"},{re:/\bOn Skill\b/gi,key:"on skill"},{re:/\bAll summons\b/gi,key:"all summons"},{re:/\bOwned summons\b/gi,key:"owned summons"},{re:/\bSummons only\b/gi,key:"owned summons"},{re:/\bArea\b/g,key:"area"},{re:/\bArc\b/g,key:"arc"},{re:/\bpath\b/gi,key:"path"},{re:/\bSelf\b/g,key:"self"},];const STAT_KEYS=Object.keys(config.TAG_DEFINITIONS).filter(function(key){const cls=config.TAG_DEFINITIONS[key].cls;return cls&&cls.indexOf("chip-stat")!==-1;}).sort(function(a,b){return b.length-a.length;});const HEAL_CHIP_KEYS=["Direct healing","Healing over time","HoT","Healing"].sort(function(a,b){return b.length-a.length;});const TAG_DEFINITIONS_BY_LOWER=Object.create(null);Object.keys(config.TAG_DEFINITIONS).forEach(function(key){const lower=key.toLowerCase();if(!TAG_DEFINITIONS_BY_LOWER[lower]){TAG_DEFINITIONS_BY_LOWER[lower]=key;}});const CC_FAMILY_CHIP_KEYS=Object.keys(config.TAG_DEFINITIONS).filter(function(key){return isCcFamilyChipClass(config.TAG_DEFINITIONS[key].cls);}).sort(function(a,b){return b.length-a.length;});function healingChipDisplay(text){if(text==="Healing over time"){return"HoT";}
return text;}
function tryMergeTrailingLabel(before,indicator){const match=before.match(/(^|[\s,])([\w][\w\s]*?)\s+$/);if(!match){return null;}
const prefix=before.slice(0,match.index)+match[1];const label=match[2].trim();const merged=window.AFKJ.chips.mergeLabelWithIndicator(label,indicator.trim());if(!merged){return null;}
return escapeHtml(prefix)+merged;}
function renderCharacterPill(name){const utils=window.AFKJ.utils;const state=window.AFKJ.state;const hero=Object.hasOwn(state.heroByName,name)?state.heroByName[name]:null;if(!hero){return escapeHtml(name);}
const factionKey=utils.factionDataKey(hero.faction);const factionClass=utils.factionClass(hero.faction);const portraitSrc=utils.assetUrl(utils.characterPortraitPath(hero));const href=utils.escapeHtml(utils.heroUrl(hero.slug));const slugAttr=utils.escapeHtml(hero.slug);const nameHtml=utils.escapeHtml(name);return('<a href="'+
href+'" class="character-pill hero-link '+
factionClass+'" data-faction="'+
utils.escapeHtml(factionKey)+'" data-slug="'+
slugAttr+'">'+'<span class="character-pill-hex" aria-hidden="true">'+'<span class="character-pill-hex-wrap">'+'<span class="character-pill-hex-inner">'+'<img class="character-pill-hex-icon" src="'+
utils.escapeHtml(portraitSrc)+'" alt="" loading="lazy" onerror="this.style.opacity=0.3">'+"</span></span></span>"+'<span class="character-pill-name">'+
nameHtml+"</span></a>");}
function renderInline(text){const parts=[];let last=0;const re=/`([^`]+)`|\[\[([^\]]+)\]\]/g;let match;while((match=re.exec(text))){const backtickLabel=match[1];const heroName=match[2];if(backtickLabel!==undefined){const merged=tryMergeTrailingLabel(text.slice(last,match.index),backtickLabel);if(merged){parts.push(merged);}else{parts.push(escapeHtml(text.slice(last,match.index)));parts.push(window.AFKJ.chips.formatTag(backtickLabel));}}else{parts.push(escapeHtml(text.slice(last,match.index)));if(heroName.indexOf("filter:")===0){parts.push(renderFilterComboChips(heroName.slice(7)));}else{parts.push(renderCharacterPill(heroName));}}
last=match.index+match[0].length;}
parts.push(escapeHtml(text.slice(last)));let out=parts.join("");out=out.replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>");return out;}
function conditionalTooltip(text){const lower=text.toLowerCase();if(lower.indexOf("conditional (frequent)")!==-1){return"Often applies in a fight; magnitude is not reduced.";}
if(lower.indexOf("conditional (rare)")!==-1){return"Situational or once per battle; magnitude is lowered by two steps.";}
return"";}
function chipTipAttrs(tooltip){if(!tooltip){return"";}
return(' data-tip="'+
escapeHtml(tooltip)+'" tabindex="0" role="button" aria-describedby="chip-tooltip"');}
function chipTipHtmlAttrs(tooltipHtml){if(!tooltipHtml){return"";}
return(' data-tip-html="'+
escapeHtml(tooltipHtml)+'" tabindex="0" role="button" aria-describedby="chip-tooltip"');}
function normalizeToken(text){return text.replace(/\u200b/g,"").trim();}
function normalizeSummaryText(text){return text.replace(/\s+/g," ").trim();}
function splitSummarySegments(text){return normalizeSummaryText(text).split(/\s*(?:—|–)\s*/).map(function(s){return s.trim();}).filter(Boolean);}
function isInsideHtmlTag(html,index){const before=html.slice(0,index);const lastOpen=before.lastIndexOf("<");const lastClose=before.lastIndexOf(">");return lastOpen>lastClose;}
function isInsideSpanClass(html,index,className,prefix){const before=html.slice(0,index);const openTag='<span class="'+className+(prefix?"":'"');let openPos=-1;let searchFrom=0;for(;;){const idx=before.indexOf(openTag,searchFrom);if(idx===-1){break;}
openPos=idx;searchFrom=idx+1;}
if(openPos===-1){return false;}
const closePos=before.indexOf("</span>",openPos);return closePos===-1||closePos>=index;}
function isInsideChipSpan(html,index){return isInsideSpanClass(html,index,"chip",true);}
function isInsideSkillInlineStat(html,index){return isInsideSpanClass(html,index,"skill-inline-stat");}
function isInsideSkillInlineTime(html,index){return isInsideSpanClass(html,index,"skill-inline-time");}
function isInsideSkillInlineNum(html,index){return isInsideStrong(html,index)||isInsideSpanClass(html,index,"skill-inline-num");}
function isInsideStrong(html,index){const before=html.slice(0,index);const openPos=before.lastIndexOf("<strong");if(openPos===-1){return false;}
const closePos=before.indexOf("</strong>",openPos);return closePos===-1||closePos>=index;}
function boldSkillNumericTokens(html){return replaceOutsideChips(html,/(?:[×x*]\s*)?[+\-−]?\d+(?:\.\d+)?(?:%|s\b)?(?:\s*[×x*÷/]\s*(?:[×x*]\s*)?[+\-−]?\d+(?:\.\d+)?(?:%|s\b)?)*/g,function(match){return'<strong class="skill-inline-num">'+match+"</strong>";});}
function isTagNameBoundary(ch){return(!ch||ch===">"||ch==="/"||ch===" "||ch==="\t"||ch==="\n"||ch==="\r");}
function buildOutsideChipsMask(html){const len=html.length;const mask=new Uint8Array(len);const spanStack=[];let protectedSpanCount=0;let strongDepth=0;let inTag=false;for(let i=0;i<len;i++){const code=html.charCodeAt(i);if(code===60){inTag=true;if(html.startsWith("<span",i)&&isTagNameBoundary(html[i+5])){const isProtected=html.startsWith('<span class="chip',i)||html.startsWith('<span class="skill-inline-stat"',i)||html.startsWith('<span class="skill-inline-time"',i)||html.startsWith('<span class="skill-inline-num"',i);spanStack.push(isProtected);if(isProtected){protectedSpanCount+=1;}}else if(html.startsWith("</span>",i)){if(spanStack.length>0&&spanStack.pop()){protectedSpanCount-=1;}}else if(html.startsWith("<strong",i)&&isTagNameBoundary(html[i+7])){strongDepth+=1;}else if(html.startsWith("</strong>",i)){if(strongDepth>0){strongDepth-=1;}}}
if(inTag||protectedSpanCount>0||strongDepth>0){mask[i]=1;}
if(code===62){inTag=false;}}
return mask;}
function replaceOutsideChips(text,re,replacer){if(text.indexOf("<")===-1){return text.replace(re,replacer);}
const mask=buildOutsideChipsMask(text);return text.replace(re,function(){const args=Array.prototype.slice.call(arguments);const offset=args[args.length-2];const match=args[0];if(mask[offset]){return match;}
return replacer.apply(null,args);});}
function enhancePlainTargetingInHtml(html){let out=html;TARGETING_PHRASES.forEach(function(entry){out=out.replace(entry.re,function(match,offset){if(isInsideHtmlTag(out,offset)||isInsideChipSpan(out,offset)){return match;}
const def=config.TARGETING_DEFINITIONS[entry.key];if(!def){return match;}
return window.AFKJ.chips.chipSpan(def.emoji,match,def.cls);});});return out;}
function targetingTokenMeta(token){const text=normalizeToken(token);if(!text){return null;}
const lower=text.toLowerCase();const def=Object.hasOwn(config.TARGETING_DEFINITIONS,lower)?config.TARGETING_DEFINITIONS[lower]:null;if(!def){return null;}
return{emoji:def.emoji,text:text,cls:def.cls,rank:TARGETING_RANK[lower]||0,};}
function renderStackedTargetingTipHtml(metas){return('<div class="chip-stacked-tip">'+
metas.map(function(meta){return('<span class="chip '+
meta.cls+'">'+
meta.emoji+" "+
escapeHtml(chipDisplayLabel(meta.text))+"</span>");}).join("")+"</div>");}
function renderStackedTargetingPill(tokens,tipHtmlOverride){const metas=tokens.map(function(token){return targetingTokenMeta(token);}).filter(Boolean).sort(function(a,b){return b.rank-a.rank;});if(!metas.length){return"";}
if(metas.length===1){const only=metas[0];return chipSpan(only.emoji,only.text,only.cls);}
const segmentsHtml=metas.map(function(meta,index){const isFirst=index===0;const content=isFirst?meta.emoji+" "+escapeHtml(chipDisplayLabel(meta.text)):meta.emoji;return('<span class="chip-stacked-seg '+
meta.cls+
(isFirst?" chip-stacked-first":" chip-stacked-icon")+'">'+
content+"</span>");}).join("");const tipHtml=tipHtmlOverride||renderStackedTargetingTipHtml(metas);return('<span class="chip chip-stacked chip-has-tip" data-tip-html="'+
escapeHtml(tipHtml)+'" tabindex="0" role="button" aria-describedby="chip-tooltip">'+
segmentsHtml+"</span>");}
function chipifyTargetingSegment(segment){const normalized=unwrapBackticks(segment.trim());if(!normalized){return"";}
const parts=normalized.split(/\s*,\s*/).map(function(part){return normalizeToken(part);}).filter(Boolean);if(parts.length>1&&parts.every(function(part){return targetingTokenMeta(part);})){return renderStackedTargetingPill(parts);}
return parts.map(function(part){return tokenToHtml(part);}).join(" ");}
function chipDisplayLabel(text){const trimmed=(text||"").trim();if(!trimmed){return trimmed;}
if(trimmed==="Healing over time"){return"HoT";}
const lower=trimmed.toLowerCase();if(lower.indexOf("conditional (frequent)")!==-1){return"conditional (frequent)";}
if(lower.indexOf("conditional (rare)")!==-1){return"conditional (rare)";}
if(trimmed==="Max HP-based damage"){return"Max HP damage";}
const statModifierDisplay={"Damage taken":"DMG taken","Magic damage":"Magic DMG","Damage dealt":"DMG dealt",};if(Object.prototype.hasOwnProperty.call(statModifierDisplay,trimmed)){return statModifierDisplay[trimmed];}
return trimmed;}
function skillCardTargetingDisplayLabel(text){const trimmed=(text||"").trim();const lower=trimmed.toLowerCase();const short={"all units":"all","multiple targets":"multiple","single target":"single",};if(Object.prototype.hasOwnProperty.call(short,lower)){return short[lower];}
return chipDisplayLabel(trimmed);}
function targetingDisplayLabel(text,skillCardDisplay){if(skillCardDisplay){return skillCardTargetingDisplayLabel(text);}
return chipDisplayLabel(text);}
function chipSpan(emoji,text,cls,tooltip){const tipAttr=chipTipAttrs(tooltip);const tipCls=tooltip?" chip-has-tip":"";return('<span class="chip '+
cls+
tipCls+'"'+
tipAttr+">"+
(emoji?emoji+" ":"")+
escapeHtml(chipDisplayLabel(text))+"</span>");}
function behaviorTagTooltip(tag){return config.BEHAVIOR_TAG_TOOLTIPS[tag]||"";}
function behaviorTagDefinition(tag){return config.TAG_DEFINITIONS[tag]||null;}
function behaviorTagChip(tag,withTooltip){const def=behaviorTagDefinition(tag);const emoji=def?def.emoji:"🏷️";const tooltip=withTooltip?behaviorTagTooltip(tag):"";return chipSpan(emoji,tag.trim(),"chip-behavior-tag",tooltip);}
function filterColumnEmoji(columnLabel){const key=exactTagDefinitionKey(columnLabel);if(key&&config.TAG_DEFINITIONS[key]){return config.TAG_DEFINITIONS[key].emoji;}
const dmgEmojis={"Magic DMG":config.TAG_DEFINITIONS.Magic.emoji,"Physical DMG":config.TAG_DEFINITIONS.Physical.emoji,"True DMG":config.TAG_DEFINITIONS["True damage"].emoji,};return dmgEmojis[columnLabel]||"";}
function behaviorTagIdForComboChip(combo,chipIndex){const spec=combo.filters&&combo.filters["Behavior tags"];if(!spec||!spec.values||!spec.values.length){return null;}
const chip=combo.chips[chipIndex];if(!chip||chip.style!=="behavior-tag"){return null;}
let behaviorIdx=0;for(let i=0;i<chipIndex;i++){if(combo.chips[i].style==="behavior-tag"){behaviorIdx+=1;}}
const values=spec.values;return values[Math.min(behaviorIdx,values.length-1)];}
function renderFilterComboChip(chip,combo,chipIndex){const cls=chip.style==="behavior-tag"?"chip-behavior-tag":"chip-filter-column";let emoji="";let tooltip="";if(chip.style==="behavior-tag"){const tagId=behaviorTagIdForComboChip(combo,chipIndex);const def=tagId?behaviorTagDefinition(tagId):null;emoji=def?def.emoji:"🏷️";tooltip=tagId?behaviorTagTooltip(tagId):"";}else{emoji=filterColumnEmoji(chip.label);}
return chipSpan(emoji,chip.label,cls,tooltip);}
function renderFilterComboChips(comboId){const combos=window.AFKJ.state.counterFilterCombos||{};const combo=Object.hasOwn(combos,comboId)?combos[comboId]:null;if(!combo||!combo.chips||!combo.chips.length){return escapeHtml("[[filter:"+comboId+"]]");}
const listFilters=window.AFKJ.listFilters;const href=listFilters?listFilters.comboDeepLinkById(comboId):"#";const hrefAttr=escapeHtml(href);return combo.chips.map(function(chip,chipIndex){const inner=renderFilterComboChip(chip,combo,chipIndex);return('<a href="'+
hrefAttr+'" class="chip-filter-link">'+
inner+"</a>");}).join(" ");}
function isSpeedMetricLabel(label){return SKILL_OVERVIEW_SPEED_LABELS[label.toLowerCase()]||false;}
function qualityIndicatorMeta(value,isCc){const lower=value.toLowerCase();if(!QUALITY_CLASS[lower]){return null;}
return{cls:"chip-quality "+QUALITY_CLASS[lower],label:isCc?CC_DURATION_LABEL[lower]:lower,tooltip:QUALITY_TOOLTIPS[lower],emoji:"",};}
function targetingIndicatorMeta(targeting){const lower=(targeting||"").trim().toLowerCase();if(lower==="all summons"){return{cls:"chip-target",label:"summons",tooltip:"",emoji:"🐾",};}
if(lower==="owned summons"||lower==="own summons"||lower==="summon"||lower==="summons only"){return{cls:"chip-target",label:"owned",tooltip:"",emoji:"🐾",};}
const def=Object.hasOwn(config.TARGETING_DEFINITIONS,lower)?config.TARGETING_DEFINITIONS[lower]:null;if(def){const label=lower==="self"?"Self":lower==="all units"?"All units":lower==="multiple targets"?"Multiple targets":lower==="single target"?"Single target":lower==="path"?"path":targeting.trim();return{cls:def.cls,label:label,tooltip:"",emoji:def.emoji,};}
return null;}
function resolveIndicatorMeta(label,indicator,isCc){if(isSpeedMetricLabel(label)){return(speedIndicatorMeta(indicator)||qualityIndicatorMeta(indicator,isCc));}
return(qualityIndicatorMeta(indicator,isCc)||speedIndicatorMeta(indicator));}
function speedIndicatorMeta(value){const lower=value.toLowerCase();if(!SPEED_CLASS[lower]){return null;}
return{cls:"chip-speed "+SPEED_CLASS[lower],label:lower,tooltip:SPEED_TOOLTIPS[lower],emoji:SPEED_EMOJI[lower],};}
function walkSpeedIndicatorMeta(value){const lower=String(value||"").trim().toLowerCase();if(!WALK_SPEED_STYLE[lower]){return null;}
return{cls:"chip-speed "+WALK_SPEED_STYLE[lower],label:lower,tooltip:WALK_SPEED_TOOLTIPS[lower],emoji:WALK_SPEED_EMOJI[lower],};}
function movementChipMeta(label){const trimmed=String(label||"").trim();if(!trimmed){return null;}
const lower=trimmed.toLowerCase();for(let i=0;i<MOVEMENT_KEYS.length;i++){const key=MOVEMENT_KEYS[i];if(lower===key.toLowerCase()){const def=MOVEMENT_DEFINITIONS[key];return{emoji:def.emoji,text:trimmed,cls:def.cls,};}}
return null;}
function mergeMovementWithWalkSpeed(movementLabel,walkSpeed){const walkMeta=walkSpeedIndicatorMeta(walkSpeed);if(!walkMeta){return null;}
const moveMeta=movementChipMeta(movementLabel);if(moveMeta){return formatMergedIndicator({hasIcon:true,emoji:moveMeta.emoji,text:moveMeta.text,cls:moveMeta.cls,tierSuffix:"",},walkMeta);}
return formatMergedIndicator({textOnly:movementLabel,tierSuffix:""},walkMeta);}
function isCcChipClass(cls){return cls==="chip-cc";}
function isCcFamilyChipClass(cls){return cls==="chip-cc"||cls==="chip-anti-cc";}
function ccFamilyChipKeys(){return CC_FAMILY_CHIP_KEYS;}
function exactTagDefinitionKey(label){const trimmed=label.trim();if(!trimmed){return null;}
if(Object.hasOwn(config.TAG_DEFINITIONS,trimmed)){return trimmed;}
const labelLower=trimmed.toLowerCase();if(labelLower==="max hp-based damage"||labelLower==="max hp damage"){return"Max HP damage";}
return TAG_DEFINITIONS_BY_LOWER[labelLower]||null;}
function isStatModifierLabel(label){const t=(label||"").trim();return(t==="Damage taken"||t==="Magic damage"||t==="Damage dealt"||t==="Energy");}
function effectLabelPolarity(label){const trimmed=(label||"").trim().toLowerCase();if(trimmed.endsWith(" debuff")){return"debuff";}
if(trimmed.endsWith(" buff")){return"buff";}
return null;}
const BUFF_DISPLAY_EFFECT_CHIPS={"Damage taken":{emoji:"🛡️",cls:"chip-stat"},"Magic damage":{emoji:"🪄",cls:"chip-stat"},"Damage dealt":{emoji:"⚔️",cls:"chip-stat"},"Ranged damage":{emoji:"🏹",cls:"chip-stat"},"Basic stats":{emoji:"📈",cls:"chip-stat"},};function effectChipClassForPolarity(polarity,fallbackCls){if(polarity==="debuff"){return"chip-debuff";}
if(polarity==="buff"){if(fallbackCls&&fallbackCls.indexOf("chip-debuff")!==-1){return"chip-stat";}
if(!fallbackCls||fallbackCls==="chip-generic"||fallbackCls.indexOf("chip-stat")!==-1){return"chip-stat";}
return fallbackCls;}
return fallbackCls||"chip-generic";}
function resolveLeadingChip(label,polarity){const trimmed=label.trim();if(!trimmed){return{textOnly:"",remainder:"",isCc:false};}
if(polarity==="buff"&&BUFF_DISPLAY_EFFECT_CHIPS[trimmed]){const buff=BUFF_DISPLAY_EFFECT_CHIPS[trimmed];return{emoji:buff.emoji,text:trimmed,cls:effectChipClassForPolarity("buff",buff.cls),isCc:false,remainder:"",};}
if(polarity==="debuff"){const debuffKey=exactTagDefinitionKey(trimmed);if(debuffKey&&config.TAG_DEFINITIONS[debuffKey]){const def=config.TAG_DEFINITIONS[debuffKey];return{emoji:def.emoji,text:debuffKey,cls:effectChipClassForPolarity("debuff",def.cls),isCc:isCcChipClass(def.cls),remainder:"",};}}
const exactKey=exactTagDefinitionKey(trimmed);if(exactKey){const def=config.TAG_DEFINITIONS[exactKey];const resolvedPolarity=polarity||effectLabelPolarity(exactKey);return{emoji:def.emoji,text:exactKey,cls:effectChipClassForPolarity(resolvedPolarity,def.cls),isCc:isCcChipClass(def.cls),remainder:"",};}
const ccKeys=ccFamilyChipKeys();const labelLower=trimmed.toLowerCase();for(let i=0;i<ccKeys.length;i++){const cc=ccKeys[i];const ccLower=cc.toLowerCase();if(labelLower===ccLower||labelLower.startsWith(ccLower+" ")||labelLower.startsWith(ccLower+" HP")){const def=config.TAG_DEFINITIONS[cc];return{emoji:def.emoji,text:cc,cls:def.cls,isCc:isCcChipClass(def.cls),remainder:trimmed.slice(cc.length),};}}
for(let i=0;i<STAT_KEYS.length;i++){const stat=STAT_KEYS[i];const statLower=stat.toLowerCase();if(labelLower===statLower||labelLower.startsWith(statLower+" ")){const def=config.TAG_DEFINITIONS[stat];return{emoji:def.emoji,text:stat,cls:effectChipClassForPolarity(polarity,def.cls),isCc:isCcChipClass(def.cls),remainder:trimmed.slice(stat.length),};}}
for(let i=0;i<HEAL_CHIP_KEYS.length;i++){const heal=HEAL_CHIP_KEYS[i];const healLower=heal.toLowerCase();if(labelLower===healLower||labelLower.startsWith(healLower+" ")){const def=config.TAG_DEFINITIONS[heal];return{emoji:def.emoji,text:healingChipDisplay(heal),cls:def.cls,isCc:false,remainder:trimmed.slice(heal.length),};}}
return{textOnly:trimmed,remainder:"",isCc:false};}
function effectChipRemainder(remainder){const trimmed=(remainder||"").trim().toLowerCase();if(trimmed==="buff"||trimmed==="debuff"){return"";}
if(!remainder){return"";}
const raw=remainder.trim();if(raw.startsWith("via")||raw.startsWith("on")){return" "+raw;}
if(raw.startsWith("to allies")||raw.startsWith("to summons")){return" "+raw;}
return remainder||"";}
function shortAscensionTierName(tierName){const trimmed=tierName.trim();if(trimmed.startsWith("(")&&trimmed.endsWith(")")){const core=trimmed.slice(1,-1).trim();const lower=core.toLowerCase();if(lower.startsWith("ex+")){return core;}
if(lower==="legendary+"){return"L+";}
if(lower==="mythic+"){return"M+";}
if(lower==="supreme+"){return"S+";}
if(lower==="supreme+ lv2"){return"S+2";}
return core;}
return trimmed;}
function formatAscensionTierDisplay(tierSuffix){if(!tierSuffix){return"";}
const short=shortAscensionTierName(tierSuffix);return('<sup class="chip-tier-badge" title="Unlocks at '+
escapeHtml(tierSuffix)+'">'+
escapeHtml(short)+"</sup>");}
function targetingSegmentCompact(iconOnlyTargeting,index,segmentCount){if(iconOnlyTargeting){return segmentCount>1;}
return index>0;}
function formatMergedIndicator(left,indicatorMeta,iconOnlyRight,skillCardDisplay){let leftHtml;if(left.hasIcon){leftHtml='<span class="chip-merged-left '+
left.cls+'">'+
left.emoji+" "+
escapeHtml(chipDisplayLabel(left.text))+
formatAscensionTierDisplay(left.tierSuffix)+"</span>";}else{const leftTipAttrs=left.tooltipHtml?' chip-has-tip"'+chipTipHtmlAttrs(left.tooltipHtml):left.tooltip?' chip-has-tip"'+chipTipAttrs(left.tooltip):'"';leftHtml='<span class="chip-merged-left chip-merged-label'+
leftTipAttrs+">"+
escapeHtml(chipDisplayLabel(left.textOnly))+
formatAscensionTierDisplay(left.tierSuffix)+"</span>";}
const showLabel=!iconOnlyRight;const emojiPart=indicatorMeta.emoji?indicatorMeta.emoji+(showLabel&&indicatorMeta.label?" ":""):"";const rightTitle=iconOnlyRight&&indicatorMeta.label?' title="'+escapeHtml(indicatorMeta.label)+'"':"";const rightAttrs=' class="chip-merged-right '+
indicatorMeta.cls+
(indicatorMeta.tooltip?" chip-has-tip":"")+'"'+
rightTitle+
(indicatorMeta.tooltip?chipTipAttrs(indicatorMeta.tooltip):"");const rightHtml="<span"+
rightAttrs+">"+
emojiPart+
(showLabel?escapeHtml(targetingDisplayLabel(indicatorMeta.label,skillCardDisplay)):"")+"</span>";return('<span class="chip chip-merged">'+
leftHtml+'<span class="chip-merged-sep" aria-hidden="true">|</span>'+
rightHtml+"</span>");}
function formatLeadingWithIndicator(label,indicatorMeta,opts){const options=opts||{};const tierSuffix=options.tierSuffix||"";const iconOnlyRight=Boolean(options.iconOnlyRight);const skillCardDisplay=Boolean(options.skillCardDisplay);if(options.withIcon===false){return formatMergedIndicator({textOnly:label,tierSuffix:tierSuffix},indicatorMeta,iconOnlyRight,skillCardDisplay);}
const leading=options.leading||resolveLeadingChip(label,options.polarity);if(leading.emoji){const merged=formatMergedIndicator({hasIcon:true,emoji:leading.emoji,text:leading.text,cls:leading.cls,tierSuffix:tierSuffix,},indicatorMeta,iconOnlyRight,skillCardDisplay);return options.appendRemainder===false?merged:merged+escapeHtml(effectChipRemainder(leading.remainder));}
return formatMergedIndicator({textOnly:label,tierSuffix:tierSuffix},indicatorMeta,iconOnlyRight,skillCardDisplay);}
function mergeLabelWithIndicator(label,indicator,tierSuffix,polarity){const leading=resolveLeadingChip(label,polarity);const meta=resolveIndicatorMeta(label,indicator,leading.isCc);if(!meta){return null;}
return formatLeadingWithIndicator(label,meta,{leading:leading,tierSuffix:tierSuffix,});}
function mergeEffectWithQuality(effectLabel,qualityValue,tierSuffix,polarity){const leading=resolveLeadingChip(effectLabel,polarity);const qualityMeta=qualityIndicatorMeta(qualityValue,leading.isCc);if(!qualityMeta){return null;}
return formatLeadingWithIndicator(effectLabel,qualityMeta,{leading:leading,tierSuffix:tierSuffix,});}
function classRankIndicatorMeta(value){const lower=(value||"").trim().toLowerCase();if(!QUALITY_CLASS[lower]){return null;}
return{cls:"chip-quality "+QUALITY_CLASS[lower],label:lower,tooltip:CLASS_RANK_TOOLTIPS[lower],emoji:"",};}
function statCategoryCoversHeading(label){return(label||"").replace(/ Stats$/," stats")+" cover:";}
function formatStatCategoryCoversTooltip(label,covers){if(!covers||!covers.length){return"";}
const items=covers.map(function(stat){return"<li>"+escapeHtml(stat)+"</li>";}).join("");return('<div class="stat-category-covers-tip">'+'<p class="stat-category-covers-tip__heading">'+
escapeHtml(statCategoryCoversHeading(label))+"</p>"+'<ul class="stat-category-covers-tip__list">'+
items+"</ul>"+"</div>");}
function renderClassRankCategoryPill(entry){const qualityMeta=classRankIndicatorMeta(entry.rank);if(!qualityMeta){return"";}
return formatMergedIndicator({textOnly:entry.label,tierSuffix:"",tooltipHtml:formatStatCategoryCoversTooltip(entry.label,entry.covers),},qualityMeta);}
function renderClassRankMergedPill(label,rank,polarity,withIcon){const qualityMeta=classRankIndicatorMeta(rank);if(!qualityMeta){return"";}
return formatLeadingWithIndicator(label,qualityMeta,{polarity:polarity,withIcon:withIcon,});}
function mergeEffectWithTargeting(effectLabel,targeting,tierSuffix,polarity){const targetingMeta=targetingIndicatorMeta(targeting);if(!targetingMeta){return null;}
return formatLeadingWithIndicator(effectLabel,targetingMeta,{polarity:polarity,tierSuffix:tierSuffix,skillCardDisplay:true,});}
function tryChipify(token){const text=normalizeToken(token);if(!text){return null;}
const lower=text.toLowerCase();if(QUALITY_CLASS[lower]){return formatTag(text);}
if(lower==="signature fuel"){return formatTag(text);}
const targeting=Object.hasOwn(config.TARGETING_DEFINITIONS,lower)?config.TARGETING_DEFINITIONS[lower]:null;if(targeting){return chipSpan(targeting.emoji,text,targeting.cls);}
const tagKey=exactTagDefinitionKey(text);if(tagKey){const def=config.TAG_DEFINITIONS[tagKey];return chipSpan(def.emoji,healingChipDisplay(tagKey),def.cls);}
return null;}
function tokenToHtml(token){const chip=tryChipify(token);return chip!==null?chip:escapeHtml(token.trim());}
function extractChipHtml(html){if(!html||html.indexOf('<span class="chip')!==0){return null;}
const end=html.indexOf("</span>");if(end===-1){return null;}
return html.slice(0,end+7);}
function chipifyEffectName(name,polarity){const parsed=parseEffectLabelParts(name);const label=parsed.base;const tier=parsed.tier;if(label.indexOf(" via ")===-1){return renderStandaloneEffectChip(label,tier,polarity);}
const viaIdx=label.indexOf(" via ");const left=label.slice(0,viaIdx).trim();const right=label.slice(viaIdx+5).trim();const leftChip=chipifyLeadingStat(left);const rightChip=chipifyLeadingStat(right);if(leftChip!==null||rightChip!==null){let leftHtml=leftChip!==null?leftChip:escapeHtml(left);let rightHtml=rightChip!==null?rightChip:escapeHtml(right);if(tier){const leftOnly=extractChipHtml(leftHtml);const rightOnly=extractChipHtml(rightHtml);if(leftOnly){leftHtml=injectTierIntoChipHtml(leftOnly,tier)+leftHtml.slice(leftOnly.length);}else if(rightOnly){rightHtml=injectTierIntoChipHtml(rightOnly,tier)+rightHtml.slice(rightOnly.length);}else{leftHtml+=formatAscensionTierDisplay(tier);}}
return leftHtml+" via "+rightHtml;}
return renderStandaloneEffectChip(label,tier,polarity);}
function chipifyLeadingCcType(label){const ccKeys=ccFamilyChipKeys();const labelLower=label.toLowerCase();for(let i=0;i<ccKeys.length;i++){const cc=ccKeys[i];const ccLower=cc.toLowerCase();if(labelLower===ccLower){return tryChipify(cc);}
if(labelLower.startsWith(ccLower+" ")||labelLower.startsWith(ccLower+" HP")){return tryChipify(cc)+escapeHtml(label.slice(cc.length));}}
return null;}
function chipifyLeadingStat(label){const exactKey=exactTagDefinitionKey(label);if(exactKey){return tryChipify(exactKey);}
const labelLower=label.toLowerCase();for(let i=0;i<STAT_KEYS.length;i++){const stat=STAT_KEYS[i];const statLower=stat.toLowerCase();if(labelLower===statLower){return tryChipify(stat);}
if(labelLower.startsWith(statLower+" ")){return tryChipify(stat)+escapeHtml(label.slice(stat.length));}}
return null;}
function unwrapBackticks(text){const trimmed=text.trim();const match=trimmed.match(/^`([^`]+)`$/);return match?match[1].trim():trimmed;}
function promoteStrongToDamageChips(html){return html.replace(/<strong>([^<]+)<\/strong>/g,function(_match,name){const chip=tryChipify(name.trim());return chip!==null?chip:"<strong>"+name+"</strong>";});}
const ASCENSION_TIER_SUFFIX_RE=/\s*(\((?:Legendary\+|Mythic\+|Supreme\+(?: Lv2)?|EX\+\d+)\))\s*$/i;function parseEffectLabelParts(label){let text=(label||"").trim();let tier="";const tierMatch=text.match(ASCENSION_TIER_SUFFIX_RE);if(tierMatch){tier=tierMatch[1];text=text.slice(0,tierMatch.index).trim();}
return{base:text,tier:tier};}
function injectTierIntoChipHtml(chipHtml,tier){if(!tier||!chipHtml){return chipHtml;}
const closeIdx=chipHtml.lastIndexOf("</span>");if(closeIdx===-1){return chipHtml+formatAscensionTierDisplay(tier);}
return(chipHtml.slice(0,closeIdx)+
formatAscensionTierDisplay(tier)+
chipHtml.slice(closeIdx));}
function applyEffectPolarityToChipHtml(html,polarity){if(!html||!polarity){return html;}
const cls=effectChipClassForPolarity(polarity,"chip-stat");return html.replace(/\bchip-(?:stat|debuff|generic|heal)\b/,cls);}
function renderStandaloneEffectChip(base,tier,polarity){const leading=resolveLeadingChip(base,polarity);if(leading.emoji){return('<span class="chip '+
leading.cls+'">'+
leading.emoji+" "+
escapeHtml(chipDisplayLabel(leading.text))+
formatAscensionTierDisplay(tier)+
escapeHtml(effectChipRemainder(leading.remainder)||"")+"</span>");}
const direct=tryChipify(base);if(direct){return injectTierIntoChipHtml(applyEffectPolarityToChipHtml(direct,polarity),tier);}
const ccChip=extractChipHtml(chipifyLeadingCcType(base));if(ccChip){return injectTierIntoChipHtml(ccChip,tier);}
const statChip=extractChipHtml(chipifyLeadingStat(base));if(statChip){return injectTierIntoChipHtml(applyEffectPolarityToChipHtml(statChip,polarity),tier);}
return('<span class="chip '+
effectChipClassForPolarity(polarity,"chip-generic")+'">'+
escapeHtml(chipDisplayLabel(base))+
formatAscensionTierDisplay(tier)+"</span>");}
function renderSummaryEffectChip(base,tier,quality,polarity){const merged=mergeEffectWithQuality(base,quality,tier,polarity)||mergeLabelWithIndicator(base,quality,tier,polarity);if(merged){return merged;}
const exact=exactTagDefinitionKey(base);const isCc=exact?isCcChipClass(config.TAG_DEFINITIONS[exact].cls):false;const qMeta=qualityIndicatorMeta(quality||"",isCc);if(qMeta){return formatMergedIndicator({textOnly:base,tierSuffix:tier||""},qMeta);}
return renderStandaloneEffectChip(base,tier,polarity)+(quality?" "+formatTag(quality):"");}
function summaryCardPolarity(title){if(/^Debuffs provided by /i.test(title)){return"debuff";}
if(/^Buffs provided by /i.test(title)){return"buff";}
return null;}
function renderEmDashLine(text,polarity){const segments=splitSummarySegments(text);const trailingParts=[];let trailingQuality=null;function popTrailingQuality(){if(!segments.length){return;}
const raw=segments[segments.length-1];const unwrapped=unwrapBackticks(raw);const lower=unwrapped.toLowerCase();if(QUALITY_CLASS[lower]){trailingQuality=unwrapped;segments.pop();}}
function popTrailingConditional(){if(!segments.length){return;}
const last=segments[segments.length-1];if(/conditional/i.test(last)){trailingParts.unshift('<span class="chip chip-generic chip-has-tip"'+
chipTipAttrs(conditionalTooltip(last))+">🎲 "+
escapeHtml(last)+"</span>");segments.pop();}}
popTrailingConditional();popTrailingQuality();popTrailingConditional();const first=segments.shift();const parsed=parseEffectLabelParts(first);let firstHtml;if(/^Primary damage type/i.test(first)){firstHtml=promoteStrongToDamageChips(renderInline(first));}else if(trailingQuality){firstHtml=renderSummaryEffectChip(parsed.base,parsed.tier,trailingQuality,polarity);}else{firstHtml=renderSummaryEffectChip(parsed.base,parsed.tier,"",polarity);}
const targetingTokens=[];segments.forEach(function(seg){unwrapBackticks(seg.trim()).split(/\s*,\s*/).forEach(function(part){const normalized=normalizeToken(part);if(normalized&&targetingTokenMeta(normalized)){targetingTokens.push(normalized);}});});let targetingHtml=renderStackedTargetingPill(targetingTokens);if(targetingTokens.length>1){const sharedTipHtml=renderEffectTargetingStackedTipHtml(first,polarity,targetingTokens);firstHtml=withAnyChipTooltip(firstHtml,sharedTipHtml);targetingHtml=renderStackedTargetingPill(targetingTokens,sharedTipHtml);}
return enhancePlainTargetingInHtml([firstHtml,targetingHtml,trailingParts.join(" ")].filter(Boolean).join(" "));}
function renderRichLine(raw,polarity){const text=normalizeSummaryText(raw);if(/\s*(?:—|–)\s*/.test(text)){return renderEmDashLine(text,polarity);}
const parenMatch=text.match(/^(.+?)\s*\(([^)]+)\)\s*(.*)$/);if(parenMatch&&!/^Primary damage type/i.test(text)){const prefixHtml=chipifyEffectName(parenMatch[1].trim(),polarity);const innerParts=parenMatch[2].split(/\s*,\s*/).map(function(s){return normalizeToken(s);}).filter(Boolean);const innerHtml=innerParts.map(tokenToHtml).join(" ");const suffixRaw=parenMatch[3].trim();const suffixHtml=suffixRaw?renderInline(suffixRaw):"";return enhancePlainTargetingInHtml(prefixHtml+" ("+
innerHtml+")"+
(suffixHtml?" "+suffixHtml:""));}
return enhancePlainTargetingInHtml(promoteStrongToDamageChips(renderInline(text)));}
function formatTag(raw){const tag=normalizeToken(raw);if(!tag){return"";}
const lower=tag.toLowerCase();if(QUALITY_CLASS[lower]){const cls=QUALITY_CLASS[lower];return chipSpan("⭐",tag,cls,QUALITY_TOOLTIPS[lower]);}
if(lower==="signature fuel"){return chipSpan("🔋",tag,"chip-stat",SIGNATURE_FUEL_TOOLTIP);}
const mMeta=speedIndicatorMeta(tag);if(mMeta){return chipSpan(mMeta.emoji,tag,mMeta.cls,mMeta.tooltip);}
const targeting=Object.hasOwn(config.TARGETING_DEFINITIONS,lower)?config.TARGETING_DEFINITIONS[lower]:null;if(targeting){return chipSpan(targeting.emoji,tag,targeting.cls);}
const tagKey=exactTagDefinitionKey(tag);if(tagKey){const entry=config.TAG_DEFINITIONS[tagKey];return chipSpan(entry.emoji,healingChipDisplay(tagKey),entry.cls);}
return'<span class="chip chip-generic">'+escapeHtml(chipDisplayLabel(tag))+"</span>";}
function renderMergedEffectPill(baseLabel,quality,tier,conditional,polarity){const resolvedPolarity=polarity||effectLabelPolarity(baseLabel)||"buff";const leading=resolveLeadingChip(baseLabel,resolvedPolarity);const indicatorMeta=qualityIndicatorMeta(quality,leading.isCc)||resolveIndicatorMeta(baseLabel,quality,leading.isCc);let merged=indicatorMeta?formatLeadingWithIndicator(baseLabel,indicatorMeta,{leading:leading,tierSuffix:tier,}):null;if(!merged){merged=chipifyEffectName(baseLabel,resolvedPolarity)+
formatAscensionTierDisplay(tier)+
(quality?" "+formatTag(quality):"");}
if(conditional){merged+=' <span class="chip chip-generic chip-has-tip"'+
chipTipAttrs(conditionalTooltip(conditional))+">🎲 "+
escapeHtml("conditional ("+conditional+")")+"</span>";}
return merged;}
function renderBuffProvidedEntry(buff){const parsed=parseEffectLabelParts(buff.label||"");const quality=buff.quality||"";const polarity=effectLabelPolarity(parsed.base)||"buff";let html=renderMergedEffectPill(parsed.base,quality,parsed.tier,buff.conditional,polarity);const targetingHtml=renderBuffTargetingChip(buff.targetingType||buff.targeting);if(targetingHtml){html+=" "+targetingHtml;}
return'<span class="synergy-buff-entry">'+html+"</span>";}
function renderBuffTargetingChip(targetingType){if(!targetingType){return"";}
return chipifyTargetingSegment(targetingType);}
const QUALITY_RANK={low:0,average:1,high:2};function isQualityToken(value){return!!QUALITY_CLASS[(value||"").toLowerCase()];}
function combineQualities(qualities){const uniq=[];qualities.forEach(function(q){const lower=(q||"").toLowerCase();if(isQualityToken(lower)&&uniq.indexOf(lower)===-1){uniq.push(lower);}});if(!uniq.length){return"";}
uniq.sort(function(a,b){return QUALITY_RANK[a]-QUALITY_RANK[b];});if(uniq.length===1){return uniq[0];}
return uniq[0]+"-"+uniq[uniq.length-1];}
function combineTargetings(targetings){const parts=[];const seen=new Set();targetings.forEach(function(t){if(!t){return;}
t.split(/\s*,\s*/).forEach(function(piece){const norm=piece.trim();const key=norm.toLowerCase();if(!norm||seen.has(key)){return;}
seen.add(key);const meta=targetingIndicatorMeta(norm);parts.push({key:key,label:meta?meta.label:norm,rank:TARGETING_RANK[key]||0,});});});parts.sort(function(a,b){return b.rank-a.rank;});return parts.map(function(p){return p.label;}).join(" + ");}
function combineTierLabels(tiers){const uniq=[];tiers.forEach(function(t){if(t&&uniq.indexOf(t)===-1){uniq.push(t);}});return uniq.map(function(t){return shortAscensionTierName(t);}).join(", ");}
function combineUniqueText(values){const uniq=[];values.forEach(function(v){if(v&&uniq.indexOf(v)===-1){uniq.push(v);}});return uniq.join(" + ");}
function buildVariantModifier(variants){const parts=[];const quality=combineQualities(variants.map(function(v){return v.quality;}));if(quality){parts.push(quality);}
const targeting=combineTargetings(variants.map(function(v){return v.targeting;}));if(targeting){parts.push(targeting);}
const tiers=combineTierLabels(variants.map(function(v){return v.tier;}));if(tiers){parts.push(tiers);}
const timing=combineUniqueText(variants.map(function(v){return v.timing;}));if(timing){parts.push(timing);}
return parts.join("; ");}
function effectVariantGroupKey(variant,cardPolarity){const polarity=cardPolarity||variant.polarity||"";return variant.base.toLowerCase()+":"+polarity;}
function parseSkillCardVariant(raw,explicitPolarity){let work=(raw||"").trim();if(!work){return null;}
let tier="";const tierMatch=work.match(ASCENSION_TIER_SUFFIX_RE);if(tierMatch){tier=tierMatch[1];work=work.slice(0,tierMatch.index).trim();}
const split=parseSkillCardTag(work);if(!split.tag){return null;}
const polarity=explicitPolarity||effectLabelPolarity(split.tag)||"buff";return{base:split.tag,tier:tier,targeting:split.targeting||"",quality:"",conditional:"",timing:"",polarity:polarity,raw:raw,};}
function parseSummaryVariant(raw,cardPolarity){const segments=splitSummarySegments(raw);if(!segments.length){return null;}
const parsed=parseEffectLabelParts(segments[0]);if(!parsed.base){return null;}
let targeting="";let quality="";let conditional="";const timingParts=[];let seg1Fallback=false;for(let i=1;i<segments.length;i++){const seg=unwrapBackticks(segments[i]);const lower=seg.toLowerCase();if(isQualityToken(lower)){quality=lower;}else if(/conditional\s*\(/i.test(seg)){conditional=seg;}else if(targetingIndicatorMeta(seg)){targeting=targeting?targeting+", "+seg:seg;}else{if(i===1){seg1Fallback=true;}
timingParts.push(seg);}}
if(!targeting&&seg1Fallback){targeting=timingParts.shift();}
const timing=timingParts.join(" + ");const polarity=cardPolarity||effectLabelPolarity(parsed.base)||"buff";return{base:parsed.base,tier:parsed.tier||"",targeting:targeting,quality:quality,conditional:conditional,timing:timing,polarity:polarity,raw:raw,};}
function collectTargetingSegments(variants){const parts=[];const seen=new Set();variants.forEach(function(v){if(!v.targeting){return;}
v.targeting.split(/\s*,\s*/).forEach(function(piece){const norm=piece.trim();const key=norm.toLowerCase();if(!norm||seen.has(key)){return;}
seen.add(key);const tokenMeta=targetingTokenMeta(norm);if(tokenMeta){parts.push(tokenMeta);return;}
const indMeta=targetingIndicatorMeta(norm);if(indMeta){parts.push({emoji:indMeta.emoji,text:indMeta.label,cls:indMeta.cls,rank:TARGETING_RANK[key]||0,});}});});parts.sort(function(a,b){return b.rank-a.rank;});return parts;}
function qualityRangeMeta(qualityValue,isCc){if(!qualityValue){return null;}
if(qualityValue.indexOf("-")!==-1){const range=qualityValue.split("-");if(range.length===2&&isQualityToken(range[0])&&isQualityToken(range[1])){return{cls:"chip-generic",label:qualityValue,tooltip:"",emoji:"",};}}
return qualityIndicatorMeta(qualityValue,isCc);}
function renderMergedQualitySegment(qualityValue,isCc){if(!qualityValue){return"";}
const qMeta=qualityRangeMeta(qualityValue,isCc);if(!qMeta){return('<span class="chip-merged-right chip-generic">'+
escapeHtml(qualityValue)+"</span>");}
return('<span class="chip-merged-right '+
qMeta.cls+'">'+
escapeHtml(qMeta.label)+"</span>");}
function renderEffectQualityMergedPill(base,polarity,qualityRange){const leading=resolveLeadingChip(base,polarity);const qMeta=qualityRangeMeta(qualityRange,leading.isCc);if(!qMeta){return"";}
return formatLeadingWithIndicator(base,qMeta,{leading:leading,appendRemainder:false,});}
function renderTargetingMergedPill(targetingSegments,iconOnlyTargeting,skillCardDisplay){if(!targetingSegments.length){return"";}
if(targetingSegments.length===1){const meta=targetingSegments[0];return chipSpan(meta.emoji,targetingDisplayLabel(meta.text||meta.label,skillCardDisplay),meta.cls);}
if(iconOnlyTargeting){const segmentCount=targetingSegments.length;const parts=targetingSegments.map(function(meta,index){return renderMergedTargetingSegment(meta,targetingSegmentCompact(iconOnlyTargeting,index,segmentCount),skillCardDisplay);});return'<span class="chip chip-merged">'+parts.join("")+"</span>";}
const parts=[];targetingSegments.forEach(function(meta,index){if(index===0){parts.push('<span class="chip-merged-left '+
meta.cls+'">'+
meta.emoji+" "+
escapeHtml(chipDisplayLabel(meta.text||meta.label))+"</span>");return;}
parts.push(renderMergedTargetingSegment(meta,true,false));});return'<span class="chip chip-merged">'+parts.join("")+"</span>";}
function renderMergedEffectBodyParts(first,leading,qualityRange,targetingSegments,iconOnlyTargeting,skillCardDisplay){const bodyParts=[];if(leading.emoji){bodyParts.push('<span class="chip-merged-left '+
leading.cls+'">'+
leading.emoji+" "+
escapeHtml(chipDisplayLabel(leading.text))+"</span>");}else{bodyParts.push('<span class="chip-merged-left chip-merged-label">'+
escapeHtml(chipDisplayLabel(first.base))+"</span>");}
const qualitySeg=renderMergedQualitySegment(qualityRange,leading.isCc);if(qualitySeg){bodyParts.push(qualitySeg);}
const segmentCount=targetingSegments.length;targetingSegments.forEach(function(meta,index){bodyParts.push(renderMergedTargetingSegment(meta,targetingSegmentCompact(iconOnlyTargeting,index,segmentCount),skillCardDisplay));});return bodyParts;}
function groupedVariantTipAttrs(tipHtml){return(' chip-has-tip" data-tip-html="'+
escapeHtml(tipHtml)+'" tabindex="0" role="button" aria-describedby="chip-tooltip"');}
function withChipTooltip(chipHtml,tipHtml){if(!chipHtml||!tipHtml){return chipHtml;}
return chipHtml.replace('<span class="chip chip-merged"','<span class="chip chip-merged'+groupedVariantTipAttrs(tipHtml));}
function withAnyChipTooltip(chipHtml,tipHtml){if(!chipHtml||!tipHtml){return chipHtml;}
return chipHtml.replace(/(<span class="chip[^"]*)"/,"$1"+groupedVariantTipAttrs(tipHtml));}
function renderEffectTargetingStackedTipHtml(effectLabel,polarity,targetingTokens){return('<div class="chip-stacked-tip">'+
targetingTokens.map(function(token){return('<div class="chip-merged-tip-line">'+
renderRichLine(effectLabel+" — "+token,polarity)+"</div>");}).join("")+"</div>");}
function renderStandaloneEffectTooltipChip(variant){const parsed=parseEffectLabelParts(variant.base);const tier=variant.tier||parsed.tier;const base=parsed.base;const polarity=variant.polarity;const leading=resolveLeadingChip(base,polarity);if(leading.emoji){return('<span class="chip '+
leading.cls+'">'+
leading.emoji+" "+
escapeHtml(chipDisplayLabel(leading.text))+
formatAscensionTierDisplay(tier)+"</span>");}
const chip=extractChipHtml(renderStandaloneEffectChip(base,tier,polarity));return chip||renderStandaloneEffectChip(base,tier,polarity);}
function renderVariantTooltipParts(variant){const parts=[renderStandaloneEffectTooltipChip(variant)];if(variant.quality){const qChip=formatTag(variant.quality);if(qChip){parts.push(qChip);}}
const targeting=renderTargetingTooltipLine(variant);if(targeting){parts.push(targeting);}
if(variant.timing){parts.push('<span class="chip chip-generic">'+
escapeHtml(variant.timing)+"</span>");}
if(variant.conditional){parts.push('<span class="chip chip-generic chip-has-tip"'+
chipTipAttrs(conditionalTooltip(variant.conditional))+">🎲 "+
escapeHtml(variant.conditional)+"</span>");}
return parts;}
function renderTargetingTooltipLine(variant){if(!variant.targeting){return"";}
const tMeta=targetingIndicatorMeta(variant.targeting);if(tMeta){return('<span class="chip '+
tMeta.cls+'">'+
(tMeta.emoji?tMeta.emoji+" ":"")+
escapeHtml(chipDisplayLabel(tMeta.label))+"</span>");}
return chipifyTargetingSegment(variant.targeting);}
function renderMergedTargetingSegment(meta,compact,skillCardDisplay){const emoji=meta.emoji?meta.emoji:"";const label=compact?"":escapeHtml(targetingDisplayLabel(meta.text||meta.label,skillCardDisplay));const spacer=compact||!label?"":" ";const titleAttr=compact&&(meta.text||meta.label)?' title="'+
escapeHtml(meta.text||meta.label)+'"':"";return('<span class="chip-merged-right '+
meta.cls+'"'+
titleAttr+">"+
emoji+
spacer+
label+"</span>");}
function renderVariantTooltipContent(variant){if(!variant.raw){return"";}
if(variant.quality||/`/.test(variant.raw)){return renderRichLine(variant.raw,variant.polarity);}
return renderVariantTooltipParts(variant).join(" ");}
function renderMergedVariantTooltipHtml(variants){return('<div class="chip-stacked-tip">'+
variants.map(function(variant){return('<div class="chip-merged-tip-line">'+
renderVariantTooltipContent(variant)+"</div>");}).join("")+"</div>");}
function renderGroupedVariantPill(variants,opts){opts=opts||{};const iconOnlyTargeting=!!opts.iconOnlyTargeting;const skillCardDisplay=!!opts.skillCardDisplay;if(!variants||variants.length<=1){return"";}
const first=variants[0];const polarity=first.polarity;const leading=resolveLeadingChip(first.base,polarity);const qualityRange=combineQualities(variants.map(function(v){return v.quality;}));const targetingSegments=collectTargetingSegments(variants);if(qualityRange&&targetingSegments.length){const fullTip=renderMergedVariantTooltipHtml(variants);const effectPill=withChipTooltip(renderEffectQualityMergedPill(first.base,polarity,qualityRange),fullTip);const targetingPill=withChipTooltip(renderTargetingMergedPill(targetingSegments,iconOnlyTargeting,skillCardDisplay),fullTip);return('<span class="grouped-variant-pills">'+
effectPill+" "+
targetingPill+"</span>");}
const bodyHtml=renderMergedEffectBodyParts(first,leading,qualityRange,targetingSegments,iconOnlyTargeting,skillCardDisplay).join("");return withChipTooltip('<span class="chip chip-merged">'+bodyHtml+"</span>",renderMergedVariantTooltipHtml(variants));}
function groupParsedVariants(items,parseFn,cardPolarity){const groupByKey={};items.forEach(function(item,index){const variant=parseFn(item,cardPolarity);if(!variant){return;}
const key=effectVariantGroupKey(variant,cardPolarity);if(!groupByKey[key]){groupByKey[key]={key:key,variants:[],indices:[],firstIndex:index,};}
const group=groupByKey[key];if(group.firstIndex>index){group.firstIndex=index;}
if(!group.variants.some(function(v){return v.raw===variant.raw;})){group.variants.push(variant);}
group.indices.push(index);});const consumed=new Set();const result=[];items.forEach(function(item,index){if(consumed.has(index)){return;}
const variant=parseFn(item,cardPolarity);if(!variant){result.push({type:"raw",item:item});return;}
const key=effectVariantGroupKey(variant,cardPolarity);const group=groupByKey[key];if(group.variants.length>1){result.push({type:"group",variants:group.variants});group.indices.forEach(function(i){consumed.add(i);});return;}
result.push({type:"raw",item:item});consumed.add(index);});return result;}
function groupSummaryItems(items,cardPolarity){return groupParsedVariants(items,parseSummaryVariant,cardPolarity);}
function parseSkillCardTag(raw){let tag=raw.trim();let targeting="";const allSummonMatch=tag.match(/^(.+?)\s*(?:—|–)\s*Summons\s*$/i);if(allSummonMatch){tag=allSummonMatch[1].trim();targeting="All summons";return{tag:tag,targeting:targeting};}
const ownSummonMatch=tag.match(/^(.+?)\s*(?:—|–)\s*Owned\s*$/i);if(ownSummonMatch){tag=ownSummonMatch[1].trim();targeting="Owned summons";return{tag:tag,targeting:targeting};}
const legacySummonMatch=tag.match(/^(.+?)\s*(?:—|–)\s*Summon\s*$/i);if(legacySummonMatch){tag=legacySummonMatch[1].trim();targeting="Owned summons";return{tag:tag,targeting:targeting};}
const enemyTargetingMatch=tag.match(/^(.+?)\s*(?:—|–)\s*(All units|Area|Arc|Path|Multiple targets|Single target)\s*$/i);if(enemyTargetingMatch){tag=enemyTargetingMatch[1].trim();targeting=enemyTargetingMatch[2].trim();return{tag:tag,targeting:targeting};}
const selfMatch=tag.match(/^(.+?)\s*(?:—|–)\s*Self\s*$/i);if(selfMatch){tag=selfMatch[1].trim();targeting="Self";}
return{tag:tag,targeting:targeting};}
function chipifySkillCardTag(raw,explicitPolarity){let work=raw.trim();if(!work){return"";}
let tier="";const tierMatch=work.match(ASCENSION_TIER_SUFFIX_RE);if(tierMatch){tier=tierMatch[1];work=work.slice(0,tierMatch.index).trim();}
const split=parseSkillCardTag(work);let tag=split.tag;if(!tag){return"";}
const parsed=parseEffectLabelParts(tag);const polarity=explicitPolarity||effectLabelPolarity(parsed.base)||"buff";tag=parsed.base;const tierSuffix=tier||parsed.tier;if(split.targeting&&targetingIndicatorMeta(split.targeting)){const merged=mergeEffectWithTargeting(tag,split.targeting,tierSuffix,polarity);if(merged){return merged;}}
if(polarity==="debuff"){const debuffChip=tryChipify(tag);if(debuffChip){return injectTierIntoChipHtml(applyEffectPolarityToChipHtml(debuffChip,polarity),tierSuffix);}}
const direct=tryChipify(tag);if(direct){return injectTierIntoChipHtml(applyEffectPolarityToChipHtml(direct,polarity),tierSuffix);}
const ccChip=extractChipHtml(chipifyLeadingCcType(tag));if(ccChip){return injectTierIntoChipHtml(ccChip,tierSuffix);}
const statChip=extractChipHtml(chipifyLeadingStat(tag));if(statChip){return injectTierIntoChipHtml(applyEffectPolarityToChipHtml(statChip,polarity),tierSuffix);}
const effectChip=extractChipHtml(renderStandaloneEffectChip(tag,tierSuffix,polarity));if(effectChip){return effectChip;}
const label=tag.replace(/\s*\([^)]*\)/g,"").trim();if(!label){return"";}
return injectTierIntoChipHtml(chipSpan("🏷️",label,effectChipClassForPolarity(polarity,"chip-generic")),tierSuffix);}
window.AFKJ.chips={QUALITY_CLASS:QUALITY_CLASS,SPEED_CLASS:SPEED_CLASS,SPEED_EMOJI:SPEED_EMOJI,QUALITY_EMOJI:QUALITY_EMOJI,QUALITY_TOOLTIPS:QUALITY_TOOLTIPS,CLASS_RANK_TOOLTIPS:CLASS_RANK_TOOLTIPS,SPEED_TOOLTIPS:SPEED_TOOLTIPS,WALK_SPEED_STYLE:WALK_SPEED_STYLE,WALK_SPEED_EMOJI:WALK_SPEED_EMOJI,WALK_SPEED_TOOLTIPS:WALK_SPEED_TOOLTIPS,SIGNATURE_FUEL_TOOLTIP:SIGNATURE_FUEL_TOOLTIP,MOVEMENT_DEFINITIONS:MOVEMENT_DEFINITIONS,MOVEMENT_KEYS:MOVEMENT_KEYS,TARGETING_PHRASES:TARGETING_PHRASES,STAT_KEYS:STAT_KEYS,HEAL_CHIP_KEYS:HEAL_CHIP_KEYS,healingChipDisplay:healingChipDisplay,tryMergeTrailingLabel:tryMergeTrailingLabel,renderCharacterPill:renderCharacterPill,renderInline:renderInline,conditionalTooltip:conditionalTooltip,chipTipAttrs:chipTipAttrs,chipTipHtmlAttrs:chipTipHtmlAttrs,normalizeToken:normalizeToken,normalizeSummaryText:normalizeSummaryText,splitSummarySegments:splitSummarySegments,isInsideHtmlTag:isInsideHtmlTag,isInsideChipSpan:isInsideChipSpan,isInsideSpanClass:isInsideSpanClass,isInsideSkillInlineStat:isInsideSkillInlineStat,isInsideSkillInlineTime:isInsideSkillInlineTime,isInsideSkillInlineNum:isInsideSkillInlineNum,isInsideStrong:isInsideStrong,boldSkillNumericTokens:boldSkillNumericTokens,replaceOutsideChips:replaceOutsideChips,enhancePlainTargetingInHtml:enhancePlainTargetingInHtml,targetingTokenMeta:targetingTokenMeta,renderStackedTargetingTipHtml:renderStackedTargetingTipHtml,renderStackedTargetingPill:renderStackedTargetingPill,chipifyTargetingSegment:chipifyTargetingSegment,chipDisplayLabel:chipDisplayLabel,chipSpan:chipSpan,behaviorTagTooltip:behaviorTagTooltip,behaviorTagDefinition:behaviorTagDefinition,behaviorTagChip:behaviorTagChip,renderFilterComboChip:renderFilterComboChip,renderFilterComboChips:renderFilterComboChips,isSpeedMetricLabel:isSpeedMetricLabel,qualityIndicatorMeta:qualityIndicatorMeta,targetingIndicatorMeta:targetingIndicatorMeta,resolveIndicatorMeta:resolveIndicatorMeta,speedIndicatorMeta:speedIndicatorMeta,walkSpeedIndicatorMeta:walkSpeedIndicatorMeta,movementChipMeta:movementChipMeta,mergeMovementWithWalkSpeed:mergeMovementWithWalkSpeed,isCcChipClass:isCcChipClass,isCcFamilyChipClass:isCcFamilyChipClass,ccFamilyChipKeys:ccFamilyChipKeys,exactTagDefinitionKey:exactTagDefinitionKey,isStatModifierLabel:isStatModifierLabel,effectLabelPolarity:effectLabelPolarity,effectChipClassForPolarity:effectChipClassForPolarity,resolveLeadingChip:resolveLeadingChip,effectChipRemainder:effectChipRemainder,shortAscensionTierName:shortAscensionTierName,formatAscensionTierDisplay:formatAscensionTierDisplay,formatMergedTierSuffix:formatAscensionTierDisplay,formatMergedIndicator:formatMergedIndicator,mergeLabelWithIndicator:mergeLabelWithIndicator,mergeEffectWithQuality:mergeEffectWithQuality,classRankIndicatorMeta:classRankIndicatorMeta,renderClassRankMergedPill:renderClassRankMergedPill,renderClassRankCategoryPill:renderClassRankCategoryPill,formatStatCategoryCoversTooltip:formatStatCategoryCoversTooltip,mergeEffectWithTargeting:mergeEffectWithTargeting,tryChipify:tryChipify,tokenToHtml:tokenToHtml,chipifyEffectName:chipifyEffectName,chipifyLeadingCcType:chipifyLeadingCcType,chipifyLeadingStat:chipifyLeadingStat,unwrapBackticks:unwrapBackticks,promoteStrongToDamageChips:promoteStrongToDamageChips,parseEffectLabelParts:parseEffectLabelParts,injectTierIntoChipHtml:injectTierIntoChipHtml,applyEffectPolarityToChipHtml:applyEffectPolarityToChipHtml,renderStandaloneEffectChip:renderStandaloneEffectChip,renderSummaryEffectChip:renderSummaryEffectChip,summaryCardPolarity:summaryCardPolarity,renderEmDashLine:renderEmDashLine,renderRichLine:renderRichLine,formatTag:formatTag,renderMergedEffectPill:renderMergedEffectPill,renderBuffProvidedEntry:renderBuffProvidedEntry,renderBuffTargetingChip:renderBuffTargetingChip,extractChipHtml:extractChipHtml,parseSkillCardTag:parseSkillCardTag,chipifySkillCardTag:chipifySkillCardTag,parseSkillCardVariant:parseSkillCardVariant,parseSummaryVariant:parseSummaryVariant,groupSummaryItems:groupSummaryItems,groupParsedVariants:groupParsedVariants,renderGroupedVariantPill:renderGroupedVariantPill,buildVariantModifier:buildVariantModifier,};})();window.AFKJ=window.AFKJ||{};(function(){const utils=window.AFKJ.utils;const escapeHtml=utils.escapeHtml.bind(utils);const PRYDWEN_TIER_MODES=[{key:"afk_stages",label:"AFK Stages"},{key:"dream_realm",label:"Dream Realm"},{key:"dream_realm_endless",label:"Dream Realm (Endless)"},{key:"pvp",label:"PVP"},];const TIER_CSV_COLUMNS=[{header:"AFK Stages tier",key:"afk_stages"},{header:"Dream Realm tier",key:"dream_realm"},{header:"Dream Realm Endless tier",key:"dream_realm_endless"},{header:"PVP tier",key:"pvp"},];const TIER_CSV_HEADERS={};TIER_CSV_COLUMNS.forEach(function(tierCol){TIER_CSV_HEADERS[tierCol.header]=true;});const TIER_RANK_ORDER=["C","B","A","A+","S","S+"];const REFERENCE_TIER_WEIGHT=7;const REFERENCE_TIER_POINTS_PER_STEP=100;const TIER_FILTER_ORDER=["?","C","B","A","A+","S","S+"];function isUnrankedPrydwenTier(tier){const value=tier!=null?String(tier).trim():"";return!value||value==="?";}
function prydwenTierClass(tier){if(isUnrankedPrydwenTier(tier)){return"tier-unknown";}
const normalized=String(tier).trim().replace(/\+/g,"-plus");return"tier-"+normalized.toLowerCase();}
function prydwenTierDisplay(tier){return isUnrankedPrydwenTier(tier)?"?":String(tier).trim();}
function prydwenTierRank(tier){if(!tier||tier==="?"){return-1;}
const idx=TIER_RANK_ORDER.indexOf(tier);return idx>=0?idx:-1;}
function comparePrydwenTiers(repTier,mainTier){const repRank=prydwenTierRank(repTier);const mainRank=prydwenTierRank(mainTier);if(mainRank<0&&repRank<0){return"same";}
if(mainRank<0){return"better";}
if(repRank<0){return"worse";}
if(repRank>mainRank){return"better";}
if(repRank<mainRank){return mainRank-repRank===1?"worse-1":"worse";}
return"same";}
function relativeTierTooltip(relation,mainHeroName,modeLabel,mainTier,repTier){const base=mainHeroName+"'s "+modeLabel+" tier";if(!mainTier){return"No Prydwen tier listed for "+base+".";}
if(!repTier){return"No Prydwen tier listed for this replacement hero.";}
if(relation==="better"){return"Better than "+base+" ("+mainTier+"). This replacement is "+repTier+".";}
if(relation==="worse-1"){return"One tier below "+base+" ("+mainTier+"). This replacement is "+repTier+".";}
if(relation==="worse"){return"Worse than "+base+" ("+mainTier+"). This replacement is "+repTier+".";}
return"Same as "+base+" ("+mainTier+").";}
function formatTierColumnHeader(col){if(col.endsWith(" tier")){return escapeHtml(col.slice(0,-5))+"<br>"+escapeHtml("tier");}
return escapeHtml(col);}
function getHeroPrydwenTiers(hero){const tiers=(hero&&hero.prydwenTiers)||{};const out={};PRYDWEN_TIER_MODES.forEach(function(mode){const raw=tiers[mode.key];out[mode.key]=isUnrankedPrydwenTier(raw)?"?":String(raw).trim();});return out;}
function renderTierTableCell(tier){const value=(tier||"").trim();const display=prydwenTierDisplay(value);return('<span class="tier-chip tier-chip-table '+
prydwenTierClass(value)+'"><span class="tier-grade">'+
escapeHtml(display)+"</span></span>");}
function augmentCsvWithTiers(){const state=window.AFKJ.state;if(!state.csvHeaders.length||!Object.keys(state.heroByName).length){return;}
const classIdx=state.csvHeaders.indexOf("Class");if(classIdx===-1){return;}
let roleIdx=state.csvHeaders.indexOf("Role");if(roleIdx===-1){roleIdx=classIdx+1;state.csvHeaders.splice(roleIdx,0,"Role");state.csvRows=state.csvRows.map(function(row){const newRow=row.slice();newRow.splice(roleIdx,0,"");return newRow;});}
const missing=TIER_CSV_COLUMNS.filter(function(tierCol){return state.csvHeaders.indexOf(tierCol.header)===-1;});if(missing.length){const insertAt=roleIdx+1;missing.forEach(function(tierCol,offset){state.csvHeaders.splice(insertAt+offset,0,tierCol.header);});state.csvRows=state.csvRows.map(function(row){const newRow=row.slice();missing.forEach(function(_,offset){newRow.splice(insertAt+offset,0,"");});return newRow;});}
const colByKey={};TIER_CSV_COLUMNS.forEach(function(tierCol){const idx=state.csvHeaders.indexOf(tierCol.header);if(idx!==-1){colByKey[tierCol.key]=idx;}});const roleColIdx=state.csvHeaders.indexOf("Role");state.csvRows.forEach(function(row){const hero=state.heroByName[row[0]||""];if(!hero){return;}
if(roleColIdx!==-1&&!String(row[roleColIdx]||"").trim()){const roleMeta=window.AFKJ.config.ROLE_CATEGORY_META[hero.roleCategory];if(roleMeta){row[roleColIdx]=roleMeta.label;}}
const tiers=getHeroPrydwenTiers(hero);Object.keys(colByKey).forEach(function(key){const idx=colByKey[key];if(!String(row[idx]||"").trim()){row[idx]=tiers[key]||"?";}});});}
function renderPrydwenTierBoxes(tiers,variant,compareTo,mainHeroName){if(!tiers){return"";}
const compact=variant==="compact";const relative=compact&&compareTo;const rowClass=compact?"tier-box-row tier-box-row-compact":"tier-box-row";const chipClass=compact?"tier-chip tier-chip-compact":"tier-chip";let html='<div class="'+rowClass+'">';PRYDWEN_TIER_MODES.forEach(function(mode){const rawTier=tiers[mode.key];const displayTier=prydwenTierDisplay(rawTier);let colorClass=prydwenTierClass(rawTier);let tipAttrs="";if(relative){const mainTier=compareTo[mode.key];const relation=comparePrydwenTiers(rawTier,mainTier);colorClass="tier-rel-"+relation;tipAttrs=window.AFKJ.chips.chipTipAttrs(relativeTierTooltip(relation,mainHeroName||"this hero",mode.label,mainTier,displayTier));}
html+='<span class="'+
chipClass+" "+
colorClass+
(tipAttrs?" chip-has-tip":"")+'"'+
tipAttrs+">"+'<span class="tier-grade">'+
escapeHtml(displayTier)+"</span>"+'<span class="tier-mode">'+
escapeHtml(mode.label)+"</span></span>";});html+="</div>";return html;}
function stripPrydwenTierLine(md){if(!md){return md;}
const parts=md.split("\n\n");if(parts.length<3){return md;}
if(!parts[0].endsWith("'s behavior")){return md;}
if(parts[1].startsWith("- ")||parts[1].startsWith("#")){return md;}
return[parts[0],parts.slice(2).join("\n\n")].join("\n\n");}
function roleCategoryMeta(roleCategory){return window.AFKJ.config.ROLE_CATEGORY_META[roleCategory]||null;}
window.AFKJ.tiers={PRYDWEN_TIER_MODES:PRYDWEN_TIER_MODES,TIER_CSV_COLUMNS:TIER_CSV_COLUMNS,TIER_CSV_HEADERS:TIER_CSV_HEADERS,TIER_RANK_ORDER:TIER_RANK_ORDER,REFERENCE_TIER_WEIGHT:REFERENCE_TIER_WEIGHT,REFERENCE_TIER_POINTS_PER_STEP:REFERENCE_TIER_POINTS_PER_STEP,TIER_FILTER_ORDER:TIER_FILTER_ORDER,isUnrankedPrydwenTier:isUnrankedPrydwenTier,prydwenTierClass:prydwenTierClass,prydwenTierDisplay:prydwenTierDisplay,prydwenTierRank:prydwenTierRank,comparePrydwenTiers:comparePrydwenTiers,relativeTierTooltip:relativeTierTooltip,formatTierColumnHeader:formatTierColumnHeader,getHeroPrydwenTiers:getHeroPrydwenTiers,renderTierTableCell:renderTierTableCell,augmentCsvWithTiers:augmentCsvWithTiers,renderPrydwenTierBoxes:renderPrydwenTierBoxes,stripPrydwenTierLine:stripPrydwenTierLine,roleCategoryMeta:roleCategoryMeta,};})();window.AFKJ=window.AFKJ||{};(function(){function renderMarkdown(md,options){if(!md)return"";const chips=window.AFKJ.chips;const skillOverview=options&&options.skillOverview;const behaviorSection=options&&options.behaviorSection;const overviewList=skillOverview||behaviorSection;const renderItem=options&&typeof options.renderItem==="function"?options.renderItem:chips.renderInline;const lines=md.split("\n");const parts=[];let inList=false;function closeList(){if(inList){parts.push("</ul>");inList=false;}}
for(const raw of lines){const line=raw.trimEnd();if(!line.trim()){closeList();continue;}
if(line.startsWith("##### ")){closeList();parts.push("<h5>"+chips.renderInline(line.slice(6))+"</h5>");}else if(line.startsWith("#### ")){closeList();parts.push("<h4>"+chips.renderInline(line.slice(5))+"</h4>");}else if(line.startsWith("### ")){closeList();parts.push("<h3>"+chips.renderInline(line.slice(4))+"</h3>");}else if(line.startsWith("- ")){if(!inList){parts.push(overviewList?'<ul class="skill-overview-list">':"<ul>");inList=true;}
parts.push("<li>"+renderItem(line.slice(2))+"</li>");}else{closeList();parts.push("<p>"+chips.renderInline(line)+"</p>");}}
closeList();return parts.join("\n");}
window.AFKJ.markdown={renderMarkdown:renderMarkdown};})();window.AFKJ=window.AFKJ||{};(function(){const utils=window.AFKJ.utils;const chips=window.AFKJ.chips;const escapeHtml=utils.escapeHtml.bind(utils);const SKILL_META_EMOJI={Cooldown:"⏱️","Initial Cooldown":"⏳","Skill Range":"📏","Initial Energy":"🔋",};const SKILL_META_ORDER=["Cooldown","Initial Cooldown","Skill Range","Initial Energy",];const SKILL_CARD_DAMAGE_KEYS=["HP loss","Lost HP-based damage","Max HP damage","Max HP-based damage","True damage","Physical","Magic","DoT",];const SKILL_CARD_CC_KEYS=Object.keys(window.AFKJ.config.TAG_DEFINITIONS).filter(function(key){return chips.isCcChipClass(window.AFKJ.config.TAG_DEFINITIONS[key].cls);}).sort(function(a,b){return b.length-a.length;});const SKILL_CARD_HEX_ICONS={ultimate:"🌟",skill1:"💫",skill2:"💫",skill3:"🗡️",skill4:"⚔️",skill5:"✨",};const SKILL_SCALING_DURATION_MOD_RE=/(\d+(?:\.\d+)?)\s*(\((?:SP-based|HP[- ]based|ATK[- ]based)\))\s*s\b/gi;const SKILL_SCALING_MODIFIERS=[{re:/\(SP-based\)/gi,emoji:"💡",tooltip:"This number is based on skill power.",},{re:/\(HP[- ]based\)/gi,emoji:"❤️",tooltip:"This number is based on HP.",},{re:/\(ATK[- ]based\)/gi,emoji:"💪",tooltip:"This number is based on ATK.",},];function compileWordBoundaryRegex(key){return new RegExp("\\b"+key.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"\\b","gi");}
const SKILL_DEF_COMBO_RE=/\bphys(?:ical)?\s*&\s*magic\s+def\b/gi;const SKILL_STAT_PATTERNS=chips.STAT_KEYS.map(function(key){return{key:key,re:compileWordBoundaryRegex(key)};});const SKILL_HEAL_PATTERNS=chips.HEAL_CHIP_KEYS.map(function(key){return{key:key,re:compileWordBoundaryRegex(key)};});const SKILL_CC_FAMILY_PATTERNS=chips.ccFamilyChipKeys().map(function(key){return{key:key,re:compileWordBoundaryRegex(key)};});const SKILL_DURATION_PATTERNS=[/\d+(?:\.\d+)?\s*\+\s*\d+(?:\.\d+)?\s*s\b/gi,/\d+(?:\.\d+)?\s*-\s*\d+(?:\.\d+)?\s*s\b/gi,/\d+(?:\.\d+)?\s*s\b/gi,];function normalizeScalingDurationModifiers(text){return text.replace(SKILL_SCALING_DURATION_MOD_RE,"$1s $2");}
function skillScalingModifierChip(entry){return chips.chipSpan(entry.emoji,"","chip-scaling-mod",entry.tooltip);}
function enrichSkillInline(text,opts){opts=opts||{};if(!text){return"";}
const TAG_DEFINITIONS=window.AFKJ.config.TAG_DEFINITIONS;let out=escapeHtml(normalizeScalingDurationModifiers(text));SKILL_SCALING_MODIFIERS.forEach(function(entry){out=chips.replaceOutsideChips(out,entry.re,function(){return skillScalingModifierChip(entry);});});out=chips.replaceOutsideChips(out,SKILL_DEF_COMBO_RE,function(){const physDef=TAG_DEFINITIONS["Phys DEF"];const magicDef=TAG_DEFINITIONS["Magic DEF"];return(chips.chipSpan(physDef.emoji,"Phys DEF",physDef.cls)+" &amp; "+
chips.chipSpan(magicDef.emoji,"Magic DEF",magicDef.cls));});SKILL_STAT_PATTERNS.forEach(function(entry){const def=TAG_DEFINITIONS[entry.key];out=chips.replaceOutsideChips(out,entry.re,function(match){return chips.chipSpan(def.emoji,match,def.cls);});});SKILL_HEAL_PATTERNS.forEach(function(entry){const def=TAG_DEFINITIONS[entry.key];out=chips.replaceOutsideChips(out,entry.re,function(match){return chips.chipSpan(def.emoji,match,def.cls);});});chips.TARGETING_PHRASES.forEach(function(entry){const def=window.AFKJ.config.TARGETING_DEFINITIONS[entry.key];out=chips.replaceOutsideChips(out,entry.re,function(match){return chips.chipSpan(def.emoji,match,def.cls);});});SKILL_CC_FAMILY_PATTERNS.forEach(function(entry){const def=TAG_DEFINITIONS[entry.key];out=chips.replaceOutsideChips(out,entry.re,function(match){return chips.chipSpan(def.emoji,match,def.cls);});});SKILL_DURATION_PATTERNS.forEach(function(re){out=chips.replaceOutsideChips(out,re,function(match){return('<span class="skill-inline-time">⏱️ '+
escapeHtml(match)+"</span>");});});if(opts.boldNumbers){out=chips.boldSkillNumericTokens(out);}
return out;}
function skillDetailPhases(card){const passive=(card.passive||"").trim();const active=(card.active||"").trim();const phases=[];if(passive){phases.push({label:"passive",body:passive});}
if(active){phases.push({label:"active",body:active});}
if(phases.length===0&&card.description){phases.push({label:"description",body:card.description});}
return phases;}
function formatSkillDetail(card){const title=card.name||card.label||"Skill";let headerHtml='<div class="skill-popover-header">'+'<button type="button" class="skill-popover-close" aria-label="Close">'+"×</button>"+'<h4 id="skill-popover-title" class="skill-popover-title">'+
escapeHtml(title)+"</h4>";if(card.unlock){headerHtml+='<p class="skill-popover-unlock">🔓 <em>'+
escapeHtml(card.unlock)+"</em></p>";}
const meta=card.meta||{};const metaItems=[];SKILL_META_ORDER.forEach(function(label){if(meta[label]){metaItems.push('<span class="skill-popover-meta-item">'+
SKILL_META_EMOJI[label]+" "+
escapeHtml(label)+": "+
escapeHtml(meta[label])+"</span>");}});if(metaItems.length){headerHtml+='<div class="skill-popover-meta">'+metaItems.join("")+"</div>";}
headerHtml+="</div>";let scrollHtml='<div class="skill-popover-scroll">';const phases=skillDetailPhases(card);if(phases.length){scrollHtml+='<div class="skill-popover-body">';phases.forEach(function(phase){if(phase.label==="passive"){scrollHtml+='<p class="skill-popover-phase">'+'<span class="skill-popover-phase-label">📖 <strong>Passive</strong></span> '+
enrichSkillInline(phase.body,{boldNumbers:true})+"</p>";}else if(phase.label==="active"){scrollHtml+='<p class="skill-popover-phase">'+'<span class="skill-popover-phase-label">⚡ <strong>Active</strong></span> '+
enrichSkillInline(phase.body,{boldNumbers:true})+"</p>";}else{scrollHtml+='<p class="skill-popover-phase">'+
enrichSkillInline(phase.body,{boldNumbers:true})+"</p>";}});scrollHtml+="</div>";}
const levels=card.levels||[];if(levels.length){scrollHtml+='<ul class="skill-popover-levels">';levels.forEach(function(level){const levelLabel=level.unlock?"Level "+level.level+" — "+level.unlock:"Level "+level.level;scrollHtml+="<li><span class=\"skill-popover-level-label\">🔼 "+
escapeHtml(levelLabel)+":</span> "+
enrichSkillInline(level.text||"",{boldNumbers:true})+"</li>";});scrollHtml+="</ul>";}
scrollHtml+="</div>";return headerHtml+scrollHtml;}
function skillCardData(category){const state=window.AFKJ.state;if(!state.detailHero||!state.detailHero.sections||!state.detailHero.sections.skillCards){return null;}
const cards=state.detailHero.sections.skillCards;for(let i=0;i<cards.length;i++){if(cards[i].category===category){return cards[i];}}
return null;}
function skillCardHexPoints(scale){const cx=50;const cy=57.5;const outer=[[50,3],[97,29.75],[97,85.25],[50,112],[3,85.25],[3,29.75],];return outer.map(function(point){const x=cx+(point[0]-cx)*scale;const y=cy+(point[1]-cy)*scale;return x+","+y;}).join(" ");}
function skillCardHexIcon(category){return SKILL_CARD_HEX_ICONS[category]||"";}
function renderSkillCardHex(category){const patternId="skill-hex-stripe-"+category;const outerPoints=skillCardHexPoints(1);const innerPoints=skillCardHexPoints(0.84);const icon=skillCardHexIcon(category);const iconHtml=icon?'<span class="skill-card-hex-icon" aria-hidden="true">'+
escapeHtml(icon)+"</span>":"";return('<div class="skill-card-hex" aria-hidden="true">'+'<svg class="skill-card-hex-svg" viewBox="-6 -6 112 127" preserveAspectRatio="xMidYMid meet">'+"<defs>"+'<pattern id="'+
patternId+'" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">'+'<rect width="5" height="5" fill="var(--skill-card-hex-fill)"></rect>'+'<rect width="2.5" height="5" fill="var(--skill-card-hex-stripe)"></rect>'+"</pattern></defs>"+'<polygon class="skill-card-hex-fill" points="'+
outerPoints+'" fill="url(#'+
patternId+')"></polygon>'+'<polygon class="skill-card-hex-border-outer" points="'+
outerPoints+'"></polygon>'+'<polygon class="skill-card-hex-border-inner" points="'+
innerPoints+'"></polygon>'+"</svg>"+
iconHtml+"</div>");}
function renderSkillCards(cards,hero){if(!cards||!cards.length){return"";}
const factionKey=hero?utils.factionDataKey(hero.faction):"";const factionAttr=factionKey?' data-faction="'+escapeHtml(factionKey)+'"':"";let html='<div class="skill-card-grid">';cards.forEach(function(card){const tags=card.tags||card.effects||[];html+='<div class="skill-card" data-skill-category="'+
escapeHtml(card.category)+'"'+
factionAttr+' role="button" tabindex="0" aria-expanded="false" '+'aria-haspopup="dialog">';html+='<div class="skill-card-headline">';html+='<h4 class="skill-card-title">'+escapeHtml(card.label)+"</h4>";html+=renderSkillCardHex(card.category);html+="</div>";html+='<div class="skill-card-content">';if(card.summary){html+='<p class="skill-card-summary">'+
escapeHtml(card.summary)+"</p>";}
if(tags.length){html+='<div class="skill-card-tags">'+
renderSkillCardTags(tags)+"</div>";}
html+="</div></div>";});html+="</div>";return html;}
function skillCardChipKey(raw){const text=skillCardTagLabel(raw);if(!text){return"";}
let tag=text.trim();if(!tag){return"";}
const tierMatch=tag.match(/\s*\((legendary\+|mythic\+|supreme\+(?: lv2)?|ex\+\d+)\)\s*$/i);let tierKey="";if(tierMatch){tierKey=":"+tierMatch[1].toLowerCase();tag=tag.slice(0,tierMatch.index).trim();}
const singleMatch=tag.match(/\s*(?:—|–)\s*single target\s*$/i);let singleKey="";if(singleMatch){singleKey=":single target";tag=tag.slice(0,singleMatch.index).trim();}
const areaMatch=tag.match(/\s*(?:—|–)\s*(area|arc|all units|multiple targets|path)\s*$/i);let areaKey="";if(areaMatch){areaKey=":"+areaMatch[1].trim().toLowerCase();tag=tag.slice(0,areaMatch.index).trim();}
let selfKey="";if(/\s*(?:—|–)\s*self\s*$/i.test(tag)){selfKey=":self";tag=tag.replace(/\s*(?:—|–)\s*self\s*$/i,"").trim();}
tag=tag.replace(/\s*(?:—|–)\s*(?:owned|summons?)\s*$/i,"").trim();tag=tag.toLowerCase();const targetingKey=selfKey||areaKey||singleKey;if(chips.isStatModifierLabel(tag)){return tag+targetingKey+tierKey;}
let i;for(i=0;i<chips.STAT_KEYS.length;i++){const stat=chips.STAT_KEYS[i].toLowerCase();if(tag===stat||tag.indexOf(stat+" ")===0){return stat+targetingKey+tierKey;}}
for(i=0;i<SKILL_CARD_DAMAGE_KEYS.length;i++){const dt=SKILL_CARD_DAMAGE_KEYS[i].toLowerCase();if(tag===dt||tag.indexOf(dt+" ")===0){return dt+tierKey;}}
for(i=0;i<SKILL_CARD_CC_KEYS.length;i++){const cc=SKILL_CARD_CC_KEYS[i].toLowerCase();if(tag===cc||tag.indexOf(cc+" ")===0){return cc;}}
if(tag==="hot"||tag==="healing over time"||tag.indexOf("healing over time")===0){return"hot"+targetingKey+tierKey;}
if(tag==="direct healing"||tag.indexOf("direct healing")===0){return"direct healing"+targetingKey+tierKey;}
if(tag.indexOf("healing")!==-1&&tag.indexOf("over time")===-1){return"direct healing"+targetingKey+tierKey;}
if(tag.indexOf("healing")!==-1&&tag.indexOf("over time")!==-1){return"hot"+targetingKey+tierKey;}
const base=tag.replace(/\s*\([^)]*\)/g,"").trim();return base+targetingKey+tierKey;}
function skillCardTagLabel(tag){if(typeof tag==="string"){return tag;}
return tag&&tag.label?tag.label:"";}
function renderSkillCardTags(tags){if(!tags||!tags.length){return"";}
const entries=[];tags.forEach(function(tag){const label=skillCardTagLabel(tag);if(!label){return;}
const polarity=typeof tag==="object"&&tag.polarity?tag.polarity:"";entries.push({label:label,polarity:polarity});});const grouped=chips.groupParsedVariants(entries.map(function(entry){return entry;}),function(entry){return chips.parseSkillCardVariant(entry.label,entry.polarity);},"");let html="";grouped.forEach(function(item){if(item.type==="group"){const pill=chips.renderGroupedVariantPill(item.variants,{iconOnlyTargeting:true,skillCardDisplay:true,});if(pill){html+=pill;}
return;}
const entry=item.item;const chip=chips.chipifySkillCardTag(entry.label,entry.polarity);if(chip){html+=chip;}});return html;}
window.AFKJ.skills={enrichSkillInline:enrichSkillInline,skillDetailPhases:skillDetailPhases,formatSkillDetail:formatSkillDetail,skillCardData:skillCardData,renderSkillCards:renderSkillCards,skillCardChipKey:skillCardChipKey,skillCardTagLabel:skillCardTagLabel,renderSkillCardTags:renderSkillCardTags,};})();window.AFKJ=window.AFKJ||{};(function(){const config=window.AFKJ.config;const utils=window.AFKJ.utils;const escapeHtml=utils.escapeHtml.bind(utils);const FILTERS_COLLAPSE_MQ=window.matchMedia("(max-width: 600px)");function updateListStickyOffset(){const dom=window.AFKJ.state.dom;if(!dom.siteHeader){return;}
const offset=dom.siteHeader.offsetHeight;document.documentElement.style.setProperty("--list-sticky-top",offset+"px");if(dom.listView){dom.listView.style.setProperty("--list-sticky-offset",offset+"px");}}
function updateHeaderNav(inDetail){const state=window.AFKJ.state;const dom=state.dom;if(dom.filtersPanel){dom.filtersPanel.classList.toggle("hidden",inDetail||state.viewMode==="list");}
if(dom.headerBack){dom.headerBack.classList.toggle("hidden",!inDetail);}
updateListStickyOffset();}
function updateFiltersToggleLabel(){const state=window.AFKJ.state;const dom=state.dom;if(!dom.filtersToggle){return;}
const collapsed=dom.filtersPanel?dom.filtersPanel.classList.contains("filters-collapsed"):false;const parts=[];if(state.activeFaction){parts.push(state.activeFaction);}
if(state.activeClass){parts.push(state.activeClass);}
if(state.activeRole){const roleMeta=window.AFKJ.config.ROLE_CATEGORY_META[state.activeRole];parts.push(roleMeta?roleMeta.label:state.activeRole);}
const action=collapsed?"Show filters":"Hide filters";const activeSuffix=parts.length?" ("+parts.join(", ")+")":"";const label=action+activeSuffix;dom.filtersToggle.title=action;dom.filtersToggle.setAttribute("aria-label",label);if(dom.filtersToggleLabel){dom.filtersToggleLabel.textContent=label;}}
function setFiltersCollapsed(collapsed){const dom=window.AFKJ.state.dom;if(!dom.filtersPanel||!dom.filtersToggle){return;}
dom.filtersPanel.classList.toggle("filters-collapsed",collapsed);dom.filtersToggle.setAttribute("aria-expanded",collapsed?"false":"true");updateFiltersToggleLabel();updateListStickyOffset();}
function initFiltersCollapse(){const dom=window.AFKJ.state.dom;if(!dom.filtersPanel||!dom.filtersToggle){return;}
setFiltersCollapsed(FILTERS_COLLAPSE_MQ.matches);dom.filtersToggle.addEventListener("click",function(){setFiltersCollapsed(!dom.filtersPanel.classList.contains("filters-collapsed"));});FILTERS_COLLAPSE_MQ.addEventListener("change",function(){setFiltersCollapsed(FILTERS_COLLAPSE_MQ.matches);});}
function initWelcomeWarning(){const state=window.AFKJ.state;const dom=state.dom;const root=document.getElementById("welcome-warning");if(!root){return;}
let dismissed=false;try{dismissed=localStorage.getItem(config.WELCOME_WARNING_KEY)==="1";}catch(e){}
if(dismissed){root.hidden=true;document.documentElement.classList.remove("welcome-warning-pending");return;}
const dismissBtn=document.getElementById("welcome-warning-dismiss");const blocked=[dom.siteHeader,document.getElementById("app"),document.querySelector(".site-footer"),].filter(Boolean);function setBlocked(block){root.classList.toggle("is-open",block);document.body.classList.toggle("welcome-warning-open",block);document.documentElement.classList.toggle("welcome-warning-pending",block);blocked.forEach(function(el){if(block){el.setAttribute("inert","");el.setAttribute("aria-hidden","true");}else{el.removeAttribute("inert");el.removeAttribute("aria-hidden");}});}
function blockSitePointer(e){if(root.hidden){return;}
if(root.contains(e.target)){return;}
e.preventDefault();e.stopPropagation();if(typeof e.stopImmediatePropagation==="function"){e.stopImmediatePropagation();}}
function dismissWelcomeWarning(){root.hidden=true;setBlocked(false);try{localStorage.setItem(config.WELCOME_WARNING_KEY,"1");}catch(e){}}
dismissBtn.addEventListener("click",dismissWelcomeWarning);["click","mousedown","touchstart"].forEach(function(type){document.addEventListener(type,blockSitePointer,true);});root.addEventListener("keydown",function(e){if(e.key==="Escape"){e.preventDefault();}
if(e.key==="Tab"){e.preventDefault();dismissBtn.focus();}});setBlocked(true);dismissBtn.focus();}
function initChipTooltips(){const TIP_CHIP_SELECTOR="[data-tip].chip-has-tip, [data-tip-html].chip-has-tip, .tier-chip[data-tip]";const chipTooltip=document.createElement("div");chipTooltip.id="chip-tooltip";chipTooltip.className="chip-tooltip";chipTooltip.hidden=true;chipTooltip.setAttribute("role","tooltip");document.body.appendChild(chipTooltip);let tipAnchor=null;let tipHideTimer=null;let tipPinned=false;const hoverCapable=window.matchMedia("(hover: hover) and (pointer: fine)").matches;function tipChipFromEvent(e){return e.target.closest(TIP_CHIP_SELECTOR);}
function positionChipTooltip(anchor){const rect=anchor.getBoundingClientRect();chipTooltip.style.left=rect.left+rect.width/2+"px";chipTooltip.style.top=rect.top-8+"px";}
function showChipTooltip(anchor){const html=anchor.getAttribute("data-tip-html");const text=anchor.getAttribute("data-tip");if(!html&&!text){return;}
clearTimeout(tipHideTimer);if(tipAnchor&&tipAnchor!==anchor){tipAnchor.classList.remove("chip-tip-active");}
tipAnchor=anchor;anchor.classList.add("chip-tip-active");if(html){chipTooltip.innerHTML=html;chipTooltip.classList.add("chip-tooltip--html");}else{chipTooltip.textContent=text;chipTooltip.classList.remove("chip-tooltip--html");}
chipTooltip.classList.toggle("chip-tooltip--pinned",tipPinned||!!(html&&chipTooltip.querySelector("a")));chipTooltip.hidden=false;positionChipTooltip(anchor);}
function hideChipTooltip(delay){clearTimeout(tipHideTimer);tipHideTimer=setTimeout(function(){if(tipAnchor){tipAnchor.classList.remove("chip-tip-active");}
chipTooltip.hidden=true;chipTooltip.classList.remove("chip-tooltip--pinned");tipPinned=false;tipAnchor=null;},delay||0);}
if(hoverCapable){document.addEventListener("pointerover",function(e){if(e.pointerType!=="mouse"){return;}
const chip=tipChipFromEvent(e);if(chip&&!tipPinned){showChipTooltip(chip);}},true);document.addEventListener("pointerout",function(e){if(e.pointerType!=="mouse"){return;}
const chip=tipChipFromEvent(e);if(chip&&!tipPinned&&tipAnchor===chip&&!chip.contains(e.relatedTarget)){hideChipTooltip(100);}},true);}
chipTooltip.addEventListener("pointerenter",function(){clearTimeout(tipHideTimer);});chipTooltip.addEventListener("pointerleave",function(e){if(tipPinned||e.pointerType!=="mouse"){return;}
if(tipAnchor&&tipAnchor.contains(e.relatedTarget)){return;}
hideChipTooltip(100);});document.addEventListener("keydown",function(e){const chip=tipChipFromEvent(e);if(!chip){return;}
if(e.key==="Escape"&&tipAnchor===chip){hideChipTooltip(0);chip.blur();return;}
if((e.key===" "||e.key==="Enter")&&!hoverCapable){e.preventDefault();if(tipAnchor===chip){hideChipTooltip(0);}else{showChipTooltip(chip);}}});document.addEventListener("click",function(e){if(tipPinned&&chipTooltip.contains(e.target)){return;}
const chip=tipChipFromEvent(e);if(!chip){if(tipAnchor){hideChipTooltip(0);}
return;}
if(chip.hasAttribute("data-tip-html")&&chipTooltip.querySelector("a")){showChipTooltip(chip);tipPinned=true;chipTooltip.classList.add("chip-tooltip--pinned");e.stopPropagation();return;}
const touchLike=e.pointerType==="touch"||!hoverCapable;if(!touchLike){return;}
e.stopPropagation();if(tipAnchor===chip){hideChipTooltip(0);}else{showChipTooltip(chip);}},true);document.addEventListener("focusin",function(e){const chip=tipChipFromEvent(e);if(chip){showChipTooltip(chip);}});document.addEventListener("focusout",function(e){const chip=tipChipFromEvent(e);if(chip&&tipAnchor===chip){hideChipTooltip(0);}});window.addEventListener("scroll",function(){if(tipAnchor&&!chipTooltip.hidden){positionChipTooltip(tipAnchor);}},true);window.addEventListener("resize",function(){if(tipAnchor&&!chipTooltip.hidden){positionChipTooltip(tipAnchor);}});}
function initSkillCardPopover(){const state=window.AFKJ.state;const popoverModule=window.AFKJ.skills;const backdrop=document.createElement("div");backdrop.className="skill-card-popover-backdrop";backdrop.hidden=true;const popover=document.createElement("div");popover.id="skill-card-popover";popover.className="skill-card-popover";popover.hidden=true;popover.setAttribute("role","dialog");popover.setAttribute("aria-modal","true");popover.setAttribute("aria-labelledby","skill-popover-title");document.body.appendChild(backdrop);document.body.appendChild(popover);let anchorCard=null;function setCardExpanded(card,expanded){if(!card){return;}
card.setAttribute("aria-expanded",expanded?"true":"false");card.classList.toggle("skill-card-active",expanded);}
function viewportMetrics(){const viewport=window.visualViewport;if(!viewport){return{top:0,left:0,width:window.innerWidth,height:window.innerHeight,};}
return{top:viewport.offsetTop,left:viewport.offsetLeft,width:viewport.width,height:viewport.height,};}
function clearPopoverLayout(){popover.style.top="";popover.style.left="";popover.style.width="";popover.style.height="";popover.style.maxHeight="";popover.style.visibility="";}
function positionSkillPopover(card){const cardRect=card.getBoundingClientRect();const offset=20;const viewMargin=8;const view=viewportMetrics();const isNarrow=view.width<=600;const heightCap=Math.min(view.height*(isNarrow?0.82:0.6),420);popover.style.maxHeight=heightCap+"px";popover.style.visibility="hidden";popover.hidden=false;const popW=popover.offsetWidth;const popH=popover.offsetHeight;const viewCenter=view.left+view.width/2;const cardCenter=cardRect.left+cardRect.width/2;const alignRight=cardCenter>=viewCenter;let left;let top=cardRect.bottom-offset-popH;if(alignRight){left=cardRect.right-offset-popW;}else{left=cardRect.left+offset;}
const maxLeft=view.left+view.width-popW-viewMargin;left=Math.max(view.left+viewMargin,Math.min(left,maxLeft));top=Math.max(view.top+viewMargin,Math.min(top,view.top+view.height-popH-viewMargin));popover.style.top=top+"px";popover.style.left=left+"px";popover.style.visibility="";}
function hideSkillPopover(){if(anchorCard){setCardExpanded(anchorCard,false);}
popover.hidden=true;backdrop.hidden=true;anchorCard=null;clearPopoverLayout();}
function showSkillPopover(card,cardData){if(!card||!cardData){return;}
if(anchorCard===card){hideSkillPopover();return;}
if(anchorCard){setCardExpanded(anchorCard,false);}
anchorCard=card;popover.innerHTML=popoverModule.formatSkillDetail(cardData);backdrop.hidden=false;popover.hidden=false;setCardExpanded(card,true);positionSkillPopover(card);}
state.closeSkillCardPopover=hideSkillPopover;popover.addEventListener("click",function(e){if(e.target.closest(".skill-popover-close")){e.stopPropagation();hideSkillPopover();}});function skillCardFromEvent(e){const chip=e.target.closest(".skill-card-tags .chip");if(chip){return null;}
return e.target.closest(".skill-card[data-skill-category]");}
function openFromCard(card){const data=popoverModule.skillCardData(card.dataset.skillCategory);if(!data){return;}
showSkillPopover(card,data);}
document.addEventListener("click",function(e){const card=skillCardFromEvent(e);if(card){e.preventDefault();e.stopPropagation();openFromCard(card);return;}
if(anchorCard&&!popover.contains(e.target)&&!anchorCard.contains(e.target)){hideSkillPopover();}});backdrop.addEventListener("click",function(){hideSkillPopover();});document.addEventListener("keydown",function(e){const card=e.target.closest(".skill-card[data-skill-category]");if(card&&(e.key==="Enter"||e.key===" ")&&!e.target.closest(".skill-card-tags .chip")){e.preventDefault();openFromCard(card);return;}
if(e.key==="Escape"&&anchorCard){hideSkillPopover();anchorCard.focus();}});window.addEventListener("scroll",function(){if(anchorCard&&!popover.hidden){positionSkillPopover(anchorCard);}},true);window.addEventListener("resize",function(){if(anchorCard&&!popover.hidden){positionSkillPopover(anchorCard);}});if(window.visualViewport){window.visualViewport.addEventListener("resize",function(){if(anchorCard&&!popover.hidden){positionSkillPopover(anchorCard);}});window.visualViewport.addEventListener("scroll",function(){if(anchorCard&&!popover.hidden){positionSkillPopover(anchorCard);}});}}
function initThemeToggle(){const theme=window.AFKJ.theme;const dom=window.AFKJ.state.dom;const input=dom.themeToggle;if(!input){return;}
theme.syncToggleControl(input);input.addEventListener("change",function(){const next=input.checked?"dark":"light";theme.applyThemeOverride(next);theme.syncToggleControl(input);});const colorMq=window.matchMedia("(prefers-color-scheme: dark)");colorMq.addEventListener("change",function(){if(!theme.readStoredThemeOverride()){theme.syncToggleControl(input);}});}
window.AFKJ.ui={updateListStickyOffset:updateListStickyOffset,updateHeaderNav:updateHeaderNav,updateFiltersToggleLabel:updateFiltersToggleLabel,setFiltersCollapsed:setFiltersCollapsed,initFiltersCollapse:initFiltersCollapse,initWelcomeWarning:initWelcomeWarning,initChipTooltips:initChipTooltips,initSkillCardPopover:initSkillCardPopover,initThemeToggle:initThemeToggle,};})();window.AFKJ=window.AFKJ||{};(function(){const utils=window.AFKJ.utils;const config=window.AFKJ.config;const escapeHtml=utils.escapeHtml.bind(utils);function renderHeroPortrait(hero,extraClass){const factionKey=utils.factionDataKey(hero.faction);const portraitSrc=utils.assetUrl(utils.characterPortraitPath(hero));return('<div class="hero-card-portrait hero-card-portrait--'+
escapeHtml(factionKey)+
(extraClass?" "+extraClass:"")+'">'+'<div class="hero-card-portrait-frame">'+'<img class="hero-card-character-portrait" src="'+
escapeHtml(portraitSrc)+'" alt="" loading="lazy" onerror="this.style.opacity=0.3">'+"</div></div>");}
function renderListHeroPortrait(hero){const factionKey=utils.factionDataKey(hero.faction);return('<span class="list-hero-hex" data-faction="'+
escapeHtml(factionKey)+'" aria-hidden="true">'+'<span class="list-hero-hex-wrap">'+
renderHeroPortrait(hero,"list-portrait")+"</span></span>");}
function renderGridCardFactionIcon(hero){if(!hero.faction){return"";}
const icon=utils.iconPath("factions",hero.faction);if(!icon){return"";}
return('<img class="hero-card-faction-icon" src="'+
utils.assetUrl(icon)+'" alt="'+
escapeHtml(hero.faction)+'" loading="lazy">');}
function renderGridCardClassIcon(hero){if(!hero.class){return"";}
const icon=utils.iconPath("class",hero.class);if(!icon){return"";}
return('<span class="hero-card-class-badge">'+'<img src="'+
utils.assetUrl(icon)+'" alt="'+
escapeHtml(hero.class)+'" loading="lazy">'+"</span>");}
function renderGridCardFactionStack(hero){const factionIcon=renderGridCardFactionIcon(hero);const classIcon=renderGridCardClassIcon(hero);if(!factionIcon&&!classIcon){return"";}
return('<div class="hero-card-faction-stack">'+
factionIcon+
classIcon+"</div>");}
function renderGridCardRole(hero){const meta=window.AFKJ.tiers.roleCategoryMeta(hero.roleCategory)||config.ROLE_CATEGORY_META[hero.roleCategory];if(!meta){return"";}
return('<span class="hero-card-role '+
meta.className+'">'+
escapeHtml(meta.label)+"</span>");}
function buildReferenceWavePath(options){const leftX=options.leftX;const rightX=options.rightX;const curveRightX=options.curveRightX!=null?options.curveRightX:rightX;const peakX=options.peakX;const troughX=options.troughX;const peakY=options.peakY;const troughY=options.troughY;const leftY=options.leftY;const endY=options.endY;const xShift=options.xShift||0;const xScale=options.xScale||1;const xAnchor=options.xAnchor!=null?options.xAnchor:50;const step=1.5;function mapX(x){const shifted=x+xShift;if(xScale===1){return shifted;}
return xAnchor+(shifted-xAnchor)*xScale;}
function edgeY(x){if(x<=peakX){const t=(x-leftX)/(peakX-leftX);return leftY+(peakY-leftY)*(1-Math.cos(Math.PI*t))/2;}
if(x<=troughX){const t=(x-peakX)/(troughX-peakX);return peakY+(troughY-peakY)*(1-Math.cos(Math.PI*t))/2;}
if(x>=curveRightX){return endY;}
const t=(x-troughX)/(curveRightX-troughX);return troughY-(troughY-endY)*(1-Math.cos(Math.PI*t))/2;}
function fmt(n){return(Math.round(n*100)/100).toString();}
let d="M"+fmt(mapX(leftX))+" "+fmt(edgeY(leftX));for(let x=leftX+step;x<rightX;x+=step){d+=" L"+fmt(mapX(x))+" "+fmt(edgeY(x));}
d+=" L"+fmt(mapX(rightX))+" "+fmt(edgeY(rightX));d+=" L"+fmt(mapX(rightX))+" 100 L"+fmt(mapX(leftX))+" 100 Z";return d;}
function heroCardWavePaths(){const panelPeakX=27;const panelTroughX=panelPeakX+(78-panelPeakX)*1.3;return{panelPath:buildReferenceWavePath({leftX:-15,rightX:115,peakX:panelPeakX,troughX:panelTroughX,peakY:10,troughY:28,leftY:23,endY:25,}),accentPath:buildReferenceWavePath({leftX:-22,rightX:125,curveRightX:130,peakX:40,troughX:95,peakY:1,troughY:19,leftY:9,endY:11,xShift:-20,}),};}
function renderHeroCardWave(patternId){const paths=heroCardWavePaths();const hatchId="hero-panel-hatch-"+patternId;return('<div class="hero-card-wave" aria-hidden="true">'+'<svg class="hero-card-wave-svg" viewBox="0 0 100 100" preserveAspectRatio="none">'+"<defs>"+'<pattern id="'+
hatchId+'" width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">'+'<rect width="3" height="0.4" y="2.4" fill="var(--fc-hatch)"></rect>'+"</pattern></defs>"+'<path class="hero-card-wave-accent" d="'+
paths.accentPath+'"></path>'+'<path class="hero-card-wave-panel" d="'+
paths.panelPath+'"></path>'+'<path class="hero-card-wave-panel-hatch" d="'+
paths.panelPath+'" fill="url(#'+
hatchId+')"></path></svg></div>');}
function renderCompactCardWave(patternId){const paths=heroCardWavePaths();const hatchId="hero-compact-hatch-"+patternId;return('<div class="hero-compact-wave" aria-hidden="true">'+'<svg class="hero-compact-wave-svg" viewBox="0 0 100 100" preserveAspectRatio="none">'+"<defs>"+'<pattern id="'+
hatchId+'" width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">'+'<rect width="3" height="0.4" y="2.4" fill="var(--compact-wave-hatch)"></rect>'+"</pattern></defs>"+'<g transform="translate(40 100) scale(2 1) rotate(-90)">'+'<path class="hero-compact-wave-accent" d="'+
paths.accentPath+'"></path>'+'<path class="hero-compact-wave-panel" d="'+
paths.panelPath+'"></path>'+'<path class="hero-compact-wave-panel-hatch" d="'+
paths.panelPath+'" fill="url(#'+
hatchId+')"></path></g></svg></div>');}
const HERO_CARD_NAME_BASE_CQI=13.5;const HERO_CARD_NAME_NARROW_CHARS={i:0.3,l:0.3,I:0.3,j:0.5,t:0.5,};function heroCardNameWordVisibleLength(word){let visible=0;for(let i=0;i<word.length;i++){visible+=HERO_CARD_NAME_NARROW_CHARS[word[i]]??1;}
return visible;}
function heroCardNameVisibleLength(text){const words=text.trim().split(/\s+/).filter(Boolean);if(!words.length){return 0;}
const visibleLengths=words.map(heroCardNameWordVisibleLength);visibleLengths.forEach(function(_,index){if(words[index].length===1&&index>0){visibleLengths[index]+=visibleLengths[index-1]+1;}});return Math.max.apply(null,visibleLengths);}
function fitHeroCardName(h2){const text=h2.textContent||"";if(text.length<7){return;}
const visibleLength=heroCardNameVisibleLength(text);if(visibleLength<7){return;}
const reduction=(visibleLength-7)*2.2;h2.style.fontSize="calc("+HERO_CARD_NAME_BASE_CQI+"cqi - "+reduction+"cqi)";}
function fitHeroCardNames(){const state=window.AFKJ.state;if(state.viewMode==="map"){const roots=[];if(state.dom.mixHeroGrid){roots.push(state.dom.mixHeroGrid);}
roots.forEach(function(root){root.querySelectorAll(".hero-card-name h2").forEach(fitHeroCardName);});return;}
if(state.viewMode==="heroes"){const roots=[];if(state.dom.heroesConfiguredGrid){roots.push(state.dom.heroesConfiguredGrid);}
if(state.dom.heroesUnconfiguredGrid){roots.push(state.dom.heroesUnconfiguredGrid);}
roots.forEach(function(root){root.querySelectorAll(".hero-card-name h2").forEach(fitHeroCardName);});return;}
if(state.viewMode==="grid"&&state.dom.heroGrid){state.dom.heroGrid.querySelectorAll(".hero-card-name h2").forEach(fitHeroCardName);}}
function scheduleFitHeroCardNames(){const run=fitHeroCardNames;if(document.fonts&&document.fonts.ready){document.fonts.ready.then(run).catch(run);}else{run();}}
function buildHeroCardHtml(h,opts){opts=opts||{};const factionKey=utils.factionDataKey(h.faction);let extraClass=opts.extraClass||"";if(opts.marked){extraClass+=" hero-card--mix-marked";}
const dragAttr=opts.draggable?' draggable="true"':"";const sourceAttr=opts.mixSource?' data-mix-source="'+escapeHtml(opts.mixSource)+'"':"";const roleAttr=opts.role?' role="'+escapeHtml(opts.role)+'"':"";const cardHtml='<article class="hero-card afkj-box afkj-box-sm'+
extraClass+'" data-slug="'+
escapeHtml(h.slug)+'" data-faction="'+
escapeHtml(factionKey)+'"'+
dragAttr+
sourceAttr+
roleAttr+' tabindex="0" aria-label="'+
escapeHtml(h.name)+'">'+
renderHeroPortrait(h)+
renderHeroCardWave(h.slug)+'<div class="hero-card-info">'+'<div class="hero-card-name"><h2>'+
escapeHtml(h.name)+"</h2></div>"+'<div class="hero-card-meta">'+
renderGridCardRole(h)+"</div></div>"+
renderGridCardFactionStack(h)+"</article>";if(opts.chromeHtml){return('<div class="hero-card-wrapper'+
(opts.marked?" hero-card-wrapper--mix-marked":"")+'">'+
cardHtml+
opts.chromeHtml+"</div>");}
return cardHtml;}
function renderGrid(){const state=window.AFKJ.state;const list=window.AFKJ.utils.filteredHeroes();state.dom.heroGrid.innerHTML=list.map(function(h){return buildHeroCardHtml(h,{role:"link"});}).join("");state.dom.emptyState.classList.toggle("hidden",list.length>0);scheduleFitHeroCardNames();}
window.AFKJ.views.grid={renderHeroPortrait:renderHeroPortrait,renderListHeroPortrait:renderListHeroPortrait,renderGridCardFactionIcon:renderGridCardFactionIcon,renderGridCardClassIcon:renderGridCardClassIcon,renderGridCardFactionStack:renderGridCardFactionStack,renderGridCardRole:renderGridCardRole,renderHeroCardWave:renderHeroCardWave,renderCompactCardWave:renderCompactCardWave,buildHeroCardHtml:buildHeroCardHtml,scheduleFitHeroCardNames:scheduleFitHeroCardNames,renderGrid:renderGrid,};})();window.AFKJ=window.AFKJ||{};(function(){const utils=window.AFKJ.utils;const config=window.AFKJ.config;const chips=window.AFKJ.chips;const gridView=window.AFKJ.views.grid;const escapeHtml=utils.escapeHtml.bind(utils);const CC_EFFECT_TYPES=["Stun","Knock down","Knock up","Knock back","Frighten","Silence","Charm","Sleep","Displace","Bind","Interrupt","Taunt","Blind","Disarm",];const ANTI_CC_EFFECT_TYPES=["Unaffected","Steadfast","Immune","Untargetable","Cleanse",];let BUFF_EFFECT_TYPES=[];let DEBUFF_EFFECT_TYPES=[];const EFFECT_CC_COLUMN="Crowd Control";const EFFECT_ANTI_CC_COLUMN="Crowd Control Counter";const EFFECT_BUFF_COLUMN="Buffs";const EFFECT_DEBUFF_COLUMN="Debuffs";const EFFECT_NORMAL_DMG_COLUMN="Normal DMG";const EFFECT_DEFENSE_IGNORING_DMG_COLUMN="Defense ignoring DMG";const NORMAL_DMG_TYPES=["Magic","Physical","Max HP-based damage","Lost HP-based damage",];const DEFENSE_IGNORING_DMG_TYPES=["True damage","HP loss"];const CC_EFFECT_TYPE_SET=Object.create(null);CC_EFFECT_TYPES.forEach(function(label){CC_EFFECT_TYPE_SET[label.toLowerCase()]=label;});const ANTI_CC_EFFECT_TYPE_SET=Object.create(null);ANTI_CC_EFFECT_TYPES.forEach(function(label){ANTI_CC_EFFECT_TYPE_SET[label.toLowerCase()]=label;});let BUFF_EFFECT_TYPE_SET=Object.create(null);let DEBUFF_EFFECT_TYPE_SET=Object.create(null);const DMG_EFFECT_TYPE_SET=Object.create(null);NORMAL_DMG_TYPES.concat(DEFENSE_IGNORING_DMG_TYPES).forEach(function(label){DMG_EFFECT_TYPE_SET[label.toLowerCase()]=label;});const ROLE_BY_LABEL=Object.create(null);Object.keys(config.ROLE_CATEGORY_META).forEach(function(key){const meta=config.ROLE_CATEGORY_META[key];const lower=meta.label.toLowerCase();if(!ROLE_BY_LABEL[lower]){ROLE_BY_LABEL[lower]={key:key,meta:meta};}});const MOVEMENT_BY_LOWER=Object.create(null);chips.MOVEMENT_KEYS.forEach(function(key){const lower=key.toLowerCase();if(!MOVEMENT_BY_LOWER[lower]){MOVEMENT_BY_LOWER[lower]=chips.MOVEMENT_DEFINITIONS[key];}});const CATEGORY_ICON_DIR={Faction:"factions",Class:"class",};function lookupColumnCategory(column,value){if(Object.hasOwn(CATEGORY_ICON_DIR,column)){return{kind:column.toLowerCase(),icon:utils.iconPath(CATEGORY_ICON_DIR[column],value),};}
if(column==="Role"){const role=ROLE_BY_LABEL[String(value||"").trim().toLowerCase()];return{kind:"role",key:role?role.key:null,meta:role?role.meta:null,};}
return null;}
function syncEffectTypeSetsFromColumns(listColumnsById){const buffs=[];const debuffs=[];const buffSet=Object.create(null);const debuffSet=Object.create(null);const byId=listColumnsById||Object.create(null);Object.keys(byId).forEach(function(id){const col=byId[id];if(!col||!col.label){return;}
const label=col.label;const lower=label.toLowerCase();if(col.polarity==="buff"){if(!buffSet[lower]){buffs.push(label);buffSet[lower]=label;}}else if(col.polarity==="debuff"){if(!debuffSet[lower]){debuffs.push(label);debuffSet[lower]=label;}}});BUFF_EFFECT_TYPES=buffs;DEBUFF_EFFECT_TYPES=debuffs;BUFF_EFFECT_TYPE_SET=buffSet;DEBUFF_EFFECT_TYPE_SET=debuffSet;}
function canonicalCcEffectType(label){const trimmed=(label||"").trim();if(!trimmed){return"";}
const lower=trimmed.toLowerCase();return CC_EFFECT_TYPE_SET[lower]||ANTI_CC_EFFECT_TYPE_SET[lower]||"";}
function canonicalBuffDebuffEffectType(label){const trimmed=(label||"").trim();if(!trimmed){return"";}
const lower=trimmed.toLowerCase();return BUFF_EFFECT_TYPE_SET[lower]||DEBUFF_EFFECT_TYPE_SET[lower]||"";}
function canonicalDmgEffectType(label){const trimmed=(label||"").trim();if(!trimmed){return"";}
return DMG_EFFECT_TYPE_SET[trimmed.toLowerCase()]||"";}
function canonicalMergedEffectType(label){return(canonicalCcEffectType(label)||canonicalBuffDebuffEffectType(label)||canonicalDmgEffectType(label));}
function isMergedCcColumn(column){return column===EFFECT_CC_COLUMN||column===EFFECT_ANTI_CC_COLUMN;}
function isMergedBuffDebuffColumn(column){return column===EFFECT_BUFF_COLUMN||column===EFFECT_DEBUFF_COLUMN;}
function isMergedDmgColumn(column){return(column===EFFECT_NORMAL_DMG_COLUMN||column===EFFECT_DEFENSE_IGNORING_DMG_COLUMN);}
function isMergedEffectColumn(column){return(isMergedCcColumn(column)||isMergedBuffDebuffColumn(column)||isMergedDmgColumn(column));}
const TIMING_RANK={permanent:50,"start of battle":40,form:35,"on ultimate":30,"on skill":25,once:20,"conditional (frequent)":15,conditional:10,"conditional (rare)":5,};const STRENGTH_RANK={high:3,average:2,low:1,};let columnFilterPointerHandler=null;function parseCsv(text){const rows=[];let row=[];let field="";let inQuotes=false;for(let i=0;i<text.length;i++){const c=text[i];if(inQuotes){if(c==='"'){if(text[i+1]==='"'){field+='"';i++;}else{inQuotes=false;}}else{field+=c;}}else if(c==='"'){inQuotes=true;}else if(c===","){row.push(field);field="";}else if(c==="\n"||(c==="\r"&&text[i+1]==="\n")){row.push(field);if(row.some(function(cell){return cell.length>0;})){rows.push(row);}
row=[];field="";if(c==="\r"){i++;}}else if(c!=="\r"){field+=c;}}
if(field.length||row.length){row.push(field);rows.push(row);}
return rows;}
function listColumnMeta(columnId){const state=window.AFKJ.state;return state.listColumnsById&&Object.hasOwn(state.listColumnsById,columnId)?state.listColumnsById[columnId]:null;}
function listColumnDisplayLabel(columnId){const meta=listColumnMeta(columnId);return meta?meta.label:columnId;}
function parseEffectColumnLabel(column){if(column===EFFECT_BUFF_COLUMN){return{base:column,polarity:"buff",tier:""};}
if(column===EFFECT_DEBUFF_COLUMN){return{base:column,polarity:"debuff",tier:""};}
if(isMergedDmgColumn(column)){return{base:column,polarity:"damage",tier:""};}
const meta=listColumnMeta(column);if(meta){return{base:meta.label,polarity:meta.polarity,tier:"",};}
const parsed=chips.parseEffectLabelParts(column);return{base:parsed.base,polarity:null,tier:parsed.tier,};}
function isTimingSegment(segment){const lower=segment.trim().toLowerCase();if(Object.prototype.hasOwnProperty.call(TIMING_RANK,lower)){return true;}
if(lower.indexOf("start of battle")!==-1){return true;}
if(lower.indexOf("on ultimate")!==-1){return true;}
if(lower.indexOf("on skill")!==-1){return true;}
if(lower.indexOf("permanent")!==-1){return true;}
return false;}
function parseEffectCellPart(text){const segments=chips.splitSummarySegments(text);let effect="";let quality="";let conditional="";let timing="";if(segments.length){const leading=canonicalMergedEffectType(segments[0]);if(leading){effect=leading;segments.shift();}}
function popTrailingQuality(){if(!segments.length){return;}
const last=chips.unwrapBackticks(segments[segments.length-1]);const lower=last.toLowerCase();if(chips.QUALITY_CLASS[lower]){quality=last;segments.pop();}}
function popTrailingConditional(){if(!segments.length){return;}
const last=segments[segments.length-1];if(/conditional/i.test(last)){conditional=last;segments.pop();}}
function popTrailingTiming(){if(!segments.length){return;}
const last=segments[segments.length-1];if(isTimingSegment(last)){timing=last;segments.pop();}}
popTrailingConditional();popTrailingQuality();popTrailingConditional();popTrailingTiming();const targeting=segments.join(" — ");return{effect:effect,targeting:targeting,quality:quality,conditional:conditional,timing:timing,};}
function renderEffectConditionalChip(conditionalText){if(!conditionalText){return"";}
const condMatch=conditionalText.match(/conditional\s*\(([^)]+)\)/i);if(condMatch){return"";}
return(' <span class="chip chip-generic chip-has-tip"'+
chips.chipTipAttrs(chips.conditionalTooltip(conditionalText))+">🎲 "+
escapeHtml(conditionalText)+"</span>");}
function renderEffectCellPart(column,text){if(!text||!text.trim()){return"";}
const colMeta=parseEffectColumnLabel(column);const parsed=parseEffectCellPart(text.trim());const pillBase=parsed.effect||colMeta.base;let conditionalParam="";if(parsed.conditional){const condMatch=parsed.conditional.match(/conditional\s*\(([^)]+)\)/i);if(condMatch){conditionalParam=condMatch[1].trim();}}
let html=chips.renderMergedEffectPill(pillBase,parsed.quality,colMeta.tier||"",conditionalParam,colMeta.polarity);if(parsed.targeting){html+=" "+chips.renderBuffTargetingChip(parsed.targeting);}
if(parsed.timing){const timingChip=chips.tryChipify(parsed.timing);html+=" "+
(timingChip!==null?timingChip:chips.formatTag(parsed.timing));}
html+=renderEffectConditionalChip(parsed.conditional);return html;}
function getListCellRawValue(row,colIdx,col){const state=window.AFKJ.state;const tiers=window.AFKJ.tiers;let cellValue=row[colIdx]||"";const hero=state.heroByName[row[0]||""];if(col==="Role"&&!String(cellValue||"").trim()&&hero){const roleMeta=tiers.roleCategoryMeta(hero.roleCategory);if(roleMeta){cellValue=roleMeta.label;}}
if(hero&&tiers.TIER_CSV_HEADERS[col]&&!String(cellValue||"").trim()){const tierCol=tiers.TIER_CSV_COLUMNS.find(function(t){return t.header===col;});if(tierCol){cellValue=tiers.getHeroPrydwenTiers(hero)[tierCol.key]||"?";}}
return String(cellValue||"").trim();}
const FILTER_GROUP_META=[{id:"targeting",label:"Targeting"},{id:"quality",label:"Magnitude"},{id:"timing",label:"Timing"},{id:"conditional",label:"Conditional"},{id:"other",label:"Other"},];function filterGroupMetaForColumn(column){if(column===EFFECT_CC_COLUMN){return[{id:"effect",label:"Effect"},{id:"targeting",label:"Targeting"},{id:"quality",label:"Magnitude"},];}
if(column===EFFECT_ANTI_CC_COLUMN){return[{id:"effect",label:"Effect"},{id:"targeting",label:"Targeting"},{id:"timing",label:"Timing"},];}
if(isMergedBuffDebuffColumn(column)){return[{id:"effect",label:"Effect"},{id:"targeting",label:"Targeting"},{id:"quality",label:"Magnitude"},{id:"conditional",label:"Conditional"},];}
if(isMergedDmgColumn(column)){return[{id:"effect",label:"Effect"},{id:"targeting",label:"Targeting"},{id:"quality",label:"Magnitude"},{id:"conditional",label:"Conditional"},];}
return FILTER_GROUP_META;}
function classifyFilterAtom(value){const trimmed=(value||"").trim();if(!trimmed){return"other";}
const lower=trimmed.toLowerCase();if(canonicalMergedEffectType(trimmed)){return"effect";}
if(chips.QUALITY_CLASS[lower]){return"quality";}
if(chips.SPEED_CLASS[lower]){return"quality";}
if(/conditional/i.test(trimmed)){return"conditional";}
if(isTimingSegment(trimmed)){return"timing";}
if(Object.hasOwn(config.TARGETING_DEFINITIONS,lower)){return"targeting";}
return"other";}
function splitSelectedByFilterGroup(selected){const groups={};selected.forEach(function(value){const kind=classifyFilterAtom(value);if(!groups[kind]){groups[kind]=new Set();}
groups[kind].add(value);});return groups;}
function atomSetMatchesGroupedSelection(atomSet,selectedByGroup,groupMeta){const metas=groupMeta||FILTER_GROUP_META;const normalized={};atomSet.forEach(function(atom){normalized[atom.toLowerCase()]=atom;});return metas.every(function(meta){const groupSelected=selectedByGroup[meta.id];if(!groupSelected||!groupSelected.size){return true;}
let groupMatched=false;groupSelected.forEach(function(value){if(normalized[value.toLowerCase()]){groupMatched=true;}});return groupMatched;});}
function sortFilterOptionValues(values,column){const isTier=window.AFKJ.tiers.TIER_CSV_HEADERS[column];const isRole=column==="Role";if(isTier){return values.slice().sort(function(a,b){return tierFilterSortRank(a)-tierFilterSortRank(b);});}
if(isRole){return values.slice().sort(function(a,b){const metaA=window.AFKJ.tiers.roleCategoryMeta(a)||config.ROLE_CATEGORY_META[a];const metaB=window.AFKJ.tiers.roleCategoryMeta(b)||config.ROLE_CATEGORY_META[b];const rankA=metaA?config.ROLE_FILTER_ORDER.indexOf(a):99;const rankB=metaB?config.ROLE_FILTER_ORDER.indexOf(b):99;return rankA-rankB;});}
if(values.length&&values.every(function(value){return!!canonicalMergedEffectType(value);})){return values.slice().sort(function(a,b){return mergedEffectFilterSortRank(a,column)-
mergedEffectFilterSortRank(b,column);});}
return values.slice().sort();}
function tierFilterSortRank(value){const idx=window.AFKJ.tiers.TIER_FILTER_ORDER.indexOf(value);return idx>=0?idx:99;}
function mergedEffectFilterSortRank(value,column){if(column===EFFECT_BUFF_COLUMN){const buffIdx=BUFF_EFFECT_TYPES.indexOf(value);return buffIdx>=0?buffIdx:99;}
if(column===EFFECT_DEBUFF_COLUMN){const debuffIdx=DEBUFF_EFFECT_TYPES.indexOf(value);return debuffIdx>=0?debuffIdx:99;}
if(column===EFFECT_NORMAL_DMG_COLUMN){const dmgIdx=NORMAL_DMG_TYPES.indexOf(value);return dmgIdx>=0?dmgIdx:99;}
if(column===EFFECT_DEFENSE_IGNORING_DMG_COLUMN){const dmgIdx=DEFENSE_IGNORING_DMG_TYPES.indexOf(value);return dmgIdx>=0?dmgIdx:99;}
const ccIdx=CC_EFFECT_TYPES.indexOf(value);if(ccIdx>=0){return ccIdx;}
const antiIdx=ANTI_CC_EFFECT_TYPES.indexOf(value);if(antiIdx>=0){return antiIdx;}
return 99;}
function buildEffectColumnFilterGroups(col,idx){const state=window.AFKJ.state;const groupMeta=filterGroupMetaForColumn(col);const byGroup={};state.csvRows.forEach(function(row){const raw=getListCellRawValue(row,idx,col);if(!raw){return;}
extractCellFilterAtoms(col,raw).forEach(function(v){const kind=classifyFilterAtom(v);if(!byGroup[kind]){byGroup[kind]=new Set();}
byGroup[kind].add(v);});});return groupMeta.map(function(meta){const values=byGroup[meta.id];return{id:meta.id,label:meta.label,values:values?sortFilterOptionValues(Array.from(values),col):[],};}).filter(function(group){return group.values.length;});}
function filterOptionGroupsHasChoices(groups){return groups.some(function(group){return group.values&&group.values.length;});}
function columnFilterCombineMode(colIdx){return window.AFKJ.state.csvColumnFilterCombine[colIdx]||"or";}
function toggleColumnFilterCombine(colIdx){const state=window.AFKJ.state;if(columnFilterCombineMode(colIdx)==="and"){delete state.csvColumnFilterCombine[colIdx];}else{state.csvColumnFilterCombine[colIdx]="and";}
renderList();}
function atomsFromEffectEntry(entry){const atoms=new Set();const trimmed=entry.trim();if(!trimmed){return atoms;}
const parsed=parseEffectCellPart(trimmed);if(parsed.effect){atoms.add(parsed.effect);}
if(parsed.targeting){parsed.targeting.split(/\s*,\s*/).forEach(function(token){const t=token.trim();if(t){atoms.add(t);}});}
if(parsed.quality){atoms.add(parsed.quality);}
if(parsed.conditional){atoms.add(parsed.conditional);}
if(parsed.timing){atoms.add(parsed.timing);}
return atoms;}
function renderBehaviorTagsCell(value){const parts=String(value||"").split(/\s*;\s*/).filter(function(part){return part.trim();});if(!parts.length){return"";}
return('<span class="behavior-tags-cell">'+
parts.map(function(tag){return chips.behaviorTagChip(tag);}).join(" ")+"</span>");}
function extractCellFilterAtoms(column,cellValue){const values=new Set();const raw=String(cellValue||"").trim();if(!raw){return values;}
if(column==="Behavior tags"){raw.split(/\s*;\s*/).forEach(function(tag){const trimmed=tag.trim();if(trimmed){values.add(trimmed);}});return values;}
if(column==="Movement"){raw.split(/\s*\|\s*/).forEach(function(part){const trimmed=part.trim();if(trimmed){values.add(trimmed);}});return values;}
if(isEffectSortColumn(column)){raw.split(/\s*;\s*/).forEach(function(entry){atomsFromEffectEntry(entry).forEach(function(atom){values.add(atom);});});return values;}
values.add(raw);return values;}
function effectEntryAtomSets(cellValue){const raw=String(cellValue||"").trim();if(!raw){return[];}
return raw.split(/\s*;\s*/).map(function(entry){return atomsFromEffectEntry(entry);});}
function buildColumnFilterOptions(){const state=window.AFKJ.state;const filterOptions=[];state.csvHeaders.forEach(function(col,idx){if(idx===0){filterOptions.push([]);return;}
if(isEffectSortColumn(col)){filterOptions.push(buildEffectColumnFilterGroups(col,idx));return;}
const vals=new Set();state.csvRows.forEach(function(row){const raw=getListCellRawValue(row,idx,col);if(!raw)return;const atoms=extractCellFilterAtoms(col,raw);atoms.forEach(vals.add,vals);});const uniqueVals=Array.from(vals);filterOptions.push([{id:"value",label:"",values:sortFilterOptionValues(uniqueVals,col),},]);});state.csvColumnFilterOptions=filterOptions;}
function cellMatchesColumnFilter(column,cellValue,selected,combineMode){if(selected.length===0){return true;}
const rawVal=(cellValue||"").trim();if(!rawVal){return false;}
if(isEffectSortColumn(column)){const selectedByGroup=splitSelectedByFilterGroup(selected);const groupMeta=filterGroupMetaForColumn(column);const entrySets=effectEntryAtomSets(rawVal);return entrySets.some(function(atomSet){return atomSetMatchesGroupedSelection(atomSet,selectedByGroup,groupMeta);});}
const atoms=extractCellFilterAtoms(column,rawVal);const mode=combineMode==="and"?"and":"or";if(mode==="and"){return selected.every(function(value){return atoms.has(value);});}
return selected.some(function(value){return atoms.has(value);});}
const rowCellAtomCache=new WeakMap();function getCachedRowCellAtoms(row,colIdx,col,isEffect,rawVal){let byCol=rowCellAtomCache.get(row);if(!byCol){byCol=Object.create(null);rowCellAtomCache.set(row,byCol);}
const cached=byCol[colIdx];if(cached&&cached.raw===rawVal&&cached.col===col){return cached.value;}
const value=isEffect?effectEntryAtomSets(rawVal):extractCellFilterAtoms(col,rawVal);byCol[colIdx]={raw:rawVal,col:col,value:value};return value;}
function buildActiveColumnFilters(){const state=window.AFKJ.state;const active=[];for(let i=1;i<state.csvHeaders.length;i++){const selected=state.csvColumnFilters[i]||[];if(selected.length===0){continue;}
const col=state.csvHeaders[i];const isEffect=isEffectSortColumn(col);active.push({colIdx:i,col:col,isEffect:isEffect,selected:selected,selectedByGroup:isEffect?splitSelectedByFilterGroup(selected):null,groupMeta:isEffect?filterGroupMetaForColumn(col):null,combine:columnFilterCombineMode(i),});}
return active;}
function rowMatchesColumnFilters(row,activeFilters){const filters=activeFilters||buildActiveColumnFilters();for(let f=0;f<filters.length;f++){const filter=filters[f];const rawVal=(row[filter.colIdx]||"").trim();if(!rawVal){return false;}
if(filter.isEffect){const entrySets=getCachedRowCellAtoms(row,filter.colIdx,filter.col,true,rawVal);const matches=entrySets.some(function(atomSet){return atomSetMatchesGroupedSelection(atomSet,filter.selectedByGroup,filter.groupMeta);});if(!matches){return false;}
continue;}
const atoms=getCachedRowCellAtoms(row,filter.colIdx,filter.col,false,rawVal);const matches=filter.combine==="and"?filter.selected.every(function(value){return atoms.has(value);}):filter.selected.some(function(value){return atoms.has(value);});if(!matches){return false;}}
return true;}
function filterOptionIconHtml(column,value){const trimmed=(value||"").trim();if(!trimmed){return"";}
const lower=trimmed.toLowerCase();const category=lookupColumnCategory(column,value);if(category){if(category.kind==="role"){if(category.meta){return('<span class="col-filter-opt-emoji" aria-hidden="true">'+
category.meta.emoji+"</span>");}}else if(category.icon){return('<img class="col-filter-opt-icon" src="'+
utils.assetUrl(category.icon)+'" alt="">');}}
const movement=MOVEMENT_BY_LOWER[lower];if(movement){return('<span class="col-filter-opt-emoji" aria-hidden="true">'+
movement.emoji+"</span>");}
if(chips.SPEED_CLASS[lower]){const emoji=chips.SPEED_EMOJI[lower]||"⏱️";return('<span class="col-filter-opt-emoji" aria-hidden="true">'+
emoji+"</span>");}
if(chips.QUALITY_CLASS[lower]){const emoji=chips.QUALITY_EMOJI[lower]||"";return('<span class="col-filter-opt-emoji" aria-hidden="true">'+
emoji+"</span>");}
const targeting=Object.hasOwn(config.TARGETING_DEFINITIONS,lower)?config.TARGETING_DEFINITIONS[lower]:null;if(targeting){return('<span class="col-filter-opt-emoji" aria-hidden="true">'+
targeting.emoji+"</span>");}
if(isTimingSegment(trimmed)){return'<span class="col-filter-opt-emoji" aria-hidden="true">⏱️</span>';}
const tagKey=chips.exactTagDefinitionKey(trimmed);if(tagKey){const def=config.TAG_DEFINITIONS[tagKey];return('<span class="col-filter-opt-emoji" aria-hidden="true">'+
def.emoji+"</span>");}
return"";}
function renderColumnFilterPanel(colIdx,column,optionGroups){if(!filterOptionGroupsHasChoices(optionGroups)){return"";}
const state=window.AFKJ.state;const selected=state.csvColumnFilters[colIdx]||[];const selectedSet=new Set(selected);const visibleGroups=optionGroups.filter(function(group){return group.values&&group.values.length;});const showGroupLabels=visibleGroups.length>1;let html='<div class="col-filter-panel" role="group" aria-label="Filter column">';visibleGroups.forEach(function(group,groupIdx){if(showGroupLabels&&group.label){if(groupIdx>0){html+='<div class="col-filter-group-sep" role="separator"></div>';}
html+='<div class="col-filter-group-label">'+
escapeHtml(group.label)+"</div>";}else if(groupIdx>0){html+='<div class="col-filter-group-sep" role="separator"></div>';}
group.values.forEach(function(value){const checked=selectedSet.has(value)?" checked":"";const iconHtml=filterOptionIconHtml(column,value);html+='<label class="col-filter-option">'+'<input type="checkbox" class="col-filter-cb" data-col="'+
colIdx+'" data-group="'+
escapeHtml(group.id)+'" value="'+
escapeHtml(value)+'"'+
checked+">"+'<span class="col-filter-option-body">'+
(iconHtml?'<span class="col-filter-option-icon">'+iconHtml+"</span>":"")+'<span class="col-filter-option-text">'+
escapeHtml(value)+"</span>"+"</span></label>";});});if(selected.length){html+='<button type="button" class="col-filter-clear" data-col="'+
colIdx+'">Clear</button>';}
html+="</div>";return html;}
function renderColumnFilterCombineToggle(colIdx,column){if(column!=="Behavior tags"){return"";}
const mode=columnFilterCombineMode(colIdx);const combineTitle=mode==="and"?"Match all selected tags (and). Click to match any (or).":"Match any selected tag (or). Click to match all (and).";return('<button type="button" class="col-filter-combine-toggle" data-col="'+
colIdx+'" aria-label="Combine filter selections" title="'+
escapeHtml(combineTitle)+'">'+'<span class="col-filter-combine-seg'+
(mode==="or"?" active":"")+'">or</span>'+'<span class="col-filter-combine-seg'+
(mode==="and"?" active":"")+'">and</span>'+"</button>");}
function renderBadgeChip(label,kind){if(!label){return"";}
if(kind==="faction"){const icon=utils.iconPath("factions",label);return('<span class="badge '+
utils.factionClass(label)+'">'+
(icon?'<img src="'+
utils.assetUrl(icon)+'" alt="" loading="lazy">':"")+
escapeHtml(label)+"</span>");}
if(kind==="class"){const icon=utils.iconPath("class",label);return('<span class="badge">'+
(icon?'<img src="'+
utils.assetUrl(icon)+'" alt="" loading="lazy">':"")+
escapeHtml(label)+"</span>");}
return'<span class="badge">'+escapeHtml(label)+"</span>";}
function formatMovementChip(text){const trimmed=text.trim();if(!trimmed){return null;}
const parts=trimmed.split(/\s*\|\s*/);if(parts.length===2){const merged=chips.mergeMovementWithWalkSpeed(parts[0],parts[1]);if(merged){return merged;}}
const lower=trimmed.toLowerCase();const def=MOVEMENT_BY_LOWER[lower];if(def){return chips.chipSpan(def.emoji,trimmed,def.cls);}
return null;}
function renderTableCell(column,value){const rawVal=(value||"").trim();if(!rawVal){return"";}
if(column==="Hero"){const state=window.AFKJ.state;const hero=Object.hasOwn(state.heroByName,rawVal)?state.heroByName[rawVal]:null;return utils.linkifyHero(rawVal,hero?hero.slug:null);}
const category=lookupColumnCategory(column,rawVal);if(category){if(category.kind==="role"){return category.key?window.AFKJ.views.detail.renderRoleCategoryBadge(category.key):escapeHtml(rawVal);}
return renderBadgeChip(rawVal,category.kind);}
if(column==="Signature skill speed"||column==="Non-ultimate speed"){return chips.formatTag(rawVal);}
if(column==="DoT"||column==="HoT"||column==="Summons"||column==="Energy provider"){if(rawVal.toLowerCase()==="yes"){return'<span class="chip chip-generic">✓ yes</span>';}
return escapeHtml(rawVal);}
if(column==="Movement"){const chip=formatMovementChip(rawVal);if(chip!==null){return chip;}
return('<span class="chip chip-movement">🚶 '+
escapeHtml(rawVal)+"</span>");}
if(window.AFKJ.tiers.TIER_CSV_HEADERS[column]){return window.AFKJ.tiers.renderTierTableCell(rawVal);}
if(column==="Behavior tags"){return renderBehaviorTagsCell(rawVal);}
if(isEffectSortColumn(column)){const parts=rawVal.split(/\s*;\s*/).filter(function(part){return part.trim();});if(!parts.length){return"";}
return('<span class="effect-cell-stack">'+
parts.map(function(part){return('<span class="effect-cell-entry">'+
renderEffectCellPart(column,part)+"</span>");}).join("")+"</span>");}
return rawVal.split(/\s*;\s*/).map(function(part){return renderTableEntry(part.trim());}).join(" ");}
function renderTableEntry(text){if(/\s*(?:—|–)\s*/.test(text)){return chips.renderRichLine(text);}
return text.split(/\s*,\s*/).map(function(part){const chip=chips.tryChipify(part.trim());return chip!==null?chip:escapeHtml(part.trim());}).join(" ");}
function isEffectSortColumn(column){if(!column){return false;}
if(isMergedDmgColumn(column)){return true;}
if(column==="Healing"||column==="Shields"){return true;}
if(listColumnMeta(column)){return true;}
if(isMergedEffectColumn(column)){return true;}
return false;}
function listColumnClass(col){const tiers=window.AFKJ.tiers;if(col==="Name"){return"col-name";}
if(col==="Faction"){return"col-faction";}
if(col==="Class"){return"col-class";}
if(col==="Role"){return"col-role";}
if(tiers.TIER_CSV_HEADERS[col]){return"col-tier";}
if(col==="Movement"){return"col-movement";}
if(col==="Behavior tags"){return"col-behavior-tags";}
if(isEffectSortColumn(col)){return"col-effect-stack";}
return"col-general";}
function targetingRank(text){const trimmed=(text||"").trim();if(!trimmed){return 0;}
const meta=chips.targetingTokenMeta(trimmed);if(meta){return meta.rank||0;}
if(trimmed.indexOf(",")!==-1){return trimmed.split(/\s*,\s*/).reduce(function(max,part){return Math.max(max,targetingRank(part));},0);}
if(/\s*(?:—|–)\s*/.test(trimmed)){return chips.splitSummarySegments(trimmed).reduce(function(max,part){return Math.max(max,targetingRank(part));},0);}
return 0;}
function timingRank(text){const lower=text.trim().toLowerCase();if(Object.prototype.hasOwnProperty.call(TIMING_RANK,lower)){return TIMING_RANK[lower];}
if(lower.indexOf("conditional (frequent)")!==-1){return TIMING_RANK["conditional (frequent)"];}
if(lower.indexOf("conditional (rare)")!==-1){return TIMING_RANK["conditional (rare)"];}
if(lower.indexOf("start of battle")!==-1){return TIMING_RANK["start of battle"];}
if(lower.indexOf("on ultimate")!==-1){return TIMING_RANK["on ultimate"];}
if(lower.indexOf("on skill")!==-1){return TIMING_RANK["on skill"];}
if(lower.indexOf("permanent")!==-1){return TIMING_RANK.permanent;}
return 0;}
function parseEffectEntry(entry){const cellMeta=parseEffectCellPart(entry);if(!cellMeta){return{label:entry,targetRank:0,timeRank:0,strengthRank:0};}
const quality=(cellMeta.quality||"").toLowerCase();return{label:cellMeta.effect||cellMeta.targeting||entry,targetRank:targetingRank(cellMeta.targeting),timeRank:timingRank(cellMeta.timing),strengthRank:STRENGTH_RANK[quality]||0,};}
function effectSortKey(cellValue){const trimmed=(cellValue||"").trim();if(!trimmed){return null;}
const parts=trimmed.split(/\s*;\s*/);let best=null;for(let i=0;i<parts.length;i++){const part=parts[i].trim();if(!part){continue;}
const key=parseEffectEntry(part);if(best===null||compareEffectSortKeys(key,best)<0){best=key;}}
return best;}
function compareEffectSortKeys(ka,kb){if(ka.strengthRank!==kb.strengthRank){return kb.strengthRank-ka.strengthRank;}
if(ka.targetRank!==kb.targetRank){return kb.targetRank-ka.targetRank;}
if(ka.timeRank!==kb.timeRank){return kb.timeRank-ka.timeRank;}
return ka.label.localeCompare(kb.label);}
function compareNullableEffectSortKeys(ka,kb){if(ka===null&&kb===null){return 0;}
if(ka===null){return 1;}
if(kb===null){return-1;}
return compareEffectSortKeys(ka,kb);}
function compareEffectCells(av,bv){return compareNullableEffectSortKeys(effectSortKey(av),effectSortKey(bv));}
function compareCsvRows(a,b){const state=window.AFKJ.state;const idx=state.sortColumn;const col=state.csvHeaders[idx];const av=a[idx];const bv=b[idx];if(isEffectSortColumn(col)){return compareEffectCells(av,bv)*state.sortDir;}
if(window.AFKJ.tiers.TIER_CSV_HEADERS[col]){const rankA=window.AFKJ.tiers.prydwenTierRank(av);const rankB=window.AFKJ.tiers.prydwenTierRank(bv);if(rankA!==rankB){return(rankB-rankA)*state.sortDir;}}
const sA=String(av||"").trim();const sB=String(bv||"").trim();const numA=Number(sA);const numB=Number(sB);if(!isNaN(numA)&&!isNaN(numB)){return(numA-numB)*state.sortDir;}
return sA.localeCompare(sB)*state.sortDir;}
function getTableScrollEl(){const state=window.AFKJ.state;return state.dom.listView?state.dom.listView.querySelector(".table-scroll"):null;}
function clearColumnFilterPanelPosition(details){if(!details){return;}
const panel=details.querySelector(".col-filter-panel");if(!panel){return;}
panel.classList.remove("is-floating");panel.style.top="";panel.style.left="";panel.style.minWidth="";panel.style.maxWidth="";}
function positionOpenColumnFilter(){const state=window.AFKJ.state;if(state.openColumnFilter<0||!state.dom.heroesTableHead){return;}
state.dom.heroesTableHead.querySelectorAll("details.col-filter[open]").forEach(function(details){if(parseInt(details.dataset.col,10)!==state.openColumnFilter){clearColumnFilterPanelPosition(details);}});const details=getOpenColumnFilterDetails();if(!details||!details.open){return;}
const panel=details.querySelector(".col-filter-panel");const trigger=details.querySelector(".col-filter-trigger");if(!panel||!trigger){return;}
const rect=trigger.getBoundingClientRect();panel.classList.add("is-floating");panel.style.top=Math.round(rect.bottom+2)+"px";panel.style.left=Math.round(rect.left)+"px";panel.style.minWidth=Math.round(rect.width)+"px";panel.style.maxWidth="16rem";}
function getOpenColumnFilterDetails(){const state=window.AFKJ.state;if(state.openColumnFilter<0||!state.dom.heroesTableHead){return null;}
return state.dom.heroesTableHead.querySelector('details.col-filter[data-col="'+state.openColumnFilter+'"]');}
function isPointerInColumnFilterZone(clientX,clientY){const details=getOpenColumnFilterDetails();if(!details){return false;}
const trigger=details.querySelector(".col-filter-trigger");const panel=details.querySelector(".col-filter-panel");const pad=6;if(trigger&&utils.rectContainsPoint(trigger.getBoundingClientRect(),clientX,clientY,pad)){return true;}
if(panel&&utils.rectContainsPoint(panel.getBoundingClientRect(),clientX,clientY,pad)){return true;}
return false;}
function unbindColumnFilterPointerTracking(){if(columnFilterPointerHandler){document.removeEventListener("pointerdown",columnFilterPointerHandler,true);columnFilterPointerHandler=null;}}
function bindColumnFilterPointerTracking(){unbindColumnFilterPointerTracking();columnFilterPointerHandler=function(e){if(!isPointerInColumnFilterZone(e.clientX,e.clientY)){closeColumnFilter();}};document.addEventListener("pointerdown",columnFilterPointerHandler,true);}
function closeColumnFilter(){const details=getOpenColumnFilterDetails();if(details){details.open=false;clearColumnFilterPanelPosition(details);}
window.AFKJ.state.openColumnFilter=-1;unbindColumnFilterPointerTracking();}
function closeColumnFilterOnScroll(){if(window.AFKJ.state.openColumnFilter>=0){closeColumnFilter();}}
function measureEffectStackCellWidth(cell){const entries=cell.querySelectorAll(".effect-cell-entry");if(!entries.length){return 0;}
let maxWidth=0;entries.forEach(function(ent){let width=0;Array.from(ent.childNodes).forEach(function(node){if(node.nodeType===Node.ELEMENT_NODE){width+=node.getBoundingClientRect().width;}else if(node.nodeType===Node.TEXT_NODE){const range=document.createRange();range.selectNodeContents(node);width+=range.getBoundingClientRect().width;}});maxWidth=Math.max(maxWidth,width);});return maxWidth+32;}
function measureColumnWidths(){const state=window.AFKJ.state;if(!state.dom.heroesTableHead||!state.dom.heroesTableBody||!state.csvHeaders.length){return;}
if(!state.dom.heroesTableBody.rows.length){return;}
const widths=new Array(state.csvHeaders.length).fill(0);const labelRow=state.dom.heroesTableHead.querySelector(".heroes-table-label-row");if(labelRow){let colIdx=0;Array.from(labelRow.cells).forEach(function(cell){widths[colIdx]=Math.max(widths[colIdx],cell.getBoundingClientRect().width);colIdx+=cell.colSpan||1;});}
const filterRow=state.dom.heroesTableHead.querySelector(".heroes-table-filter-row");if(filterRow){let colIdx=1;Array.from(filterRow.cells).forEach(function(cell){widths[colIdx]=Math.max(widths[colIdx],cell.getBoundingClientRect().width);colIdx+=1;});}
Array.from(state.dom.heroesTableBody.rows).forEach(function(row){Array.from(row.cells).forEach(function(cell,idx){const col=state.csvHeaders[idx];const width=isEffectSortColumn(col)&&cell.querySelector(".effect-cell-entry")?measureEffectStackCellWidth(cell):cell.getBoundingClientRect().width;widths[idx]=Math.max(widths[idx],width);});});state.csvColumnWidths=widths.map(function(width){return Math.ceil(width);});}
function updateTableColgroup(){const state=window.AFKJ.state;if(!state.dom.heroesTable){return;}
let colgroup=state.dom.heroesTable.querySelector("colgroup");if(!state.csvColumnWidths.length){if(colgroup){colgroup.remove();}
state.dom.heroesTable.style.tableLayout="";return;}
if(!colgroup){colgroup=document.createElement("colgroup");state.dom.heroesTable.insertBefore(colgroup,state.dom.heroesTableHead);}
colgroup.innerHTML=state.csvColumnWidths.map(function(width){return('<col style="width:'+
width+"px;min-width:"+
width+'px">');}).join("");state.dom.heroesTable.style.tableLayout="fixed";}
function buildListBodyHtml(rows){const state=window.AFKJ.state;const tiers=window.AFKJ.tiers;let bodyHtml="";rows.forEach(function(row){const name=row[0]||"";const hero=state.heroByName[name];bodyHtml+="<tr>";row.forEach(function(cell,idx){const col=state.csvHeaders[idx];let inner;if(col==="Name"){if(hero){inner='<a href="'+
escapeHtml(utils.heroUrl(hero.slug))+'" class="hero-link col-name-link" data-slug="'+
escapeHtml(hero.slug)+'">'+'<span class="col-name-text">'+
escapeHtml(name)+"</span>"+
gridView.renderListHeroPortrait(hero)+"</a>";}else{inner=escapeHtml(name);}}else{inner=renderTableCell(col,getListCellRawValue(row,idx,col));}
let tdCls="";const colCls=listColumnClass(col);if(colCls){tdCls=' class="'+colCls+'"';}
bodyHtml+="<td"+tdCls+">"+inner+"</td>";});bodyHtml+="</tr>";});return bodyHtml;}
function renderList(){const state=window.AFKJ.state;const dom=state.dom;const tiers=window.AFKJ.tiers;if(!state.csvHeaders.length){if(dom.heroesTableHead){dom.heroesTableHead.innerHTML="";}
if(dom.heroesTableBody){dom.heroesTableBody.innerHTML='<tr><td class="empty-state">Table data missing. Run '+"<code>just render-site</code>.</td></tr>";}
if(dom.listEmptyState){dom.listEmptyState.classList.add("hidden");}
return;}
if(!dom.heroesTableHead||!dom.heroesTableBody){return;}
const allowed=window.AFKJ.utils.filteredHeroNames();const activeColumnFilters=buildActiveColumnFilters();let rows=state.csvRows.filter(function(row){return(allowed[row[0]]&&rowMatchesColumnFilters(row,activeColumnFilters));});const sortIdx=state.sortColumn;const sortCol=state.csvHeaders[sortIdx];if(isEffectSortColumn(sortCol)){const sortDir=state.sortDir;const decorated=rows.map(function(row){return{row:row,key:effectSortKey(row[sortIdx])};});decorated.sort(function(a,b){return compareNullableEffectSortKeys(a.key,b.key)*sortDir;});rows=decorated.map(function(item){return item.row;});}else{rows=rows.slice().sort(compareCsvRows);}
let labelRowHtml='<tr class="heroes-table-label-row">';let filterRowHtml='<tr class="heroes-table-filter-row">';state.csvHeaders.forEach(function(col,idx){let cls="sortable "+listColumnClass(col);const optionGroups=state.csvColumnFilterOptions[idx]||[];const selected=state.csvColumnFilters[idx]||[];const activeCount=selected.length;const hasFilter=activeCount>0;const filterCls="col-filter"+
(hasFilter?" is-active":"")+
(filterOptionGroupsHasChoices(optionGroups)?"":" is-empty");const label=tiers.TIER_CSV_HEADERS[col]?tiers.formatTierColumnHeader(col):escapeHtml(listColumnDisplayLabel(col));let sortCls="th-sort-btn";if(idx===state.sortColumn){sortCls+=state.sortDir===1?" sort-asc":" sort-desc";}
const showFilter=col!=="Name"&&filterOptionGroupsHasChoices(optionGroups);const nameRowSpan=col==="Name"?' rowspan="2"':"";labelRowHtml+="<th"+
nameRowSpan+' class="'+
cls+'" data-col="'+
idx+'">'+'<button type="button" class="'+
sortCls+'" data-col="'+
idx+'">'+
label+"</button></th>";if(col==="Name"){return;}
let filterCellCls="col-filter-cell "+listColumnClass(col);filterRowHtml+='<th class="'+
filterCellCls+'" data-col="'+
idx+'">';if(showFilter){const countHtml=hasFilter?'<span class="col-filter-count">('+activeCount+")</span>":"";const combineToggleHtml=renderColumnFilterCombineToggle(idx,col);filterRowHtml+='<div class="col-filter-row">';filterRowHtml+=combineToggleHtml;filterRowHtml+='<details class="'+
filterCls+'" data-col="'+
idx+'"'+
(state.openColumnFilter===idx?" open":"")+">"+'<summary class="col-filter-trigger" title="Filter column">'+'<span class="col-filter-field-label">'+'<span class="col-filter-status-dot" aria-hidden="true"></span>'+'<span class="col-filter-label-text">filter</span>'+
countHtml+"</span>"+'<span class="col-filter-sep" aria-hidden="true"></span>'+'<span class="col-filter-caret" aria-hidden="true"></span>'+"</summary>"+
renderColumnFilterPanel(idx,col,optionGroups)+"</details>";filterRowHtml+="</div>";}
filterRowHtml+="</th>";});labelRowHtml+="</tr>";filterRowHtml+="</tr>";dom.heroesTableHead.innerHTML=labelRowHtml+filterRowHtml;requestAnimationFrame(positionOpenColumnFilter);const allRows=state.csvRows.filter(function(row){return allowed[row[0]];});const tableScroll=getTableScrollEl();if(!state.columnWidthsLocked&&allRows.length){const sameRows=rows.length===allRows.length;if(tableScroll){tableScroll.style.visibility="hidden";}
dom.heroesTableBody.innerHTML=buildListBodyHtml(sameRows?rows:allRows);dom.listEmptyState.classList.toggle("hidden",rows.length>0);requestAnimationFrame(function(){measureColumnWidths();state.columnWidthsLocked=state.csvColumnWidths.length>0;updateTableColgroup();if(!sameRows){dom.heroesTableBody.innerHTML=buildListBodyHtml(rows);}
dom.listEmptyState.classList.toggle("hidden",rows.length>0);if(tableScroll){tableScroll.style.visibility="";}});return;}
dom.heroesTableBody.innerHTML=buildListBodyHtml(rows);updateTableColgroup();dom.listEmptyState.classList.toggle("hidden",rows.length>0);}
window.AFKJ.views.list={TIMING_RANK:TIMING_RANK,parseCsv:parseCsv,parseEffectColumnLabel:parseEffectColumnLabel,parseEffectCellPart:parseEffectCellPart,renderEffectCellPart:renderEffectCellPart,cellMatchesColumnFilter:cellMatchesColumnFilter,rowMatchesColumnFilters:rowMatchesColumnFilters,buildColumnFilterOptions:buildColumnFilterOptions,renderColumnFilterPanel:renderColumnFilterPanel,renderTableCell:renderTableCell,compareCsvRows:compareCsvRows,getTableScrollEl:getTableScrollEl,clearColumnFilterPanelPosition:clearColumnFilterPanelPosition,positionOpenColumnFilter:positionOpenColumnFilter,getOpenColumnFilterDetails:getOpenColumnFilterDetails,isPointerInColumnFilterZone:isPointerInColumnFilterZone,unbindColumnFilterPointerTracking:unbindColumnFilterPointerTracking,bindColumnFilterPointerTracking:bindColumnFilterPointerTracking,closeColumnFilter:closeColumnFilter,closeColumnFilterOnScroll:closeColumnFilterOnScroll,measureColumnWidths:measureColumnWidths,updateTableColgroup:updateTableColgroup,buildListBodyHtml:buildListBodyHtml,renderList:renderList,syncEffectTypeSetsFromColumns:syncEffectTypeSetsFromColumns,toggleColumnFilterCombine:toggleColumnFilterCombine,};})();window.AFKJ=window.AFKJ||{};(function(){const utils=window.AFKJ.utils;function columnIndex(columnName){const headers=window.AFKJ.state.csvHeaders||[];return headers.indexOf(columnName);}
function allOptionsForColumn(colIdx){const groups=window.AFKJ.state.csvColumnFilterOptions[colIdx]||[];const values=[];groups.forEach(function(group){(group.values||[]).forEach(function(value){if(value){values.push(value);}});});return values;}
function encodeFilterParam(column,values){if(values.length===1&&values[0]==="all"){return encodeURIComponent(column)+"=all";}
return(encodeURIComponent(column)+"="+
values.map(encodeURIComponent).join(","));}
function comboDeepLink(combo){const parts=[];Object.keys(combo.filters||{}).forEach(function(column){const spec=combo.filters[column];parts.push(encodeFilterParam(column,spec.values||[]));});return"#list?f="+parts.join(";");}
function comboDeepLinkById(comboId){const combos=window.AFKJ.state.counterFilterCombos||{};const combo=Object.hasOwn(combos,comboId)?combos[comboId]:null;if(!combo){return"#";}
return comboDeepLink(combo);}
function parseListFilterHash(){const hash=location.hash||"";const match=hash.match(/^#list\?(?:.*&)?f=([^&#]+)/);if(!match){const direct=hash.match(/^#list\?f=([^#]+)/);if(!direct){return null;}
return parseFilterQuery(direct[1]);}
return parseFilterQuery(match[1]);}
function parseFilterQuery(raw){const decoded=utils.safeDecodeURIComponent(raw);if(decoded===null){return null;}
const result={};decoded.split(";").forEach(function(pair){if(!pair){return;}
const eq=pair.indexOf("=");if(eq===-1){return;}
const column=utils.safeDecodeURIComponent(pair.slice(0,eq));if(column===null){return;}
const valPart=pair.slice(eq+1);const values=[];valPart.split(",").forEach(function(part){const val=utils.safeDecodeURIComponent(part);if(val!==null){values.push(val);}});if(values.length){result[column]=values;}});return Object.keys(result).length?result:null;}
function resolveFilterValues(column,colIdx,values){if(values.length===1&&values[0]==="all"){return allOptionsForColumn(colIdx);}
return values.slice();}
const LEGACY_DMG_COLUMN_ALIASES={"Magic DMG":{column:"Normal DMG",effect:"Magic"},"Physical DMG":{column:"Normal DMG",effect:"Physical"},"Max HP DMG":{column:"Normal DMG",effect:"Max HP-based damage"},"Lost HP DMG":{column:"Normal DMG",effect:"Lost HP-based damage"},"True DMG":{column:"Defense ignoring DMG",effect:"True damage"},"HP Loss DMG":{column:"Defense ignoring DMG",effect:"HP loss"},};function legacyEffectColumnAlias(column){if(Object.prototype.hasOwnProperty.call(LEGACY_DMG_COLUMN_ALIASES,column)){return LEGACY_DMG_COLUMN_ALIASES[column];}
const listColumnsById=window.AFKJ.state.listColumnsById||{};const meta=Object.hasOwn(listColumnsById,column)?listColumnsById[column]:null;if(!meta||!meta.label){return null;}
if(meta.group==="buff"||meta.polarity==="buff"){return{column:"Buffs",effect:meta.label};}
if(meta.group==="debuff"||meta.polarity==="debuff"){return{column:"Debuffs",effect:meta.label};}
return null;}
function expandLegacyFilterMap(filterMap){const expanded={};Object.keys(filterMap||{}).forEach(function(column){const values=filterMap[column]||[];const alias=legacyEffectColumnAlias(column);if(alias){if(!expanded[alias.column]){expanded[alias.column]=[];}
expanded[alias.column].push(alias.effect);if(!(values.length===1&&values[0]==="all")){values.forEach(function(value){if(value){expanded[alias.column].push(value);}});}
return;}
if(!expanded[column]){expanded[column]=[];}
values.forEach(function(value){expanded[column].push(value);});});Object.keys(expanded).forEach(function(column){const seen={};expanded[column]=expanded[column].filter(function(value){if(!value||seen[value]){return false;}
seen[value]=true;return true;});});return expanded;}
function applyListFilterMap(filterMap){const state=window.AFKJ.state;state.csvColumnFilters={};state.csvColumnFilterCombine={};const expanded=expandLegacyFilterMap(filterMap);Object.keys(expanded).forEach(function(column){const colIdx=columnIndex(column);if(colIdx===-1){return;}
const resolved=resolveFilterValues(column,colIdx,expanded[column]);if(!resolved.length){return;}
state.csvColumnFilters[colIdx]=resolved;if(column==="Behavior tags"&&expanded[column].length>1){state.csvColumnFilterCombine[colIdx]="and";}});state.viewMode="list";try{localStorage.setItem(window.AFKJ.config.VIEW_MODE_KEY,"list");}catch(e){}
if(window.AFKJ.main&&window.AFKJ.main.syncViewToggleButtons){window.AFKJ.main.syncViewToggleButtons();}}
function applyComboFilters(combo){const filterMap={};Object.keys(combo.filters||{}).forEach(function(column){const spec=combo.filters[column];filterMap[column]=(spec.values||[]).slice();if(column==="Behavior tags"&&spec.combine==="and"){}});applyListFilterMap(filterMap);Object.keys(combo.filters||{}).forEach(function(column){const spec=combo.filters[column];if(column==="Behavior tags"&&spec.combine==="and"){const colIdx=columnIndex(column);if(colIdx!==-1){window.AFKJ.state.csvColumnFilterCombine[colIdx]="and";}}});}
function tryApplyPendingListFilters(){const state=window.AFKJ.state;if(!state.pendingListFilterMap||!state.csvHeaders.length){return false;}
applyListFilterMap(state.pendingListFilterMap);state.pendingListFilterMap=null;return true;}
function isListFilterHash(){return/^#list(?:\?|$)/.test(location.hash||"");}
window.AFKJ.listFilters={columnIndex:columnIndex,allOptionsForColumn:allOptionsForColumn,comboDeepLink:comboDeepLink,comboDeepLinkById:comboDeepLinkById,parseListFilterHash:parseListFilterHash,parseFilterQuery:parseFilterQuery,expandLegacyFilterMap:expandLegacyFilterMap,applyListFilterMap:applyListFilterMap,applyComboFilters:applyComboFilters,tryApplyPendingListFilters:tryApplyPendingListFilters,isListFilterHash:isListFilterHash,};})();(function(root){"use strict";const MIX_MAX_PER_SIDE=5;const DEFAULT_MAP_ID="arena-1";const DEFAULT_PLAYER_SIDE="attack";const DEFAULT_ARTIFACT_ID="awakening";const DEFAULT_ASCENSION="supreme_plus";const DEFAULT_EX="10";const SETUP_FORMAT="afkj-pvp-setup:v2";const LEGACY_SETUP_FORMAT="afkj-pvp-setup:v1";const DEFAULT_EQUIPMENT_LEVEL=900;const SEASONAL_ARTIFACT_IDS=["candleflame","tidesurge","soulshock","meteorfall","healwind","thundermight","bladesummon","soulbound","bladestorm","hurricane","synergy","coreforge",];const SUPPLEMENTAL_KINDS={phraesto:["illusion"],twins:["lailah"],zanie:["laser-turret-1","laser-turret-2"],};const VALID_ARTIFACT_IDS=["awakening","starshard","enlightening","blazing","confining","ironwall",];const SIDES=["attack","defense"];const CELESTIAL_HYPOGEAN_KEY="celestialhypogean";function normalizeArenaMode(mode){return mode==="seasonal"?"seasonal":"classic";}
function clampEquipmentLevel(value){if(typeof value!=="number"&&(typeof value!=="string"||!value.trim())){return DEFAULT_EQUIPMENT_LEVEL;}
const level=Number(value);return Number.isFinite(level)?Math.max(0,Math.min(1200,Math.round(level))):DEFAULT_EQUIPMENT_LEVEL;}
const EQUIPMENT_SNAP_POINTS=[600,900];const EQUIPMENT_SNAP_THRESHOLD=30;function snapEquipmentLevel(value,threshold=EQUIPMENT_SNAP_THRESHOLD){const level=clampEquipmentLevel(value);let best=level;let bestDist=Infinity;for(const point of EQUIPMENT_SNAP_POINTS){const dist=Math.abs(level-point);if(dist<=threshold&&dist<bestDist){best=point;bestDist=dist;}}
return best;}
function seasonalTiers(level){const points=[[0,1,1],[600,20,60],[900,25,90],[1200,30,120],];const clamped=clampEquipmentLevel(level);for(let i=0;i<points.length-1;i++){const[l0,a0,p0]=points[i];const[l1,a1,p1]=points[i+1];if(clamped<=l1){const t=(clamped-l0)/(l1-l0);return[Math.round(a0+(a1-a0)*t),Math.round(p0+(p1-p0)*t),];}}
return[30,120];}
function charmQuality(level){const clamped=clampEquipmentLevel(level);if(clamped===0)return"None";if(clamped<=200)return"Rare";if(clamped<=400)return"Elite";if(clamped<=600)return"Elite+";if(clamped<=700)return"Epic";if(clamped<=800)return"Legendary";if(clamped<=900)return"Legendary+";if(clamped<=1050)return"Mythic";return"Mythic+";}
function equipmentPhase(value){const level=clampEquipmentLevel(value);const[artifact,phantimal]=seasonalTiers(level);const label=level<=600?"Phase 1":level<=900?"Phase 2":"Phase 3";return{label:label,artifact:artifact,phantimal:phantimal,charm:charmQuality(level)};}
function supplementalKinds(slug){const id=slug==="elijah-and-lailah"?"twins":slug;return Object.hasOwn(SUPPLEMENTAL_KINDS,id)?SUPPLEMENTAL_KINDS[id]:[];}
function activeArtifactId(sideState,mode){const s=sideState||{};return(mode==="seasonal"&&s.seasonalArtifactId)||s.starterArtifactId||s.artifactId||DEFAULT_ARTIFACT_ID;}
const ASCENSION_TIERS=[{id:"epic",label:"Epic",short:"E"},{id:"epic_plus",label:"Epic+",short:"E+"},{id:"legendary",label:"Legendary",short:"L"},{id:"legendary_plus",label:"Legendary+",short:"L+"},{id:"mythic",label:"Mythic",short:"M"},{id:"mythic_plus",label:"Mythic+",short:"M+"},{id:"supreme",label:"Supreme",short:"S"},{id:"supreme_plus",label:"Supreme+",short:"S+"},{id:"paragon_1",label:"Paragon 1",short:"P1"},{id:"paragon_2",label:"Paragon 2",short:"P2"},{id:"paragon_3",label:"Paragon 3",short:"P3"},{id:"paragon_4",label:"Paragon 4",short:"P4"},];const EX_TIERS=[{id:"0",label:"EX 0",short:"+0"},{id:"5",label:"+5",short:"+5"},{id:"10",label:"+10",short:"+10"},{id:"15",label:"+15",short:"+15"},{id:"20",label:"+20",short:"+20"},{id:"25",label:"+25",short:"+25"},{id:"r1",label:"R1",short:"R1"},{id:"r2",label:"R2",short:"R2"},{id:"r3",label:"R3",short:"R3"},{id:"r4",label:"R4",short:"R4"},];const FACTION_BONUS_TIERS=[{id:"faction_5",pattern:[5],pct:0.22,label:"+22%"},{id:"faction_4",pattern:[4],pct:0.18,label:"+18%"},{id:"faction_3_2",pattern:[3,2],pct:0.14,label:"+14%"},{id:"faction_3",pattern:[3],pct:0.1,label:"+10%"},];const MAP_CATEGORY_LABELS={arena:"Arena",special_arena:"Special Arena",supreme_arena:"Supreme Arena",};function tileKey(q,r){return String(q)+","+String(r);}
function parseTileKey(key){const parts=String(key).split(",");return{q:parseInt(parts[0],10),r:parseInt(parts[1],10),};}
function isValidSide(side){return side==="attack"||side==="defense";}
function tileTypeForSide(side){if(side==="attack")return"attacker";if(side==="defense")return"defender";return null;}
function sideForTileType(tileType){if(tileType==="attacker")return"attack";if(tileType==="defender")return"defense";return null;}
function oppositeSide(side){return side==="attack"?"defense":"attack";}
function axialToPixel(q,r,size){const x=size*Math.sqrt(3)*(q+r/2);const y=size*1.5*r;return{x:x,y:y};}
function hexCornerPoints(cx,cy,size){const pts=[];for(let i=0;i<6;i++){const angleRad=((60*i-30)*Math.PI)/180;pts.push({x:cx+size*Math.cos(angleRad),y:cy+size*Math.sin(angleRad),});}
return pts;}
function hexPointsAttr(cx,cy,size){return hexCornerPoints(cx,cy,size).map(function(p){return p.x.toFixed(2)+","+p.y.toFixed(2);}).join(" ");}
function axialDistance(q1,r1,q2,r2){const dq=q1-q2;const dr=r1-r2;return(Math.abs(dq)+Math.abs(dq+dr)+Math.abs(dr))/2;}
function computeMapLayout(mapDef,size,padding){const hexSize=size||38;const pad=padding!=null?padding:18;const rawTiles=(mapDef&&mapDef.tiles)||[];if(!rawTiles.length){return{tiles:[],tileByKey:{},bounds:{minX:0,minY:0,maxX:0,maxY:0,width:100,height:100},viewBox:"0 0 100 100",size:hexSize,};}
let minX=Infinity;let maxX=-Infinity;let minY=Infinity;let maxY=-Infinity;const halfW=(Math.sqrt(3)/2)*hexSize;const tileByKey={};const tiles=rawTiles.map(function(t){const key=tileKey(t.q,t.r);const pos=axialToPixel(t.q,t.r,hexSize);if(pos.x-halfW<minX)minX=pos.x-halfW;if(pos.x+halfW>maxX)maxX=pos.x+halfW;if(pos.y-hexSize<minY)minY=pos.y-hexSize;if(pos.y+hexSize>maxY)maxY=pos.y+hexSize;const entry=Object.assign({},t,{key:key,cx:pos.x,cy:pos.y,points:hexPointsAttr(pos.x,pos.y,hexSize-1.8),});tileByKey[key]=entry;return entry;});minX-=pad;minY-=pad;maxX+=pad;maxY+=pad;const width=maxX-minX;const height=maxY-minY;return{tiles:tiles,tileByKey:tileByKey,bounds:{minX:minX,minY:minY,maxX:maxX,maxY:maxY,width:width,height:height},viewBox:minX.toFixed(1)+" "+
minY.toFixed(1)+" "+
width.toFixed(1)+" "+
height.toFixed(1),size:hexSize,};}
function getAscensionTier(id){for(let i=0;i<ASCENSION_TIERS.length;i++){if(ASCENSION_TIERS[i].id===id)return ASCENSION_TIERS[i];}
return ASCENSION_TIERS.find(function(t){return t.id===DEFAULT_ASCENSION;})||ASCENSION_TIERS[0];}
function getExTier(id){const key=String(id!=null?id:DEFAULT_EX);for(let i=0;i<EX_TIERS.length;i++){if(EX_TIERS[i].id===key)return EX_TIERS[i];}
return EX_TIERS.find(function(t){return t.id===DEFAULT_EX;})||EX_TIERS[0];}
function getAscensionRank(id){const tier=getAscensionTier(id);return ASCENSION_TIERS.indexOf(tier);}
function getExRank(id){const tier=getExTier(id);return EX_TIERS.indexOf(tier);}
function ascensionShortLabel(id){return getAscensionTier(id).short;}
function exShortLabel(id){return getExTier(id).short;}
function getHeroModes(targetingData,slug){const entry=targetingData&&targetingData.bySlug&&targetingData.bySlug[slug];return entry&&Array.isArray(entry.modes)?entry.modes:[];}
function hasModes(heroModes){return Array.isArray(heroModes)&&heroModes.length>0;}
function getDefaultModeId(heroModes){if(!hasModes(heroModes))return null;for(let i=0;i<heroModes.length;i++){if(heroModes[i]&&heroModes[i].default&&heroModes[i].id){return heroModes[i].id;}}
return heroModes[0]&&heroModes[0].id?heroModes[0].id:null;}
function getModeLabel(heroModes,modeId){if(!hasModes(heroModes)||!modeId)return"";for(let i=0;i<heroModes.length;i++){if(heroModes[i]&&heroModes[i].id===modeId){return heroModes[i].label||heroModes[i].id;}}
return"";}
function formatPlacementBadge(placement,heroModes){const p=placement||{};const ascId=p.ascension!=null?p.ascension:DEFAULT_ASCENSION;const exId=p.ex!=null?String(p.ex):DEFAULT_EX;const ascShort=ascensionShortLabel(ascId);const exShort=exShortLabel(exId);const defaultMode=getDefaultModeId(heroModes);const effectiveMode=hasModes(heroModes)&&!p.mode?defaultMode:p.mode;const modeLabel=getModeLabel(heroModes,effectiveMode);const modeShort=modeLabel?modeLabel.charAt(0).toUpperCase():"";const isDefault=ascId===DEFAULT_ASCENSION&&exId===DEFAULT_EX&&(!hasModes(heroModes)||effectiveMode===defaultMode);return{ascension:ascShort,ex:exShort,combined:ascShort+" "+exShort,mode:modeShort,modeLabel:modeLabel,isDefault:isDefault,};}
function createPlacement(slug,heroModes){return{slug:slug,ascension:DEFAULT_ASCENSION,ex:DEFAULT_EX,mode:getDefaultModeId(heroModes),};}
function createDefaultPlacement(slug,overrides){const base={slug:slug,ascension:DEFAULT_ASCENSION,ex:DEFAULT_EX,mode:null,};if(overrides&&typeof overrides==="object"){if(overrides.ascension!=null)base.ascension=overrides.ascension;if(overrides.ex!=null)base.ex=overrides.ex;if(overrides.mode!==undefined)base.mode=overrides.mode;}
return base;}
function clonePlacement(p){if(!p)return null;return{slug:p.slug,ascension:p.ascension!=null?p.ascension:DEFAULT_ASCENSION,ex:p.ex!=null?p.ex:DEFAULT_EX,mode:p.mode!==undefined?p.mode:null,};}
function createDefaultMixSides(){return{attack:createSide(),defense:createSide(),};}
function createSide(){return{placements:{},starterArtifactId:DEFAULT_ARTIFACT_ID,seasonalArtifactId:null,supplementals:[],phantimal:null,phantimalSub:null,phantimalActive:false,};}
function cloneMixSides(mixSides){const src=mixSides||createDefaultMixSides();const out=createDefaultMixSides();SIDES.forEach(function(side){const s=src[side]||{};out[side].starterArtifactId=activeArtifactId(s,"classic");out[side].seasonalArtifactId=s.seasonalArtifactId||null;out[side].supplementals=(s.supplementals||[]).map((unit)=>({...unit}));out[side].phantimal=s.phantimal?{...s.phantimal}:null;out[side].phantimalSub=s.phantimalSub?{...s.phantimalSub}:null;out[side].phantimalActive=!!s.phantimalActive;const placements=s.placements||{};Object.keys(placements).forEach(function(k){if(placements[k]&&placements[k].slug){out[side].placements[k]=clonePlacement(placements[k]);}});});return out;}
function getMapById(mapsData,mapId){const list=(mapsData&&mapsData.maps)||[];if(!list.length)return null;for(let i=0;i<list.length;i++){if(list[i].id===mapId)return list[i];}
return list[0];}
function getTileByKey(mapDef,key){const tiles=(mapDef&&mapDef.tiles)||[];for(let i=0;i<tiles.length;i++){if(tileKey(tiles[i].q,tiles[i].r)===key){return tiles[i];}}
return null;}
function getDeployableTiles(mapDef,side){const expected=tileTypeForSide(side);if(!expected||!mapDef||!mapDef.tiles)return[];const list=mapDef.tiles.filter(function(t){return t.type===expected;});list.sort(function(a,b){if(a.r!==b.r){return side==="attack"?a.r-b.r:b.r-a.r;}
return a.q-b.q;});return list;}
function getSidePlacements(mixSides,side){if(!mixSides||!mixSides[side]||!mixSides[side].placements){return{};}
return mixSides[side].placements;}
function getTileOccupant(sideState,key){if(!sideState)return null;const hero=(sideState.placements||{})[key];if(hero)return{type:"hero",unit:hero};const extra=(sideState.supplementals||[]).find((unit)=>unit.tileKey===key);if(extra)return{type:"supplemental",unit:extra};if(sideState.phantimalActive){for(const unit of[sideState.phantimal,sideState.phantimalSub]){if(unit&&unit.tileKey===key)return{type:"phantimal",unit:unit};}}
return null;}
function findNearestFreeDeployableTile(mapDef,side,originTileKey,occupiedSet){const origin=parseTileKey(originTileKey);let bestKey=null;let bestDistance=Infinity;for(const tile of getDeployableTiles(mapDef,side)){const key=tileKey(tile.q,tile.r);if(occupiedSet.has(key))continue;const distance=originTileKey?axialDistance(origin.q,origin.r,tile.q,tile.r):0;if(distance<bestDistance){bestDistance=distance;bestKey=key;}}
return bestKey;}
function occupiedTiles(sideState){const keys=new Set(Object.keys(sideState.placements||{}));for(const unit of sideState.supplementals||[])keys.add(unit.tileKey);if(sideState.phantimalActive){for(const unit of[sideState.phantimal,sideState.phantimalSub]){if(unit&&unit.tileKey)keys.add(unit.tileKey);}}
return keys;}
function reconcileSupplementals(sideState,mapDef,side){const valid=new Set(getDeployableTiles(mapDef,side).map((tile)=>tileKey(tile.q,tile.r)));const previous=sideState.supplementals;sideState.supplementals=[];const used=occupiedTiles(sideState);const pending=[];for(const[origin,hero]of Object.entries(sideState.placements)){for(const kind of supplementalKinds(hero.slug)){const saved=previous.find((unit)=>unit.owner===hero.slug&&unit.kind===kind);const key=saved&&saved.tileKey;if(valid.has(key)&&!used.has(key)){used.add(key);sideState.supplementals.push(saved);}else{pending.push({owner:hero.slug,kind,origin:key||origin});}}}
for(const{owner,kind,origin}of pending){const key=findNearestFreeDeployableTile(mapDef,side,origin,used);if(!key)continue;used.add(key);sideState.supplementals.push({owner,kind,tileKey:key});}}
function reconcileBoardUnits(mixSides,mapDef,mode,heroBySlug={},phantimals=[]){const next=cloneMixSides(mixSides);if(!mapDef)return next;for(const side of SIDES){const s=next[side];const heroes=Object.entries(s.placements);const factionOf=(hero)=>factionBonusGroupKey(heroBySlug[hero.slug]?.faction);const bonus=computeFactionBonus(s.placements,heroBySlug);const pet=phantimals.find((entry)=>bonus.counts[entry.faction]>=3);if(!pet||s.phantimal?.id!==pet.id){s.phantimal=null;s.phantimalSub=null;}
s.phantimalActive=false;reconcileSupplementals(s,mapDef,side);if(!pet||mode!=="seasonal")continue;const occupied=occupiedTiles(s);const anchor=getDeployableTiles(mapDef,side).map((tile)=>tileKey(tile.q,tile.r)).find((key)=>s.placements[key]&&factionOf(s.placements[key])===pet.faction)||heroes[0]?.[0];const resolveTile=(saved,origin)=>{const key=saved?.tileKey;if(key&&!occupied.has(key)&&getTileByKey(mapDef,key)?.type===tileTypeForSide(side))return key;return findNearestFreeDeployableTile(mapDef,side,key||origin,occupied);};const petKey=resolveTile(s.phantimal,anchor);if(!petKey)continue;s.phantimal={id:pet.id,tileKey:petKey};s.phantimalActive=true;if(pet.supplemental){occupied.add(petKey);const subKey=resolveTile(s.phantimalSub,petKey);s.phantimalSub=subKey?{id:pet.supplemental.id,tileKey:subKey}:null;}else{s.phantimalSub=null;}}
return next;}
function getSideSlugs(mixSides,side){const placements=getSidePlacements(mixSides,side);return Object.keys(placements).map(function(k){return placements[k]&&placements[k].slug;}).filter(Boolean);}
function getActiveSideSlugs(mixSides,playerSide){const side=isValidSide(playerSide)?playerSide:DEFAULT_PLAYER_SIDE;return getSideSlugs(mixSides,side);}
function computeEnemyCounterCounts(mixSides,playerSide,suggestedCountersBySlug){const side=isValidSide(playerSide)?playerSide:DEFAULT_PLAYER_SIDE;const counts=Object.create(null);for(const enemy of new Set(getSideSlugs(mixSides,oppositeSide(side)))){if(!suggestedCountersBySlug||!Object.hasOwn(suggestedCountersBySlug,enemy))continue;const suggestions=suggestedCountersBySlug[enemy];if(!Array.isArray(suggestions))continue;for(const slug of new Set(suggestions)){counts[slug]=(counts[slug]||0)+1;}}
return counts;}
function getSideSlugCount(mixSides,side){return getSideSlugs(mixSides,side).length;}
function findTileKeyForSlug(mixSides,side,slug){const placements=getSidePlacements(mixSides,side);const keys=Object.keys(placements);for(let i=0;i<keys.length;i++){const k=keys[i];if(placements[k]&&placements[k].slug===slug){return k;}}
return null;}
function firstFreeDeployableTile(mapDef,mixSides,side){const tiles=getDeployableTiles(mapDef,side);for(let i=0;i<tiles.length;i++){const key=tileKey(tiles[i].q,tiles[i].r);if(!getTileOccupant(mixSides?.[side],key)){return key;}}
return null;}
function placeHeroOnSide(mixSides,mapDef,side,slug,targetKey,overrides){const next=cloneMixSides(mixSides);if(!isValidSide(side)||!slug||!mapDef){return{ok:false,reason:"invalid_args",mixSides:next};}
if(findTileKeyForSlug(next,side,slug)!==null){return{ok:false,reason:"duplicate",mixSides:next};}
const placements=next[side].placements;const expectedType=tileTypeForSide(side);let key=targetKey;if(key!=null){const tile=getTileByKey(mapDef,key);if(!tile||tile.type!==expectedType){return{ok:false,reason:"invalid_tile",mixSides:next};}
if(getTileOccupant(next[side],key)){return{ok:false,reason:"occupied",mixSides:next};}}else{if(Object.keys(placements).length>=MIX_MAX_PER_SIDE){return{ok:false,reason:"cap",mixSides:next};}
key=firstFreeDeployableTile(mapDef,next,side);if(!key){return{ok:false,reason:"no_free_tile",mixSides:next};}}
if(Object.keys(placements).length>=MIX_MAX_PER_SIDE){return{ok:false,reason:"cap",mixSides:next};}
placements[key]=createDefaultPlacement(slug,overrides);reconcileSupplementals(next[side],mapDef,side);return{ok:true,tileKey:key,side:side,mixSides:next};}
function addHeroToActiveSide(mixSides,mapDef,playerSide,slug,overrides){const side=isValidSide(playerSide)?playerSide:DEFAULT_PLAYER_SIDE;return placeHeroOnSide(mixSides,mapDef,side,slug,null,overrides);}
function moveOrSwapHero(mixSides,mapDef,side,fromKey,toKey){const next=cloneMixSides(mixSides);if(!isValidSide(side)||!mapDef||!fromKey||!toKey){return{ok:false,reason:"invalid_args",mixSides:next};}
const placements=next[side].placements;const moving=getTileOccupant(next[side],fromKey);if(!moving){return{ok:false,reason:"empty_source",mixSides:next};}
const expectedType=tileTypeForSide(side);const destTile=getTileByKey(mapDef,toKey);if(!destTile||destTile.type!==expectedType){return{ok:false,reason:"invalid_tile",mixSides:next};}
if(fromKey===toKey){return{ok:true,action:"noop",mixSides:next};}
const target=getTileOccupant(next[side],toKey);delete placements[fromKey];delete placements[toKey];function assign(occupant,key){if(!occupant)return;if(occupant.type==="hero")placements[key]=occupant.unit;else occupant.unit.tileKey=key;}
assign(moving,toKey);assign(target,fromKey);return{ok:true,action:target?"swap":"move",mixSides:next};}
function removeHeroAtTile(mixSides,side,key){const next=cloneMixSides(mixSides);if(!isValidSide(side)||!key){return{ok:false,removed:null,mixSides:next};}
const existing=next[side].placements[key];if(!existing){return{ok:false,removed:null,mixSides:next};}
delete next[side].placements[key];next[side].supplementals=next[side].supplementals.filter((unit)=>unit.owner!==existing.slug);return{ok:true,removed:existing,mixSides:next};}
function replaceHeroAtTile(mixSides,mapDef,side,key,newSlug,overrides){const next=cloneMixSides(mixSides);if(!isValidSide(side)||!key||!newSlug||!mapDef){return{ok:false,reason:"invalid_args",mixSides:next};}
const tile=getTileByKey(mapDef,key);if(!tile||tile.type!==tileTypeForSide(side)){return{ok:false,reason:"invalid_tile",mixSides:next};}
const existingKey=findTileKeyForSlug(next,side,newSlug);if(existingKey!==null&&existingKey!==key){return{ok:false,reason:"duplicate",mixSides:next};}
const prev=next[side].placements[key];if(!prev&&getTileOccupant(next[side],key)){return{ok:false,reason:"occupied",mixSides:next};}
if(!prev&&Object.keys(next[side].placements).length>=MIX_MAX_PER_SIDE){return{ok:false,reason:"cap",mixSides:next};}
next[side].placements[key]=createDefaultPlacement(newSlug,overrides);reconcileSupplementals(next[side],mapDef,side);return{ok:true,replaced:prev||null,mixSides:next};}
function updatePlacementConfig(mixSides,side,key,patch){const next=cloneMixSides(mixSides);if(!isValidSide(side)||!key||!next[side].placements[key]||!patch){return{ok:false,mixSides:next};}
const entry=next[side].placements[key];if(patch.ascension!=null)entry.ascension=patch.ascension;if(patch.ex!=null)entry.ex=String(patch.ex);if(patch.mode!==undefined)entry.mode=patch.mode;return{ok:true,placement:entry,mixSides:next};}
function remapSidesToMap(mixSides,newMapDef){const src=cloneMixSides(mixSides);const out=createDefaultMixSides();if(!newMapDef)return src;SIDES.forEach(function(side){Object.assign(out[side],src[side],{placements:{},phantimalActive:false});const validTiles=getDeployableTiles(newMapDef,side);const validByKey={};validTiles.forEach(function(t){validByKey[tileKey(t.q,t.r)]=t;});const used={};const displaced=[];const placements=src[side].placements;Object.keys(placements).forEach(function(key){const entry=placements[key];if(!entry||!entry.slug)return;if(validByKey[key]&&!used[key]){out[side].placements[key]=clonePlacement(entry);used[key]=true;}else{displaced.push({key:key,entry:entry});}});displaced.forEach(function(item){const origin=parseTileKey(item.key);let bestTile=null;let bestDist=Infinity;for(let i=0;i<validTiles.length;i++){const candidate=validTiles[i];const cKey=tileKey(candidate.q,candidate.r);if(used[cKey])continue;const dist=axialDistance(origin.q,origin.r,candidate.q,candidate.r);if(dist<bestDist){bestDist=dist;bestTile=candidate;}}
if(bestTile){const targetKey=tileKey(bestTile.q,bestTile.r);out[side].placements[targetKey]=clonePlacement(item.entry);used[targetKey]=true;}});reconcileSupplementals(out[side],newMapDef,side);});return out;}
function clearSide(mixSides,side){const next=cloneMixSides(mixSides);if(isValidSide(side)){next[side].placements={};next[side].supplementals=[];next[side].phantimal=next[side].phantimalSub=null;next[side].phantimalActive=false;}
return next;}
function clearAllSides(mixSides){return clearSide(clearSide(mixSides,"attack"),"defense");}
function setSideArtifact(mixSides,side,artifactId,mode){const next=cloneMixSides(mixSides);if(isValidSide(side)&&VALID_ARTIFACT_IDS.includes(artifactId)){next[side].starterArtifactId=artifactId;if(mode==="seasonal")next[side].seasonalArtifactId=null;}else if(isValidSide(side)&&mode==="seasonal"&&SEASONAL_ARTIFACT_IDS.includes(artifactId)){next[side].seasonalArtifactId=artifactId;}
return next;}
function factionBonusGroupKey(faction){if(!faction)return"";const key=String(faction).toLowerCase().replace(/\s+/g,"");if(key==="celestial"||key==="hypogean"){return CELESTIAL_HYPOGEAN_KEY;}
return key;}
function factionBonusDisplayLabel(groupKey){if(groupKey===CELESTIAL_HYPOGEAN_KEY)return"Celestial+Hypogean";if(!groupKey)return"";return groupKey.charAt(0).toUpperCase()+groupKey.slice(1);}
function computeFactionBonus(placements,heroBySlug){const counts={};const map=placements||{};Object.keys(map).forEach(function(key){const entry=map[key];if(!entry||!entry.slug)return;const hero=heroBySlug&&heroBySlug[entry.slug];if(!hero||!hero.faction)return;const group=factionBonusGroupKey(hero.faction);if(!group)return;counts[group]=(counts[group]||0)+1;});const entries=Object.keys(counts).map(function(group){return{group:group,count:counts[group]};}).sort(function(a,b){if(b.count!==a.count)return b.count-a.count;return a.group.localeCompare(b.group);});const sortedCounts=entries.map(function(e){return e.count;});const topGroup=entries.length?factionBonusDisplayLabel(entries[0].group):"";let matched=null;for(let i=0;i<FACTION_BONUS_TIERS.length;i++){const tier=FACTION_BONUS_TIERS[i];const fits=tier.pattern.every(function(needed,idx){return(sortedCounts[idx]||0)>=needed;});if(fits){matched=tier;break;}}
if(!matched){return{id:null,pct:0,label:"0%",pattern:[],counts:counts,topGroup:topGroup,};}
return{id:matched.id,pct:matched.pct,label:matched.label,pattern:matched.pattern.slice(),counts:counts,topGroup:topGroup,};}
function groupMapPresets(maps){const order=["arena","special_arena","supreme_arena"];const buckets={};(maps||[]).forEach(function(m){const cat=m.category||"arena";if(!buckets[cat])buckets[cat]=[];buckets[cat].push(m);});const groups=[];order.forEach(function(cat){if(buckets[cat]&&buckets[cat].length){groups.push({category:cat,label:MAP_CATEGORY_LABELS[cat]||cat,maps:buckets[cat],});delete buckets[cat];}});Object.keys(buckets).forEach(function(cat){groups.push({category:cat,label:MAP_CATEGORY_LABELS[cat]||cat,maps:buckets[cat],});});return groups;}
function serializeMapSetup(mapId,playerSide,mixSides,options={}){const src=cloneMixSides(mixSides);const resolvedSide=isValidSide(playerSide)?playerSide:DEFAULT_PLAYER_SIDE;return{format:SETUP_FORMAT,mapId:mapId||DEFAULT_MAP_ID,playerSide:resolvedSide,mode:normalizeArenaMode(options.mode),equipmentLevel:clampEquipmentLevel(options.equipmentLevel),sides:Object.fromEntries(SIDES.map((side)=>{const s=src[side];return[side,{artifactId:s.starterArtifactId,seasonalArtifact:s.seasonalArtifactId,placements:s.placements,supplementals:s.supplementals,phantimal:s.phantimal?{...s.phantimal,...(s.phantimalSub?{subTileKey:s.phantimalSub.tileKey}:{}),}:null,}];})),};}
function isValidAscensionId(id){return ASCENSION_TIERS.some(function(t){return t.id===id;});}
function isValidExId(id){const key=String(id);return EX_TIERS.some(function(t){return t.id===key;});}
function toKnownSlugSet(knownHeroSlugs){if(!knownHeroSlugs)return null;if(knownHeroSlugs instanceof Set)return knownHeroSlugs;if(Array.isArray(knownHeroSlugs))return new Set(knownHeroSlugs);if(typeof knownHeroSlugs==="object"){return new Set(Object.keys(knownHeroSlugs));}
return null;}
function findExactMapById(mapsData,mapId){const list=(mapsData&&mapsData.maps)||[];if(!mapId||typeof mapId!=="string")return null;for(let i=0;i<list.length;i++){if(list[i]&&list[i].id===mapId)return list[i];}
return null;}
function parseMapSetup(raw,mapsData,knownHeroSlugs){let data=raw;if(typeof data==="string"){try{data=JSON.parse(data);}catch(err){return{ok:false,error:"Invalid JSON file."};}}
if(!data||typeof data!=="object"||Array.isArray(data)){return{ok:false,error:"Setup file must contain a JSON object."};}
const isLegacy=data.format===LEGACY_SETUP_FORMAT;if(data.format!==SETUP_FORMAT&&!isLegacy){return{ok:false,error:"Unsupported setup format. Expected "+SETUP_FORMAT+".",};}
const mapDef=findExactMapById(mapsData,data.mapId);if(!mapDef){return{ok:false,error:"Unknown map preset: "+String(data.mapId||"(missing)")+".",};}
if(!isValidSide(data.playerSide)){return{ok:false,error:"Invalid player side: "+String(data.playerSide||"(missing)")+".",};}
if(!data.sides||typeof data.sides!=="object"||Array.isArray(data.sides)){return{ok:false,error:"Missing or invalid sides object."};}
const knownSet=toKnownSlugSet(knownHeroSlugs);const out=createDefaultMixSides();for(let sIdx=0;sIdx<SIDES.length;sIdx++){const side=SIDES[sIdx];const sideLabel=side==="defense"?"Defense":"Attack";const rawSide=data.sides[side];if(rawSide==null)continue;if(typeof rawSide!=="object"||Array.isArray(rawSide)){return{ok:false,error:"Invalid "+sideLabel+" side data."};}
if(typeof rawSide.artifactId==="string"&&VALID_ARTIFACT_IDS.indexOf(rawSide.artifactId)!==-1){out[side].starterArtifactId=rawSide.artifactId;}
if(!isLegacy&&SEASONAL_ARTIFACT_IDS.includes(rawSide.seasonalArtifact)){out[side].seasonalArtifactId=rawSide.seasonalArtifact;}
const rawPlacements=rawSide.placements;if(rawPlacements==null)continue;if(typeof rawPlacements!=="object"||Array.isArray(rawPlacements)){return{ok:false,error:"Invalid "+sideLabel+" placements data."};}
const expectedType=tileTypeForSide(side);const seenSlugs=new Set();const keys=Object.keys(rawPlacements);let placedCount=0;for(let i=0;i<keys.length;i++){const key=keys[i];const tile=getTileByKey(mapDef,key);if(!tile||tile.type!==expectedType){return{ok:false,error:"Invalid "+sideLabel+" tile key: "+key+".",};}
const entry=rawPlacements[key];if(!entry||typeof entry!=="object"||typeof entry.slug!=="string"||!entry.slug.trim()){return{ok:false,error:"Invalid hero placement on "+sideLabel+" tile "+key+".",};}
const slug=entry.slug.trim();if(seenSlugs.has(slug)){return{ok:false,error:"Duplicate hero \""+slug+"\" on "+sideLabel+" side.",};}
seenSlugs.add(slug);if(knownSet&&!knownSet.has(slug)){continue;}
placedCount+=1;if(placedCount>MIX_MAX_PER_SIDE){return{ok:false,error:sideLabel+" side exceeds max "+MIX_MAX_PER_SIDE+" heroes.",};}
const asc=typeof entry.ascension==="string"&&isValidAscensionId(entry.ascension)?entry.ascension:DEFAULT_ASCENSION;const ex=entry.ex!=null&&isValidExId(entry.ex)?String(entry.ex):DEFAULT_EX;const mode=typeof entry.mode==="string"&&entry.mode.trim()?entry.mode.trim():null;out[side].placements[key]={slug:slug,ascension:asc,ex:ex,mode:mode,};}
if(!isLegacy){const s=out[side];const valid=(key)=>getTileByKey(mapDef,key)?.type===expectedType;const owners=new Set(getSideSlugs(out,side));if(Array.isArray(rawSide.supplementals)){s.supplementals=rawSide.supplementals.filter((unit)=>unit&&owners.has(unit.owner)&&supplementalKinds(unit.owner).includes(unit.kind)&&valid(unit.tileKey)).map(({owner,kind,tileKey})=>({owner,kind,tileKey}));}
const pet=rawSide.phantimal;if(pet&&typeof pet.id==="string"&&valid(pet.tileKey)){s.phantimal={id:pet.id,tileKey:pet.tileKey};if(pet.id==="wedge-of-matter"&&valid(pet.subTileKey)){s.phantimalSub={id:"wedge-of-power",tileKey:pet.subTileKey};}}}
reconcileSupplementals(out[side],mapDef,side);}
return{ok:true,mapId:mapDef.id,playerSide:data.playerSide,mode:isLegacy?"classic":normalizeArenaMode(data.mode),equipmentLevel:isLegacy?DEFAULT_EQUIPMENT_LEVEL:clampEquipmentLevel(data.equipmentLevel),mixSides:out,};}
const api={MIX_MAX_PER_SIDE:MIX_MAX_PER_SIDE,DEFAULT_MAP_ID:DEFAULT_MAP_ID,DEFAULT_PLAYER_SIDE:DEFAULT_PLAYER_SIDE,DEFAULT_ARTIFACT_ID:DEFAULT_ARTIFACT_ID,DEFAULT_ASCENSION:DEFAULT_ASCENSION,DEFAULT_EX:DEFAULT_EX,SETUP_FORMAT:SETUP_FORMAT,DEFAULT_EQUIPMENT_LEVEL:DEFAULT_EQUIPMENT_LEVEL,normalizeArenaMode:normalizeArenaMode,clampEquipmentLevel:clampEquipmentLevel,snapEquipmentLevel:snapEquipmentLevel,EQUIPMENT_SNAP_POINTS:EQUIPMENT_SNAP_POINTS,charmQuality:charmQuality,equipmentPhase:equipmentPhase,supplementalKinds:supplementalKinds,activeArtifactId:activeArtifactId,VALID_ARTIFACT_IDS:VALID_ARTIFACT_IDS,ASCENSION_TIERS:ASCENSION_TIERS,EX_TIERS:EX_TIERS,SIDES:SIDES,FACTION_BONUS_TIERS:FACTION_BONUS_TIERS,tileKey:tileKey,parseTileKey:parseTileKey,isValidSide:isValidSide,tileTypeForSide:tileTypeForSide,sideForTileType:sideForTileType,oppositeSide:oppositeSide,axialToPixel:axialToPixel,hexCornerPoints:hexCornerPoints,hexPointsAttr:hexPointsAttr,axialDistance:axialDistance,computeMapLayout:computeMapLayout,getAscensionTier:getAscensionTier,getExTier:getExTier,getAscensionRank:getAscensionRank,getExRank:getExRank,ascensionShortLabel:ascensionShortLabel,exShortLabel:exShortLabel,getHeroModes:getHeroModes,hasModes:hasModes,getDefaultModeId:getDefaultModeId,getModeLabel:getModeLabel,formatPlacementBadge:formatPlacementBadge,createPlacement:createPlacement,createDefaultPlacement:createDefaultPlacement,clonePlacement:clonePlacement,createDefaultMixSides:createDefaultMixSides,cloneMixSides:cloneMixSides,getMapById:getMapById,getTileByKey:getTileByKey,getDeployableTiles:getDeployableTiles,getSidePlacements:getSidePlacements,getTileOccupant:getTileOccupant,findNearestFreeDeployableTile:findNearestFreeDeployableTile,reconcileBoardUnits:reconcileBoardUnits,getSideSlugs:getSideSlugs,getActiveSideSlugs:getActiveSideSlugs,computeEnemyCounterCounts:computeEnemyCounterCounts,getSideSlugCount:getSideSlugCount,findTileKeyForSlug:findTileKeyForSlug,firstFreeDeployableTile:firstFreeDeployableTile,placeHeroOnSide:placeHeroOnSide,addHeroToActiveSide:addHeroToActiveSide,moveOrSwapHero:moveOrSwapHero,removeHeroAtTile:removeHeroAtTile,replaceHeroAtTile:replaceHeroAtTile,updatePlacementConfig:updatePlacementConfig,remapSidesToMap:remapSidesToMap,clearSide:clearSide,clearAllSides:clearAllSides,setSideArtifact:setSideArtifact,factionBonusGroupKey:factionBonusGroupKey,computeFactionBonus:computeFactionBonus,groupMapPresets:groupMapPresets,serializeMapSetup:serializeMapSetup,parseMapSetup:parseMapSetup,};if(root){root.AFKJ=root.AFKJ||{};root.AFKJ.mixMap=api;}
if(typeof module!=="undefined"&&module.exports){module.exports=api;}})(typeof window!=="undefined"?window:null);(function(root){"use strict";const map=root?.AFKJ?.mixMap||require("./mix-map.js");const PREFS_KEY="afkj-suggest-roster-prefs:v1";function storage(){try{return root?root.localStorage:null;}catch(_error){return null;}}
function normalizePreference(raw){return{ascension:map.getAscensionTier(raw?.ascension).id,exTier:map.getExTier(raw?.exTier).id,excluded:raw?.excluded===true,};}
function isHeroConfigured(rawEntry){if(!rawEntry||typeof rawEntry!=="object")return false;if(rawEntry.configured===true)return true;if(rawEntry.configured===false)return false;const hasTier=rawEntry.ascension!=null||rawEntry.exTier!=null;if(!hasTier)return false;if(rawEntry.excluded===true&&rawEntry.ascension===map.DEFAULT_ASCENSION&&rawEntry.exTier===map.DEFAULT_EX){return false;}
return true;}
function normalizePreferenceRecord(rawEntry){const pref=normalizePreference(rawEntry);return{configured:isHeroConfigured(rawEntry),excluded:pref.excluded,ascension:pref.ascension,exTier:pref.exTier,};}
function serializePreferenceRecord(record){if(!record.configured){return record.excluded?{excluded:true}:null;}
const out={ascension:record.ascension,exTier:record.exTier};if(record.excluded){out.excluded=true;out.configured=true;}
return out;}
function applyPreferencePatch(rawPrefs,slug,patch){const current=normalizePreferenceRecord(rawPrefs[slug]);const baseAsc=current.configured?current.ascension:map.DEFAULT_ASCENSION;const baseEx=current.configured?current.exTier:map.DEFAULT_EX;const next={configured:typeof patch?.configured==="boolean"?patch.configured:current.configured,excluded:typeof patch?.excluded==="boolean"?patch.excluded:current.excluded,ascension:patch?.ascension!=null?map.getAscensionTier(patch.ascension).id:baseAsc,exTier:patch?.exTier!=null?map.getExTier(patch.exTier).id:baseEx,};const serialized=serializePreferenceRecord(next);if(serialized){rawPrefs[slug]=serialized;}else{delete rawPrefs[slug];}
return next;}
function readRawPreferences(prefStorage){const out=Object.create(null);try{const saved=JSON.parse(prefStorage?.getItem(PREFS_KEY)||"{}");if(saved&&typeof saved==="object"){for(const[slug,prefs]of Object.entries(saved)){if(prefs&&typeof prefs==="object"){out[slug]=prefs;}}}}catch(_error){}
return out;}
function readPreferences(prefStorage){const raw=readRawPreferences(prefStorage);const out=Object.create(null);for(const[slug,prefs]of Object.entries(raw)){out[slug]=normalizePreference(prefs);}
return out;}
function writePreferences(prefStorage,prefs){try{prefStorage?.setItem(PREFS_KEY,JSON.stringify(prefs));}catch(_error){}}
function configureHero(prefStorage,slug,patch){if(!slug)return Object.create(null);const raw=readRawPreferences(prefStorage);applyPreferencePatch(raw,slug,{configured:true,ascension:patch?.ascension,exTier:patch?.exTier,});writePreferences(prefStorage,raw);return raw;}
function resetHeroConfig(prefStorage,slug){if(!slug)return Object.create(null);const raw=readRawPreferences(prefStorage);applyPreferencePatch(raw,slug,{configured:false});writePreferences(prefStorage,raw);return raw;}
function storedPlacementOverrides(slug,side,prefStorage=storage()){if(side!=="attack"||!slug)return undefined;const raw=readRawPreferences(prefStorage);if(!Object.hasOwn(raw,slug)||!isHeroConfigured(raw[slug]))return undefined;const pref=normalizePreference(raw[slug]);return{ascension:pref.ascension,ex:pref.exTier,};}
const api={PREFS_KEY,normalizePreference,normalizePreferenceRecord,serializePreferenceRecord,isHeroConfigured,readRawPreferences,readPreferences,writePreferences,applyPreferencePatch,configureHero,resetHeroConfig,storedPlacementOverrides,};if(root)root.AFKJ.heroPrefs=api;if(typeof module!=="undefined"&&module.exports)module.exports=api;})(typeof window!=="undefined"?window:null);(function(root){"use strict";var mixMap=(root&&root.AFKJ&&root.AFKJ.mixMap)||(typeof require==="function"?require("./mix-map.js"):null);var SVG_NS="http://www.w3.org/2000/svg";var HEX_SIZE=38;var HEX_PAD=16;var BADGE_LABELS={swap:"Swap",cc:"CC",debuff:"Debuff",buff:"Buff",shield:"Shield",damage:"Damage",heal:"Heal",mark:"Mark",link:"Link",summon:"Summon",immunity:"Immunity",};var TONE_PRIORITY={special:3,enemy:2,ally:1,};function formatBadgeLabel(badge){var key=String(badge||"").toLowerCase();if(BADGE_LABELS[key])return BADGE_LABELS[key];if(!key)return"Effect";return key.charAt(0).toUpperCase()+key.slice(1);}
function normalizeTone(tone){if(tone==="ally"||tone==="enemy"||tone==="special")return tone;return"special";}
function getMirroredCoord(q,r,mirrorAxis){var axis=mirrorAxis||{};var qc=typeof axis.q_center==="number"?axis.q_center:0;var rc=typeof axis.r_center==="number"?axis.r_center:0;if(axis.type==="q_axis"){return{q:2*qc-q,r:r};}
if(axis.type==="r_axis"){return{q:q,r:2*rc-r};}
return{q:2*qc-q,r:2*rc-r,};}
function buildTileMap(mapPreset){var map=Object.create(null);var tiles=(mapPreset&&mapPreset.tiles)||[];for(var i=0;i<tiles.length;i++){var t=tiles[i];if(!t||typeof t.q!=="number"||typeof t.r!=="number")continue;map[mixMap.tileKey(t.q,t.r)]=t;}
return map;}
function isTileUsable(tile,includeWalls){if(!tile)return false;if(!includeWalls&&tile.type==="wall")return false;return true;}
function buildUnits(sidesState,side){var out=[];var sideObj=sidesState&&sidesState[side];var placements=(sideObj&&sideObj.placements)||{};var keys=Object.keys(placements);for(var i=0;i<keys.length;i++){var k=keys[i];var p=placements[k];if(!p||!p.slug)continue;var coord=mixMap.parseTileKey(k);if(isNaN(coord.q)||isNaN(coord.r))continue;out.push({side:side,tileKey:k,q:coord.q,r:coord.r,slug:p.slug,placement:p,});}
return out;}
function sortDeterministic(a,b){if(a.side!==b.side)return a.side==="attack"?-1:1;var sign=a.side==="attack"?1:-1;var aq=sign*a.q;var bq=sign*b.q;if(aq!==bq)return aq-bq;var ar=sign*a.r;var br=sign*b.r;if(ar!==br)return ar-br;return a.slug<b.slug?-1:a.slug>b.slug?1:0;}
function sortByFrontmost(units,side){return units.slice().sort(function(a,b){var diff=side==="attack"?a.r-b.r:b.r-a.r;if(diff!==0)return diff;return sortDeterministic(a,b);});}
function sortByRearmost(units,side){return units.slice().sort(function(a,b){var diff=side==="attack"?b.r-a.r:a.r-b.r;if(diff!==0)return diff;return sortDeterministic(a,b);});}
function sortByDistance(units,q,r,descending){return units.slice().sort(function(a,b){var da=mixMap.axialDistance(q,r,a.q,a.r);var db=mixMap.axialDistance(q,r,b.q,b.r);var diff=descending?db-da:da-db;if(diff!==0)return diff;return sortDeterministic(a,b);});}
function forwardDeltaForSide(side){return side==="attack"?-1:1;}
function getAdjacentDirectionalOffsets(side,isBehind){var fwd=forwardDeltaForSide(side);var dr=isBehind?-fwd:fwd;return[{dq:-dr,dr:dr}];}
function findDirectionalAlly(origin,allies,side,isBehind){var others=allies.filter(function(u){return u.tileKey!==origin.tileKey;});if(!others.length)return[];var byKey=Object.create(null);for(var i=0;i<others.length;i++){byKey[others[i].tileKey]=others[i];}
var offsets=getAdjacentDirectionalOffsets(side,isBehind);var immediate=[];for(var j=0;j<offsets.length;j++){var nk=mixMap.tileKey(origin.q+offsets[j].dq,origin.r+offsets[j].dr);if(byKey[nk])immediate.push(byKey[nk]);}
if(immediate.length){immediate.sort(sortDeterministic);return[immediate[0]];}
var dirSign=isBehind?-forwardDeltaForSide(side):forwardDeltaForSide(side);var inDirection=others.filter(function(u){return(u.r-origin.r)*dirSign>0;});if(inDirection.length){return[sortByDistance(inDirection,origin.q,origin.r,false)[0]];}
return[sortByDistance(others,origin.q,origin.r,false)[0]];}
function resolveEnemyCluster(enemies){if(!enemies.length)return[];var bestUnit=null;var bestCount=-1;var sorted=enemies.slice().sort(sortDeterministic);for(var i=0;i<sorted.length;i++){var candidate=sorted[i];var count=0;for(var j=0;j<sorted.length;j++){if(mixMap.axialDistance(candidate.q,candidate.r,sorted[j].q,sorted[j].r)<=2){count++;}}
if(count>bestCount){bestCount=count;bestUnit=candidate;}}
if(!bestUnit)return[];return sorted.filter(function(u){return mixMap.axialDistance(bestUnit.q,bestUnit.r,u.q,u.r)<=2;});}
function resolveMirroredEnemy(origin,enemies,mirrorAxis,entry,originSlug){if(!enemies.length)return[];var mc=getMirroredCoord(origin.q,origin.r,mirrorAxis);var mirrorKey=mixMap.tileKey(mc.q,mc.r);for(var i=0;i<enemies.length;i++){if(enemies[i].tileKey===mirrorKey){return[enemies[i]];}}
var slug=originSlug||(origin&&origin.slug)||"";var skillName=(entry&&entry.skill_name)||"";if(slug==="reinier"||(entry&&entry.effect_badge==="swap")||skillName==="Dynamic Balance"||skillName==="Tuned Art"){return[];}
return[sortByDistance(enemies,mc.q,mc.r,false)[0]];}
function resolveSelectorUnits(selector,entry,origin,allies,enemies,mapPreset){var side=origin.side;var enemySide=mixMap.oppositeSide(side);var count=typeof entry.count==="number"&&entry.count>0?entry.count:1;switch(selector){case"self":return[origin];case"all_allies":return allies.slice().sort(sortDeterministic);case"all_enemies":return enemies.slice().sort(sortDeterministic);case"all_units":return allies.concat(enemies).sort(sortDeterministic);case"rearmost_enemy":{var rearPool=enemies;if(entry&&entry.tile_zone==="column"){var colKeys=resolveTileZoneKeys("column",mapPreset,origin,entry);if(colKeys.length){var colKeySet=Object.create(null);for(var ck=0;ck<colKeys.length;ck++){colKeySet[colKeys[ck]]=true;}
rearPool=enemies.filter(function(u){return Boolean(colKeySet[u.tileKey]);});}else{rearPool=enemies.filter(function(u){return isInSameColumn(u,origin);});}
if(!rearPool.length)return[];}
return sortByRearmost(rearPool,enemySide).slice(0,count);}
case"frontmost_enemy":return sortByFrontmost(enemies,enemySide).slice(0,count);case"nearest_enemy":return sortByDistance(enemies,origin.q,origin.r,false).slice(0,count);case"farthest_enemy":return sortByDistance(enemies,origin.q,origin.r,true).slice(0,count);case"mirrored_enemy":return resolveMirroredEnemy(origin,enemies,mapPreset&&mapPreset.mirror_axis,entry,origin.slug);case"enemy_cluster":return resolveEnemyCluster(enemies);case"frontmost_ally":{var pool=allies.filter(function(u){return entry.tile_zone==="adjacent_ring"?u.tileKey!==origin.tileKey&&mixMap.axialDistance(origin.q,origin.r,u.q,u.r)<=1:true;});if(!pool.length)return[];return sortByFrontmost(pool,side).slice(0,count);}
case"rearmost_ally":return sortByRearmost(allies,side).slice(0,count);case"farthest_ally":{var others=allies.filter(function(u){return u.tileKey!==origin.tileKey;});if(!others.length)return[];return sortByDistance(others,origin.q,origin.r,true).slice(0,count);}
case"adjacent_allies":{var otherAllies=allies.filter(function(u){return u.tileKey!==origin.tileKey;});if(typeof entry.count==="number"&&entry.count>0){var adj1=otherAllies.filter(function(u){return mixMap.axialDistance(origin.q,origin.r,u.q,u.r)===1;});if(adj1.length){return sortByFrontmost(adj1,side).slice(0,entry.count);}
return sortByDistance(otherAllies,origin.q,origin.r,false).slice(0,entry.count);}
return otherAllies.filter(function(u){return mixMap.axialDistance(origin.q,origin.r,u.q,u.r)<=2;}).sort(sortDeterministic);}
case"ally_behind":return findDirectionalAlly(origin,allies,side,true);case"ally_in_front":return findDirectionalAlly(origin,allies,side,false);case"linked_ally":{var linkOthers=allies.filter(function(u){return u.tileKey!==origin.tileKey;});if(!linkOthers.length)return[];var sameBattlefieldRow=linkOthers.filter(function(u){return u.q-u.r===origin.q-origin.r;});if(sameBattlefieldRow.length){return sortByDistance(sameBattlefieldRow,origin.q,origin.r,false);}
var sameRow=linkOthers.filter(function(u){return u.r===origin.r;});if(sameRow.length)return sortByDistance(sameRow,origin.q,origin.r,false);var sameCol=linkOthers.filter(function(u){return Math.abs(u.q+u.r/2-(origin.q+origin.r/2))<=0.51;});if(sameCol.length)return sortByDistance(sameCol,origin.q,origin.r,false);return[sortByDistance(linkOthers,origin.q,origin.r,false)[0]];}
default:return[];}}
function isInSameColumn(tile,origin){return Math.abs(tile.q+tile.r/2-(origin.q+origin.r/2))<=0.51;}
var ZONE_PREDICATES={adjacent_ring:function(tile,origin){return mixMap.axialDistance(origin.q,origin.r,tile.q,tile.r)===1;},front_cone:function(tile,origin,fwd){var steps=(tile.r-origin.r)*fwd;if(steps<1||steps>4)return false;var cx=tile.q+tile.r/2;var originX=origin.q+origin.r/2;return Math.abs(cx-originX)<=steps*0.55+1.05;},row:function(tile,origin){return tile.q-tile.r===origin.q-origin.r;},column:isInSameColumn,whole_map:function(){return true;},};function resolveTileZoneKeys(zone,mapPreset,origin,entry){if(!zone||!mapPreset||!Array.isArray(mapPreset.tiles))return[];var tileByKey=buildTileMap(mapPreset);var includeWalls=Boolean(entry&&entry.includeWalls);var keys=[];var side=origin.side;var fwd=forwardDeltaForSide(side);function addIfUsable(q,r){var k=mixMap.tileKey(q,r);if(isTileUsable(tileByKey[k],includeWalls)){keys.push(k);}}
if(zone==="mirrored_tile"){var mc=getMirroredCoord(origin.q,origin.r,mapPreset.mirror_axis);addIfUsable(mc.q,mc.r);return keys;}
if(zone==="behind_tiles"){var behindOffsets=getAdjacentDirectionalOffsets(side,true);for(var b=0;b<behindOffsets.length;b++){addIfUsable(origin.q+behindOffsets[b].dq,origin.r+behindOffsets[b].dr);}
return keys;}
var predicate=Object.prototype.hasOwnProperty.call(ZONE_PREDICATES,zone)?ZONE_PREDICATES[zone]:null;if(!predicate)return keys;var tiles=mapPreset.tiles;for(var i=0;i<tiles.length;i++){var t=tiles[i];if(!isTileUsable(t,includeWalls))continue;if(predicate(t,origin,fwd)){keys.push(mixMap.tileKey(t.q,t.r));}}
return keys;}
function resolveStartOfBattleOverlay(mapPreset,sidesState,selectedSide,selectedTileKey,targetingData){var heroMarkers=Object.create(null);var tileHighlights=Object.create(null);var empty={heroMarkers:heroMarkers,tileHighlights:tileHighlights};if(!mapPreset||!sidesState||!selectedSide||!selectedTileKey||!targetingData){return empty;}
var sideObj=sidesState[selectedSide];var placement=sideObj&&sideObj.placements&&sideObj.placements[selectedTileKey];if(!placement||!placement.slug){return empty;}
var heroData=targetingData.bySlug&&targetingData.bySlug[placement.slug];if(!heroData||!Array.isArray(heroData.start_of_battle)||!heroData.start_of_battle.length){return empty;}
var originCoord=mixMap.parseTileKey(selectedTileKey);if(isNaN(originCoord.q)||isNaN(originCoord.r)){return empty;}
var origin={side:selectedSide,tileKey:selectedTileKey,q:originCoord.q,r:originCoord.r,slug:placement.slug,placement:placement,};var effectiveMode=placement.mode||mixMap.getDefaultModeId(heroData.modes);var allies=buildUnits(sidesState,selectedSide);var enemies=buildUnits(sidesState,mixMap.oppositeSide(selectedSide));var isTwins=placement.slug==="twins"||placement.slug==="elijah-and-lailah";var partner=isTwins?findSupplementalTile(sideObj,placement.slug,"lailah"):null;var bondTiles=isTwins?exactHexLineBetween(selectedTileKey,partner)||[]:[];function pushBadge(tileKey,badgeObj){if(!heroMarkers[tileKey])heroMarkers[tileKey]=[];var list=heroMarkers[tileKey];for(var i=0;i<list.length;i++){if(list[i].badge===badgeObj.badge&&list[i].skill_name===badgeObj.skill_name&&list[i].tone===badgeObj.tone){return;}}
list.push(badgeObj);}
function pushHighlight(tileKey,hlObj){if(!tileHighlights[tileKey])tileHighlights[tileKey]=[];var list=tileHighlights[tileKey];for(var i=0;i<list.length;i++){if(list[i].tone===hlObj.tone&&list[i].zone===hlObj.zone&&list[i].skill_name===hlObj.skill_name){return;}}
list.push(hlObj);}
var entries=heroData.start_of_battle;for(var i=0;i<entries.length;i++){var entry=entries[i];if(!entry)continue;if(entry.mode&&entry.mode!==effectiveMode)continue;if(placement.slug==="phraesto"){if(entry.skill_name==="Crimson Contract")continue;if(entry.skill_name==="Enhance Force"){var illusion=findSupplementalTile(sideObj,placement.slug,"illusion");if(!illusion||mixMap.parseTileKey(illusion).r!==origin.r)continue;}}
var tone=normalizeTone(entry.tone);var skillName=entry.skill_name||"";var summary=entry.effect_summary||"";var badgeKey=String(entry.effect_badge||"").toLowerCase();if(entry.tile_zone){var zoneKeys=resolveTileZoneKeys(entry.tile_zone,mapPreset,origin,entry);for(var z=0;z<zoneKeys.length;z++){pushHighlight(zoneKeys[z],{tone:tone,skill_name:skillName,zone:entry.tile_zone,});}}
if(entry.selector){var targets=isTwins&&entry.selector==="linked_ally"?allies.filter((unit)=>bondTiles.includes(unit.tileKey)):resolveSelectorUnits(entry.selector,entry,origin,allies,enemies,mapPreset);for(var t=0;t<targets.length;t++){pushBadge(targets[t].tileKey,{badge:badgeKey,label:formatBadgeLabel(badgeKey),skill_name:skillName,effect_summary:summary,tone:tone,});}}}
return{heroMarkers:heroMarkers,tileHighlights:tileHighlights};}
function exactHexLineBetween(aKey,bKey){if(!aKey||!bKey||aKey===bKey)return null;var a=mixMap.parseTileKey(aKey);var b=mixMap.parseTileKey(bKey);var dq=b.q-a.q;var dr=b.r-a.r;if(dq&&dr&&dq+dr)return null;var steps=mixMap.axialDistance(a.q,a.r,b.q,b.r);var interior=[];for(var i=1;i<steps;i++){interior.push(mixMap.tileKey(a.q+i*Math.sign(dq),a.r+i*Math.sign(dr)));}
return interior;}
function findSupplementalTile(board,owner,kind){return(board.supplementals||[]).find((unit)=>unit.owner===owner&&unit.kind===kind)?.tileKey;}
function resolveFormationOverlay(sidesState,phantimals){var links=[];var directions=[];var linkedTiles=new Set();for(var side of["attack","defense"]){var board=sidesState[side]||{};var placements=board.placements||{};var addDirection=function(source,direction,label,ownerKey){var origin=mixMap.parseTileKey(source);var offset=getAdjacentDirectionalOffsets(side,direction==="behind")[0];var target=mixMap.tileKey(origin.q+offset.dq,origin.r+offset.dr);directions.push({source,target,offset,side,direction,label,ownerKey,active:!!placements[target]});};for(var[key,hero]of Object.entries(placements)){var findExtra=(kind)=>findSupplementalTile(board,hero.slug,kind);if(hero.slug==="twins"||hero.slug==="elijah-and-lailah"){var lailah=findExtra("lailah");var between=exactHexLineBetween(key,lailah);if(between){links.push({kind:"stellar-bond",from:key,to:lailah});between.filter((tile)=>placements[tile]).forEach((tile)=>linkedTiles.add(tile));}}else if(hero.slug==="zanie"){var a=findExtra("laser-turret-1");var b=findExtra("laser-turret-2");if(a&&b){var ac=mixMap.parseTileKey(a);var bc=mixMap.parseTileKey(b);if(mixMap.axialDistance(ac.q,ac.r,bc.q,bc.r)<=2)links.push({kind:"turret-beam",from:a,to:b});}}else if(hero.slug==="phraesto"){addDirection(key,"behind","Energy Contract",key);var illusion=findExtra("illusion");if(illusion)addDirection(illusion,"behind","Defense Contract",key);}}
if(board.phantimalActive&&board.phantimal?.tileKey){var meta=(phantimals||[]).find((entry)=>entry.id===board.phantimal.id);if(meta){addDirection(board.phantimal.tileKey,meta.spiritMark,"Spirit Mark",board.phantimal.tileKey);if(board.phantimalSub?.tileKey&&meta.supplemental){addDirection(board.phantimalSub.tileKey,meta.supplemental.spiritMark,"Spirit Mark",board.phantimalSub.tileKey);}}}}
return{links,directions,linkedTiles};}
function createSvgEl(tag,attrs){var el=document.createElementNS(SVG_NS,tag);if(attrs){var keys=Object.keys(attrs);for(var i=0;i<keys.length;i++){el.setAttribute(keys[i],String(attrs[keys[i]]));}}
return el;}
function clearOverlay(svgEl){if(!svgEl||!svgEl.querySelectorAll)return;var old=svgEl.querySelectorAll(".mix-sob-highlights, .mix-sob-markers");for(var i=0;i<old.length;i++){if(old[i].parentNode)old[i].parentNode.removeChild(old[i]);}
var titles=svgEl.querySelectorAll(".mix-hex-tile > title[data-sob-base-title]");for(var t=0;t<titles.length;t++){titles[t].textContent=titles[t].getAttribute("data-sob-base-title");titles[t].removeAttribute("data-sob-base-title");}}
function pickPrimaryTone(highlights){var bestTone="ally";var bestPri=0;for(var i=0;i<highlights.length;i++){var t=normalizeTone(highlights[i].tone);var p=TONE_PRIORITY[t]||0;if(p>bestPri){bestPri=p;bestTone=t;}}
return bestTone;}
function renderOverlay(svgEl,mapPreset,sidesState,selectedSide,selectedTileKey,targetingData,phantimals){clearOverlay(svgEl);if(!svgEl||!mapPreset||!mixMap||typeof document==="undefined"){return{heroMarkers:{},tileHighlights:{}};}
var overlay=resolveStartOfBattleOverlay(mapPreset,sidesState,selectedSide,selectedTileKey,targetingData);if(selectedSide&&selectedTileKey){resolveFormationOverlay(sidesState,phantimals).directions.filter((marker)=>marker.side===selectedSide&&marker.active&&(marker.ownerKey===selectedTileKey||marker.source===selectedTileKey)).forEach((marker)=>{(overlay.heroMarkers[marker.target]||=[]).push({label:marker.label,skill_name:marker.label,effect_summary:"Ally one tile "+marker.direction,tone:"ally",});});}
var hlKeys=Object.keys(overlay.tileHighlights);var mkKeys=Object.keys(overlay.heroMarkers);if(!hlKeys.length&&!mkKeys.length){return overlay;}
var layout=mixMap.computeMapLayout(mapPreset,HEX_SIZE,HEX_PAD);if(hlKeys.length){var hlGroup=createSvgEl("g",{class:"mix-sob-highlights","pointer-events":"none",});for(var h=0;h<hlKeys.length;h++){var hk=hlKeys[h];var tile=layout.tileByKey[hk];if(!tile)continue;var list=overlay.tileHighlights[hk];var primaryTone=pickPrimaryTone(list);var poly=createSvgEl("polygon",{class:"mix-sob-tile-highlight mix-sob-tone--"+primaryTone,points:tile.points,"data-tile-key":hk,});var tipParts=[];for(var pIdx=0;pIdx<list.length;pIdx++){var item=list[pIdx];var label=item.skill_name?item.skill_name+" ("+item.zone+")":item.zone;if(label&&tipParts.indexOf(label)===-1)tipParts.push(label);}
if(tipParts.length&&svgEl.querySelector){var tileTitleEl=svgEl.querySelector('.mix-hex-tile[data-tile-key="'+hk+'"] > title');if(tileTitleEl){var baseTitle=tileTitleEl.getAttribute("data-sob-base-title");if(baseTitle===null){baseTitle=tileTitleEl.textContent||"";tileTitleEl.setAttribute("data-sob-base-title",baseTitle);}
tileTitleEl.textContent=baseTitle?baseTitle+" · "+tipParts.join(" · "):tipParts.join(" · ");}}
hlGroup.appendChild(poly);}
svgEl.appendChild(hlGroup);}
if(mkKeys.length){var mkGroup=createSvgEl("g",{class:"mix-sob-markers",});var pillH=10;var gapX=2;var gapY=1.5;var perRow=3;for(var m=0;m<mkKeys.length;m++){var mk=mkKeys[m];var mTile=layout.tileByKey[mk];if(!mTile)continue;var badges=overlay.heroMarkers[mk];if(!badges||!badges.length)continue;var tileGroup=createSvgEl("g",{class:"mix-sob-marker-group","data-tile-key":mk,});var measured=[];for(var b=0;b<badges.length;b++){var bd=badges[b];var w=Math.max(22,bd.label.length*4.0+7);measured.push({badge:bd,width:w});}
var rows=[];for(var idx=0;idx<measured.length;idx+=perRow){rows.push(measured.slice(idx,idx+perRow));}
var bottomY=mTile.cy-HEX_SIZE*0.56;for(var rIdx=rows.length-1;rIdx>=0;rIdx--){var row=rows[rIdx];var rowW=0;for(var rw=0;rw<row.length;rw++){rowW+=row[rw].width;if(rw>0)rowW+=gapX;}
var rowTop=bottomY-(rows.length-rIdx)*pillH-(rows.length-1-rIdx)*gapY;var cursorX=mTile.cx-rowW/2;for(var cIdx=0;cIdx<row.length;cIdx++){var entryItem=row[cIdx];var badgeData=entryItem.badge;var pw=entryItem.width;var tone=normalizeTone(badgeData.tone);var pill=createSvgEl("g",{class:"mix-sob-badge mix-sob-tone--"+tone,});var tip=createSvgEl("title");tip.textContent=badgeData.skill_name?badgeData.skill_name+": "+badgeData.effect_summary:badgeData.effect_summary||badgeData.label;pill.appendChild(tip);pill.appendChild(createSvgEl("rect",{class:"mix-sob-badge-bg",x:cursorX.toFixed(1),y:rowTop.toFixed(1),width:pw.toFixed(1),height:pillH,rx:3.5,}));var textEl=createSvgEl("text",{class:"mix-sob-badge-text",x:(cursorX+pw/2).toFixed(1),y:(rowTop+pillH/2+0.4).toFixed(1),"text-anchor":"middle","dominant-baseline":"central",});textEl.textContent=badgeData.label;pill.appendChild(textEl);tileGroup.appendChild(pill);cursorX+=pw+gapX;}}
mkGroup.appendChild(tileGroup);}
svgEl.appendChild(mkGroup);}
return overlay;}
var api={BADGE_LABELS:BADGE_LABELS,getMirroredCoord:getMirroredCoord,exactHexLineBetween:exactHexLineBetween,resolveFormationOverlay:resolveFormationOverlay,resolveStartOfBattleOverlay:resolveStartOfBattleOverlay,renderOverlay:renderOverlay,clearOverlay:clearOverlay,};if(root){root.AFKJ=root.AFKJ||{};root.AFKJ.mixTargeting=api;}
if(typeof module!=="undefined"&&module.exports){module.exports=api;}})(typeof window!=="undefined"?window:null);(function(root){"use strict";var DISABLED_TOOLTIP="Place at least 1 hero on each side to simulate";var ENABLED_TOOLTIP="Run a fast 90s PVP simulation for the current board";var STALE_BANNER_TEXT="Board changed since this simulation — click Simulate to refresh.";var STALE_BANNER_DISABLED_TEXT="Board changed — place at least 1 hero on each side to simulate again.";var EMPTY_SIDE_ERROR_TEXT="Simulation could not run because one side has no simulatable heroes.";var NO_ENDPOINT_ERROR_TEXT="Combat simulator endpoint is not configured yet. Start the local simulator on port 8008 or set SIM_PROD_URL.";var RATE_LIMIT_ERROR_TEXT="Too many simulation requests — please wait a moment and try again.";var FORBIDDEN_ERROR_TEXT="Simulation request was rejected (origin or verification error).";var DEFAULT_LOCAL_URL="http://127.0.0.1:8008";var DEFAULT_PROBE_TIMEOUT_MS=400;var DEFAULT_SESSION_TIMEOUT_MS=10000;var DEFAULT_REQUEST_TIMEOUT_MS=30000;var DEFAULT_OVERRIDE_KEY="afjk-sim-api-url";var TURNSTILE_SCRIPT_URL="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";var SESSION_REFRESH_SKEW_MS=30*1000;var TURNSTILE_TIMEOUT_MS=15*1000;var TURNSTILE_LOAD_TIMEOUT_MS=10*1000;var FACTION_BONUS_LABELS={faction_5:"+22%",faction_4:"+18%",faction_3_2:"+14%",faction_3:"+10%",};var EVENT_TYPE_LABELS={start_of_battle:"Start",artifact:"Artifact",ultimate:"Ult",death:"KO",cheat_death:"Save",interrupt:"Interrupt",};var lastResultSignature=null;var lastSimResult=null;var lastSimError=null;var isSimulating=false;var boundButton=null;var endpointState={probed:false,activeUrl:"",isLocal:false,turnstileRequired:null,};var initProbePromise=null;var sessionCache={url:"",token:"",expiresAtMs:0,};var turnstileLoadPromise=null;var turnstileWidgetId=null;function getSidePlacementsSafe(mixSides,side){if(!mixSides||!mixSides[side]||!mixSides[side].placements){return{};}
return mixSides[side].placements;}
function countPlacedHeroes(mixSides,side){var placements=getSidePlacementsSafe(mixSides,side);var keys=Object.keys(placements);var count=0;for(var i=0;i<keys.length;i++){var p=placements[keys[i]];if(p&&p.slug){count+=1;}}
return count;}
function canSimulate(mixSides){return(countPlacedHeroes(mixSides,"attack")>=1&&countPlacedHeroes(mixSides,"defense")>=1);}
function normalizeBaseUrl(raw){if(!raw||typeof raw!=="string")return"";var trimmed=raw.trim().replace(/\/+$/,"");if(!trimmed)return"";if(!/^https?:\/\//i.test(trimmed))return"";try{var parsed=new URL(trimmed);if(parsed.protocol!=="http:"&&parsed.protocol!=="https:")return"";return trimmed;}catch(_err){return"";}}
function parseBaseUrl(raw){var normalized=normalizeBaseUrl(raw);if(!normalized)return null;try{return new URL(normalized);}catch(_err){return null;}}
function isLocalHostname(hostname){if(!hostname)return false;var h=String(hostname).toLowerCase();return h==="localhost"||h==="127.0.0.1"||h==="[::1]";}
function getAllowedOrigins(){var cfg=getConfig();var allowed=[];function addOrigin(raw){var parsed=parseBaseUrl(raw);if(!parsed)return;if(parsed.protocol!=="https:"&&!isLocalHostname(parsed.hostname))return;if(allowed.indexOf(parsed.origin)===-1){allowed.push(parsed.origin);}}
var configured=cfg.SIM_ALLOWED_ORIGINS;if(Array.isArray(configured)){for(var i=0;i<configured.length;i++){addOrigin(configured[i]);}}
addOrigin(cfg.SIM_PROD_URL);return allowed;}
function isAllowedApiUrl(raw,opts){var parsed=parseBaseUrl(raw);if(!parsed)return false;if(isLocalHostname(parsed.hostname)){var allowLoopback=opts&&opts.allowLoopback!==undefined?!!opts.allowLoopback:isLocalPage();return allowLoopback;}
if(parsed.protocol!=="https:")return false;var allowed=getAllowedOrigins();return allowed.indexOf(parsed.origin)!==-1;}
function resolveCombatHeroSlug(slug,combatBundle){if(!slug){return slug;}
if(combatBundle&&combatBundle.heroes){if(Object.prototype.hasOwnProperty.call(combatBundle.heroes,slug)){return slug;}
var normalizedWithBundle=String(slug).replace(/-and-/g,"-");if(normalizedWithBundle!==slug&&Object.prototype.hasOwnProperty.call(combatBundle.heroes,normalizedWithBundle)){return normalizedWithBundle;}
return slug;}
if(slug==="elijah-and-lailah"){return"twins";}
return String(slug).replace(/-and-/g,"-");}
function normalizeSideInput(mixSides,side,baselineAsc,baselineEx,combatBundle,mode){var sideObj=(mixSides&&mixSides[side])||{};var placements=sideObj.placements||{};var tileKeys=Object.keys(placements).sort();var heroes=[];for(var i=0;i<tileKeys.length;i++){var tk=tileKeys[i];var p=placements[tk];if(!p||!p.slug)continue;var exVal=p.ex!=null?String(p.ex):baselineEx;var entry={slug:resolveCombatHeroSlug(p.slug,combatBundle),tileKey:tk,ascension:p.ascension!=null?p.ascension:baselineAsc,exTier:exVal,};if(p.mode!=null&&p.mode!==""){entry.mode=p.mode;}
var extras=(sideObj.supplementals||[]).filter((unit)=>unit.owner===p.slug).map(({kind,tileKey})=>({kind,tileKey})).sort((a,b)=>a.kind.localeCompare(b.kind));if(extras.length)entry.supplementalTiles=extras;heroes.push(entry);}
var input={artifact:getMixMap().activeArtifactId(sideObj,mode),heroes:heroes,};if(mode==="seasonal"&&sideObj.phantimalActive!==false&&sideObj.phantimal?.tileKey){input.phantimal={id:sideObj.phantimal.id,tileKey:sideObj.phantimal.tileKey};if(sideObj.phantimalSub?.tileKey)input.phantimal.subTileKey=sideObj.phantimalSub.tileKey;}
return input;}
function arenaOptions(options){var map=getMixMap();return{...options,mode:map.normalizeArenaMode(options?.mode),equipmentLevel:map.clampEquipmentLevel(options?.equipmentLevel),};}
function stateArenaOptions(state){return arenaOptions({mode:state?.mixArenaMode,equipmentLevel:state?.mixEquipmentLevel});}
function buildSimInput(mapPreset,mixSides,combatBundle,opts){var bundle=combatBundle||null;var baselineAsc=(bundle&&bundle.baseline&&bundle.baseline.ascension_tier)||"supreme_plus";var baselineEx=(bundle&&bundle.baseline&&bundle.baseline.ex_tier)||"10";var options=arenaOptions(opts?.options);return{mapPreset:mapPreset||null,attack:normalizeSideInput(mixSides,"attack",baselineAsc,baselineEx,bundle,options.mode),defense:normalizeSideInput(mixSides,"defense",baselineAsc,baselineEx,bundle,options.mode),options:options,};}
function computeBarWidthPct(value,maxValue){var v=typeof value==="number"?value:Number(value);var m=typeof maxValue==="number"?maxValue:Number(maxValue);if(!Number.isFinite(v)||!Number.isFinite(m)||m<=0||v<=0){return 0;}
var pct=(v/m)*100;if(!Number.isFinite(pct)||pct<=0)return 0;if(pct>=100)return 100;return Math.round(pct*10)/10;}
function formatCompactNumber(n){var v=typeof n==="number"?n:Number(n);if(!Number.isFinite(v))return"0";var abs=Math.abs(v);var sign=v<0?"-":"";if(abs>=1e9){return sign+trimTrailingZero((abs/1e9).toFixed(1))+"B";}
if(abs>=1e6){return sign+trimTrailingZero((abs/1e6).toFixed(1))+"M";}
if(abs>=1e3){return sign+trimTrailingZero((abs/1e3).toFixed(abs>=1e5?0:1))+"K";}
return sign+String(Math.round(abs));}
function trimTrailingZero(str){return str.replace(/\.0$/,"");}
function formatDuration(seconds){var s=typeof seconds==="number"?seconds:Number(seconds);if(!Number.isFinite(s)||s<0)return"0.0s";return s.toFixed(1)+"s";}
function formatFactionBonusLabel(bonusId){if(!bonusId||bonusId==="none")return"";return FACTION_BONUS_LABELS[bonusId]||"";}
function computeBoardSignature(mixMapId,mixSides,options){var input=buildSimInput(mixMapId,mixSides,null,{options});if(input.options.mode==="classic")delete input.options.equipmentLevel;return JSON.stringify(input);}
function isResultStale(previousSignature,mixMapId,mixSides,options){if(previousSignature==null||previousSignature===""){return false;}
return previousSignature!==computeBoardSignature(mixMapId,mixSides,options);}
function getConfig(){return(root&&root.AFKJ&&root.AFKJ.config)||{};}
function getLocalUrl(){return normalizeBaseUrl(getConfig().SIM_LOCAL_URL)||DEFAULT_LOCAL_URL;}
function getProdUrl(){return normalizeBaseUrl(getConfig().SIM_PROD_URL);}
function getProbeTimeoutMs(){var ms=getConfig().SIM_LOCAL_PROBE_TIMEOUT_MS;return typeof ms==="number"&&ms>0?ms:DEFAULT_PROBE_TIMEOUT_MS;}
function getTurnstileSiteKey(){var key=getConfig().TURNSTILE_SITE_KEY;return typeof key==="string"?key.trim():"";}
function readApiOverride(){var cfg=getConfig();var storageKey=cfg.SIM_API_OVERRIDE_KEY||DEFAULT_OVERRIDE_KEY;try{if(root&&root.location&&root.location.search){var params=new URLSearchParams(root.location.search);var rawQuery=params.get("simApi");if(rawQuery!==null&&String(rawQuery).trim()!==""){var fromQuery=normalizeBaseUrl(rawQuery);return fromQuery&&isAllowedApiUrl(fromQuery)?fromQuery:"";}}}catch(_err){}
try{if(root&&root.localStorage){var rawStorage=root.localStorage.getItem(storageKey);if(rawStorage!==null&&String(rawStorage).trim()!==""){var fromStorage=normalizeBaseUrl(rawStorage);return fromStorage&&isAllowedApiUrl(fromStorage)?fromStorage:"";}}}catch(_err2){}
return"";}
function isLocalPage(){return!!(root&&root.location&&isLocalHostname(root.location.hostname));}
function getLocalBadgeEl(){if(typeof document==="undefined")return null;return document.getElementById("sim-local-badge");}
function setLocalBadgeVisible(visible){var badge=getLocalBadgeEl();if(!badge||!badge.classList)return;badge.classList.toggle("hidden",!visible);}
function clearSessionToken(){sessionCache={url:"",token:"",expiresAtMs:0,};}
function resetEndpointState(){endpointState={probed:false,activeUrl:"",isLocal:false,turnstileRequired:null,};initProbePromise=null;clearSessionToken();setLocalBadgeVisible(false);}
function getEndpointState(){return{probed:endpointState.probed,activeUrl:endpointState.activeUrl,isLocal:endpointState.isLocal,turnstileRequired:endpointState.turnstileRequired,};}
function fetchWithTimeout(fetchFn,url,opts,timeoutMs){var reqOpts=Object.assign({},opts||{});var externalSignal=reqOpts.signal||null;var controller=typeof AbortController==="function"?new AbortController():null;var hasTimeout=typeof timeoutMs==="number"&&timeoutMs>0;if(!controller||(!hasTimeout&&!externalSignal)){return fetchFn(url,reqOpts);}
var onExternalAbort=null;var timer=null;function abortFromExternal(){var reason=externalSignal&&externalSignal.reason;try{controller.abort(reason);}catch(_err){controller.abort();}}
if(externalSignal){if(externalSignal.aborted){abortFromExternal();}else if(typeof externalSignal.addEventListener==="function"){onExternalAbort=abortFromExternal;externalSignal.addEventListener("abort",onExternalAbort,{once:true});}}
reqOpts.signal=controller.signal;function cleanup(){if(timer!==null){clearTimeout(timer);timer=null;}
if(externalSignal&&onExternalAbort&&typeof externalSignal.removeEventListener==="function"){externalSignal.removeEventListener("abort",onExternalAbort);onExternalAbort=null;}}
return new Promise(function(resolve,reject){if(hasTimeout&&!controller.signal.aborted){timer=setTimeout(function(){cleanup();controller.abort();reject(new Error("Request timed out after "+timeoutMs+"ms."));},timeoutMs);}
var fetchPromise;try{fetchPromise=Promise.resolve(fetchFn(url,reqOpts));}catch(err){fetchPromise=Promise.reject(err);}
fetchPromise.then(resolve,reject).finally(cleanup);});}
function probeLocalSimulator(opts){var options=opts||{};var fetchFn=options.fetch||(typeof fetch==="function"?fetch:null);var hasExplicitOverride=options.overrideUrl!==undefined;var overrideUrl=hasExplicitOverride?normalizeBaseUrl(options.overrideUrl):readApiOverride();if(overrideUrl&&!isAllowedApiUrl(overrideUrl,{allowLoopback:hasExplicitOverride||isLocalPage()})){overrideUrl="";}
var prodUrl=options.prodUrl!==undefined?normalizeBaseUrl(options.prodUrl):getProdUrl();var localUrl=options.localUrl!==undefined?normalizeBaseUrl(options.localUrl):getLocalUrl();var allowLocalProbe=options.forceLocalProbe!=null?!!options.forceLocalProbe:isLocalPage();var timeoutMs=options.timeoutMs||getProbeTimeoutMs();if(overrideUrl){var overrideIsLocal=false;try{overrideIsLocal=isLocalHostname(new URL(overrideUrl).hostname);}catch(_err){overrideIsLocal=false;}
endpointState={probed:true,activeUrl:overrideUrl,isLocal:overrideIsLocal,turnstileRequired:overrideIsLocal?false:null,};setLocalBadgeVisible(overrideIsLocal);return Promise.resolve(getEndpointState());}
if(!allowLocalProbe||!fetchFn||!localUrl){endpointState={probed:true,activeUrl:prodUrl,isLocal:false,turnstileRequired:null,};setLocalBadgeVisible(false);return Promise.resolve(getEndpointState());}
return fetchWithTimeout(fetchFn,localUrl+"/healthz",{method:"GET",headers:{Accept:"application/json"}},timeoutMs).then(function(res){if(!res||!res.ok){throw new Error("Local simulator unavailable");}
return res.json().catch(function(){return{};});}).then(function(body){endpointState={probed:true,activeUrl:localUrl,isLocal:true,turnstileRequired:!!(body&&body.turnstile_required),};setLocalBadgeVisible(true);return getEndpointState();}).catch(function(){endpointState={probed:true,activeUrl:prodUrl,isLocal:false,turnstileRequired:null,};setLocalBadgeVisible(false);return getEndpointState();});}
function ensureEndpointReady(){if(endpointState.probed){return Promise.resolve(getEndpointState());}
if(!initProbePromise){initProbePromise=probeLocalSimulator();}
return initProbePromise;}
function loadTurnstileScript(){if(root&&root.turnstile&&typeof root.turnstile.render==="function"){return Promise.resolve(root.turnstile);}
if(turnstileLoadPromise){return turnstileLoadPromise;}
if(typeof document==="undefined"||!document.head){return Promise.reject(new Error("Turnstile requires a browser document."));}
turnstileLoadPromise=new Promise(function(resolve,reject){var existing=document.querySelector('script[data-afkj-turnstile="1"]');var script=existing||document.createElement("script");var settled=false;var timer=null;function cleanup(){if(timer!==null){clearTimeout(timer);timer=null;}
if(typeof script.removeEventListener==="function"){script.removeEventListener("load",onLoad);script.removeEventListener("error",onError);}}
function finishOk(turnstile){if(settled)return;settled=true;cleanup();resolve(turnstile);}
function finishErr(err){if(settled)return;settled=true;cleanup();turnstileLoadPromise=null;reject(err);}
function onLoad(){if(root&&root.turnstile){finishOk(root.turnstile);}else{finishErr(new Error("Turnstile script loaded without API."));}}
function onError(){finishErr(new Error("Failed to load Cloudflare Turnstile."));}
if(existing&&root&&root.turnstile){finishOk(root.turnstile);return;}
timer=setTimeout(function(){finishErr(new Error("Timed out loading Cloudflare Turnstile."));},TURNSTILE_LOAD_TIMEOUT_MS);script.addEventListener("load",onLoad);script.addEventListener("error",onError);if(!existing){script.src=TURNSTILE_SCRIPT_URL;script.async=true;script.defer=true;script.setAttribute("data-afkj-turnstile","1");document.head.appendChild(script);}});return turnstileLoadPromise;}
function getTurnstileContainer(){var id="afkj-turnstile-container";var el=document.getElementById(id);if(!el){el=document.createElement("div");el.id=id;el.className="hidden";el.setAttribute("aria-hidden","true");document.body.appendChild(el);}
return el;}
function executeTurnstileChallenge(siteKey){return loadTurnstileScript().then(function(turnstile){return new Promise(function(resolve,reject){var settled=false;var timer=setTimeout(function(){if(settled)return;settled=true;reject(new Error("Human verification timed out. Please try again."));},TURNSTILE_TIMEOUT_MS);function finishOk(token){if(settled)return;settled=true;clearTimeout(timer);resolve(token);}
function finishErr(msg){if(settled)return;settled=true;clearTimeout(timer);reject(new Error(msg||"Human verification failed. Please try again."));}
try{if(turnstileWidgetId!==null){turnstile.remove(turnstileWidgetId);turnstileWidgetId=null;}
turnstileWidgetId=turnstile.render(getTurnstileContainer(),{sitekey:siteKey,size:"invisible",execution:"execute",callback:function(token){finishOk(token);},"error-callback":function(){finishErr("Human verification failed. Please try again.");},"expired-callback":function(){finishErr("Human verification expired. Please try again.");},});turnstile.execute(turnstileWidgetId);}catch(err){finishErr(err&&err.message?err.message:"Human verification error.");}});});}
function ensureSessionToken(baseUrl,opts){var options=opts||{};var fetchFn=options.fetch||(typeof fetch==="function"?fetch:null);var nowMs=typeof options.nowMs==="number"?options.nowMs:Date.now();var siteKey=options.siteKey!==undefined?String(options.siteKey||"").trim():getTurnstileSiteKey();var getTurnstileTokenFn=options.getTurnstileToken||executeTurnstileChallenge;var timeoutMs=typeof options.timeoutMs==="number"&&options.timeoutMs>0?options.timeoutMs:DEFAULT_SESSION_TIMEOUT_MS;if(!siteKey){return Promise.resolve("");}
if(!isAllowedApiUrl(baseUrl,{allowLoopback:isLocalPage()})){return Promise.reject(new Error(FORBIDDEN_ERROR_TEXT));}
if(sessionCache.url===baseUrl&&sessionCache.token&&sessionCache.expiresAtMs-SESSION_REFRESH_SKEW_MS>nowMs){return Promise.resolve(sessionCache.token);}
checkRequestActive(options);return getTurnstileTokenFn(siteKey).then(function(turnstileToken){checkRequestActive(options);if(!turnstileToken){throw new Error("Human verification returned an empty token.");}
return fetchWithTimeout(fetchFn,baseUrl+"/v1/session",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({turnstileToken:turnstileToken}),signal:options.signal,},timeoutMs);}).then(function(res){checkRequestActive(options);if(!res||!res.ok){if(res&&res.status===429){throw new Error(RATE_LIMIT_ERROR_TEXT);}
if(res&&res.status===403){throw new Error(FORBIDDEN_ERROR_TEXT);}
throw new Error("Failed to establish simulator session (HTTP "+(res?res.status:"?")+").");}
return res.json();}).then(function(data){checkRequestActive(options);var token=data&&data.token?String(data.token):"";var ttlS=data&&typeof data.expiresInS==="number"?data.expiresInS:900;if(!token){throw new Error("Simulator session response was missing a token.");}
sessionCache={url:baseUrl,token:token,expiresAtMs:nowMs+ttlS*1000,};return token;});}
function isNetworkError(err){if(!err)return false;if(err.name==="TypeError")return true;var msg=String(err.message||"");return/failed to fetch|networkerror|load failed|connection refused|econnrefused/i.test(msg);}
function readHttpErrorMessage(res){if(res.status===429){return Promise.resolve(RATE_LIMIT_ERROR_TEXT);}
if(res.status===403){return Promise.resolve(FORBIDDEN_ERROR_TEXT);}
return res.json().then(function(body){if(body&&body.error){return String(body.error);}
return"Simulator returned HTTP "+res.status+".";}).catch(function(){return"Simulator returned HTTP "+res.status+".";});}
function checkRequestActive(options){if(options.signal?.aborted||options.isCurrent?.()===false){const error=new Error("Combat request canceled.");error.name="AbortError";throw error;}}
function postCombatRequest(path,baseUrl,isLocal,payload,opts){var options=opts||{};var fetchFn=options.fetch||(typeof fetch==="function"?fetch:null);if(!fetchFn){return Promise.reject(new Error("Fetch API is unavailable in this environment."));}
checkRequestActive(options);var shouldUseSession=!isLocal||endpointState.turnstileRequired===true;var tokenPromise=shouldUseSession?ensureSessionToken(baseUrl,options):Promise.resolve("");return tokenPromise.then(function(bearerToken){checkRequestActive(options);var headers={"Content-Type":"application/json"};if(bearerToken){headers.Authorization="Bearer "+bearerToken;}
var timeoutMs=typeof options.timeoutMs==="number"&&options.timeoutMs>0?options.timeoutMs:DEFAULT_REQUEST_TIMEOUT_MS;return fetchWithTimeout(fetchFn,baseUrl+path,{method:"POST",headers:headers,body:JSON.stringify(payload),signal:options.signal,},timeoutMs).then(function(res){checkRequestActive(options);if(res.status===401&&bearerToken&&!options._retriedAuth){if(sessionCache.token===bearerToken)clearSessionToken();return postCombatRequest(path,baseUrl,isLocal,payload,Object.assign({},options,{_retriedAuth:true}));}
if(!res.ok){return readHttpErrorMessage(res).then(function(msg){var err=new Error(msg);err.status=res.status;throw err;});}
return res.json();});});}
async function requestCombat(path,payload,options={}){checkRequestActive(options);const ep=await ensureEndpointReady();checkRequestActive(options);if(!ep.activeUrl)throw new Error(NO_ENDPOINT_ERROR_TEXT);let result;try{result=await postCombatRequest(path,ep.activeUrl,ep.isLocal,payload,options);}catch(error){checkRequestActive(options);if(!ep.isLocal||!isNetworkError(error))throw error;const prodUrl=options.prodUrl!==undefined?normalizeBaseUrl(options.prodUrl):getProdUrl();setLocalBadgeVisible(false);endpointState={probed:true,activeUrl:prodUrl,isLocal:false,turnstileRequired:null};if(!prodUrl){throw new Error("Local simulator on port 8008 became unreachable and no remote simulator URL is configured.");}
result=await postCombatRequest(path,prodUrl,false,payload,options);}
checkRequestActive(options);return result;}
function requestSuggestion(payload,options){return requestCombat("/v1/suggest",payload,options);}
function escHtml(str){if(root&&root.AFKJ&&root.AFKJ.utils&&root.AFKJ.utils.escapeHtml){return root.AFKJ.utils.escapeHtml(str);}
return String(str==null?"":str).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");}
function getState(){return(root&&root.AFKJ&&root.AFKJ.state)||null;}
function getMixMap(){return root?.AFKJ?.mixMap||(typeof module!=="undefined"?require("./mix-map.js"):null);}
function getResultPanelEl(){var state=getState();if(state&&state.dom&&state.dom.mixSimResultPanel){return state.dom.mixSimResultPanel;}
return typeof document!=="undefined"?document.getElementById("mix-sim-result-panel"):null;}
function getMixViewEl(){var state=getState();if(state&&state.dom&&state.dom.mixView){return state.dom.mixView;}
return typeof document!=="undefined"?document.getElementById("mix-view"):null;}
function setResultsOpenClass(isOpen){var mixView=getMixViewEl();if(mixView&&mixView.classList){mixView.classList.toggle("mix-sim-results-open",!!isOpen);}}
function getActionsLeftEl(){var state=getState();if(state&&state.dom&&state.dom.mixMapActionsLeft){return state.dom.mixMapActionsLeft;}
return typeof document!=="undefined"?document.getElementById("mix-map-actions-left"):null;}
function getArtifactDisplayName(artifactId){if(!artifactId)return"";var state=getState();var list=(state&&state.mixArtifacts)||[];for(var i=0;i<list.length;i++){if(list[i]&&list[i].id===artifactId){return list[i].name||artifactId;}}
return artifactId.charAt(0).toUpperCase()+artifactId.slice(1);}
function getHeroModesSafe(slug){var state=getState();var entry=state&&state.mixTargetingData&&state.mixTargetingData.bySlug&&state.mixTargetingData.bySlug[slug];return entry&&Array.isArray(entry.modes)?entry.modes:[];}
function formatHeroBadgeText(placement,slug){var mixMap=getMixMap();if(mixMap&&mixMap.formatPlacementBadge){var badge=mixMap.formatPlacementBadge(placement,getHeroModesSafe(slug));return{combined:badge.combined,modeLabel:badge.modeLabel||"",isDefault:!!badge.isDefault,};}
return{combined:"S+ +10",modeLabel:"",isDefault:true};}
function heroDisplayInfo(slug){var state=getState();var utils=root&&root.AFKJ&&root.AFKJ.utils;var hero=state&&state.heroBySlug&&state.heroBySlug[slug];var name=(hero&&hero.name)||slug;var portrait="";if(hero&&utils&&utils.characterPortraitPath){var rel=utils.characterPortraitPath(hero);if(rel){portrait=utils.assetUrl?utils.assetUrl(rel):rel;}}
return{name:name,portrait:portrait};}
function ensureSimulateButton(){var host=getActionsLeftEl();if(!host)return null;var btn=host.querySelector("#mix-simulate-btn");if(!btn){btn=document.createElement("button");btn.type="button";btn.id="mix-simulate-btn";btn.className="mix-simulate-btn";btn.innerHTML='<svg class="mix-simulate-icon" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">'+'<path fill="currentColor" d="M6 4l14 8-14 8V4z"/>'+"</svg>"+'<span class="mix-simulate-label">Simulate</span>';host.insertBefore(btn,host.firstChild);}
if(boundButton!==btn){btn.addEventListener("click",function(){runSimulation();});boundButton=btn;}
return btn;}
function syncSimulateButton(){var btn=ensureSimulateButton();if(!btn)return;var state=getState();var ready=canSimulate(state&&state.mixSides);var disabled=!ready||isSimulating;btn.disabled=disabled;btn.setAttribute("aria-disabled",disabled?"true":"false");var tip=ready?ENABLED_TOOLTIP:DISABLED_TOOLTIP;if(isSimulating){tip="Running simulation…";}
btn.title=tip;btn.setAttribute("aria-label",isSimulating?"Simulating battle":ready?"Simulate battle":DISABLED_TOOLTIP);var labelEl=btn.querySelector(".mix-simulate-label");if(labelEl){labelEl.textContent=isSimulating?"Simulating…":"Simulate";}
btn.classList.toggle("is-busy",isSimulating);}
function updateStaleState(){var panel=getResultPanelEl();if(!panel||panel.classList.contains("hidden")||!lastSimResult){return;}
var state=getState();var stale=isResultStale(lastResultSignature,state&&state.mixMapId,state&&state.mixSides,stateArenaOptions(state));panel.classList.toggle("is-stale",stale);var staleBanner=panel.querySelector(".mix-sim-stale-banner");if(staleBanner){staleBanner.classList.toggle("hidden",!stale);if(stale){staleBanner.textContent=canSimulate(state&&state.mixSides)?STALE_BANNER_TEXT:STALE_BANNER_DISABLED_TEXT;}}}
function handleBoardChange(){syncSimulateButton();updateStaleState();}
function clearResultPanel(){var panel=getResultPanelEl();lastResultSignature=null;lastSimResult=null;lastSimError=null;setResultsOpenClass(false);if(panel){panel.classList.add("hidden");panel.classList.remove("is-stale","is-error");panel.innerHTML="";}}
function renderErrorPanel(message){var panel=getResultPanelEl();if(!panel)return;lastSimResult=null;lastResultSignature=null;lastSimError=message;panel.classList.remove("hidden","is-stale");panel.classList.add("is-error");setResultsOpenClass(true);panel.innerHTML='<div class="mix-sim-header mix-sim-header--error">'+'<div class="mix-sim-winner-group">'+'<span class="mix-sim-winner-badge mix-sim-winner-badge--error">Simulation Unavailable</span>'+'<span class="mix-sim-error-text">'+
escHtml(message)+"</span>"+"</div>"+'<button type="button" class="mix-sim-close-btn" id="mix-sim-close-btn" aria-label="Close simulation result">×</button>'+"</div>";bindCloseButton(panel);}
function bindCloseButton(panel){var closeBtn=panel.querySelector("#mix-sim-close-btn");if(closeBtn){closeBtn.addEventListener("click",function(){clearResultPanel();});}}
function renderStatBar(label,value,maxValue,barClass){var pct=computeBarWidthPct(value,maxValue);return('<div class="mix-sim-stat-row">'+'<span class="mix-sim-stat-label">'+
escHtml(label)+"</span>"+'<div class="mix-sim-bar-track" aria-hidden="true">'+'<div class="mix-sim-bar-fill '+
barClass+'" style="width:'+
pct+'%"></div>'+"</div>"+'<span class="mix-sim-stat-value">'+
escHtml(formatCompactNumber(value))+"</span>"+"</div>");}
function renderHeroRow(side,heroRes,maxValues,isPhantimal,submittedSides){var state=getState();var placements=getSidePlacementsSafe(submittedSides||state?.mixSides,side);var placement=placements[heroRes.tileKey]||null;var displaySlug=(placement&&placement.slug)||heroRes.slug;var info=heroDisplayInfo(displaySlug);if(isPhantimal){var metadata=(state?.mixPhantimals||[]).find((pet)=>pet.id===heroRes.slug);var utils=root?.AFKJ?.utils;var portraitPath=metadata?.portrait||metadata?.boardIcon;info={name:metadata?.name||heroRes.slug||"Phantimal",portrait:portraitPath&&utils?.assetUrl?utils.assetUrl(portraitPath):portraitPath,};}
var badge=isPhantimal?{combined:"Phantimal",isDefault:true}:formatHeroBadgeText(placement,displaySlug);var hpPct=computeBarWidthPct(heroRes.hp_remaining,heroRes.hp_max);var alive=!!heroRes.alive;var statusText=alive?"HP "+formatCompactNumber(heroRes.hp_remaining)+" / "+formatCompactNumber(heroRes.hp_max):"Defeated @ "+formatDuration(heroRes.death_time_s);var portraitHtml=info.portrait?'<img class="mix-sim-hero-portrait" src="'+
escHtml(info.portrait)+'" alt="" loading="lazy">':'<span class="mix-sim-hero-portrait mix-sim-hero-portrait--fallback" aria-hidden="true">'+
escHtml(info.name.slice(0,2))+"</span>";var modeHtml=badge.modeLabel?'<span class="mix-sim-upgrade-badge mix-sim-upgrade-badge--mode" title="Mode">'+
escHtml(badge.modeLabel)+"</span>":"";var ultsCount=Number.isFinite(heroRes.ults_cast)?heroRes.ults_cast:0;return('<div class="mix-sim-hero-card'+
(alive?"":" is-defeated")+
(isPhantimal?" mix-sim-hero-card--phantimal":"")+'">'+'<div class="mix-sim-hero-head">'+
portraitHtml+'<div class="mix-sim-hero-meta">'+'<div class="mix-sim-hero-title-row">'+'<span class="mix-sim-hero-name">'+
escHtml(info.name)+"</span>"+'<span class="mix-sim-ult-pill" title="Ultimates cast">Ults: '+
escHtml(String(ultsCount))+"</span>"+"</div>"+'<div class="mix-sim-hero-badges">'+'<span class="mix-sim-upgrade-badge'+
(isPhantimal?" mix-sim-upgrade-badge--phantimal":"")+
(badge.isDefault?"":" is-non-default")+'">'+
escHtml(badge.combined)+"</span>"+
modeHtml+"</div>"+'<div class="mix-sim-hp-row">'+'<div class="mix-sim-hp-track" aria-hidden="true">'+'<div class="mix-sim-hp-fill'+
(alive?"":" is-empty")+'" style="width:'+
(alive?hpPct:0)+'%"></div>'+"</div>"+'<span class="mix-sim-hp-text'+
(alive?"":" is-defeated")+'">'+
escHtml(statusText)+"</span>"+"</div>"+"</div>"+"</div>"+'<div class="mix-sim-stats">'+
renderStatBar("DMG",heroRes.damage_dealt,maxValues.damageDealt,"mix-sim-bar-fill--dmg")+
renderStatBar("HEAL",heroRes.healing_done,maxValues.healingDone,"mix-sim-bar-fill--heal")+
renderStatBar("TANK",heroRes.damage_taken,maxValues.damageTaken,"mix-sim-bar-fill--tank")+"</div>"+"</div>");}
function renderSideColumn(side,sideResult,isWinner,maxValues,submittedSides){var sideLabel=side==="defense"?"Defense":"Attack";var bonusLabel=formatFactionBonusLabel(sideResult.faction_bonus);var artName=getArtifactDisplayName(sideResult.artifact);var heroes=Array.isArray(sideResult.heroes)?sideResult.heroes:[];var metaPills=[];if(artName){metaPills.push('<span class="mix-sim-meta-pill">'+escHtml(artName)+"</span>");}
if(bonusLabel){metaPills.push('<span class="mix-sim-meta-pill mix-sim-meta-pill--bonus">Faction '+
escHtml(bonusLabel)+"</span>");}
var rowsHtml=heroes.map(function(h){return renderHeroRow(side,h,maxValues,false,submittedSides);}).join("");if(sideResult.phantimal)rowsHtml+=renderHeroRow(side,sideResult.phantimal,maxValues,true);return('<div class="mix-sim-side-col mix-sim-side-col--'+
side+
(isWinner?" is-winner":"")+'">'+'<div class="mix-sim-side-head">'+'<div class="mix-sim-side-title-row">'+'<span class="mix-sim-side-title">'+
escHtml(sideLabel)+"</span>"+
(isWinner?'<span class="mix-sim-win-tag">Winner</span>':"")+'<span class="mix-sim-alive-count">'+
escHtml(String(sideResult.alive_count||0)+"/"+String(heroes.length)+" alive")+"</span>"+"</div>"+'<div class="mix-sim-side-totals">'+'<span>DMG '+
escHtml(formatCompactNumber(sideResult.total_damage))+"</span>"+'<span>HEAL '+
escHtml(formatCompactNumber(sideResult.total_healing))+"</span>"+
metaPills.join("")+"</div>"+"</div>"+'<div class="mix-sim-hero-list">'+
rowsHtml+"</div>"+"</div>");}
function renderEventsTimeline(events){var list=Array.isArray(events)?events:[];var itemsHtml=list.map(function(ev){var side=ev.side==="defense"?"defense":"attack";var typeKey=String(ev.type||"event").toLowerCase();var typeLabel=EVENT_TYPE_LABELS[typeKey]||typeKey;return('<li class="mix-sim-event mix-sim-event--'+
side+" mix-sim-event-type--"+
escHtml(typeKey)+'">'+'<span class="mix-sim-event-time">'+
escHtml(formatDuration(ev.time_s))+"</span>"+'<span class="mix-sim-event-type">'+
escHtml(typeLabel)+"</span>"+'<span class="mix-sim-event-side">'+
escHtml(side==="defense"?"DEF":"ATK")+"</span>"+'<span class="mix-sim-event-summary">'+
escHtml(ev.summary||"")+"</span>"+"</li>");}).join("");var body=list.length?'<ol class="mix-sim-event-list">'+itemsHtml+"</ol>":'<p class="mix-sim-events-empty">No key events recorded.</p>';return('<details class="mix-sim-events">'+'<summary class="mix-sim-events-summary">Key Events ('+
escHtml(String(list.length))+")</summary>"+
body+"</details>");}
function renderResultPanel(result,signature,options,submittedSides){var panel=getResultPanelEl();if(!panel||!result)return;if(result.valid===false||result.emptySide===true){renderErrorPanel(EMPTY_SIDE_ERROR_TEXT);return;}
if(!result.sides)return;lastSimResult=result;lastResultSignature=signature;lastSimError=null;var attack=result.sides.attack||{heroes:[],total_damage:0,total_healing:0,alive_count:0};var defense=result.sides.defense||{heroes:[],total_damage:0,total_healing:0,alive_count:0};var allHeroes=(attack.heroes||[]).concat(defense.heroes||[]);if(attack.phantimal)allHeroes.push(attack.phantimal);if(defense.phantimal)allHeroes.push(defense.phantimal);var maxValues={damageDealt:0,healingDone:0,damageTaken:0,};for(var i=0;i<allHeroes.length;i++){var h=allHeroes[i];if(h.damage_dealt>maxValues.damageDealt)maxValues.damageDealt=h.damage_dealt;if(h.healing_done>maxValues.healingDone)maxValues.healingDone=h.healing_done;if(h.damage_taken>maxValues.damageTaken)maxValues.damageTaken=h.damage_taken;}
var winner=result.winner==="attack"?"attack":"defense";var winnerLabel=winner==="attack"?"Attack Wins":"Defense Wins";var reasonLabel=result.reason==="timeout"?"90s Timeout":"Elimination";var durationLabel=formatDuration(result.duration_s);panel.classList.remove("hidden","is-stale","is-error");setResultsOpenClass(true);panel.innerHTML='<div class="mix-sim-header mix-sim-header--'+
winner+'">'+'<div class="mix-sim-winner-group">'+'<span class="mix-sim-winner-badge mix-sim-winner-badge--'+
winner+'">'+
escHtml(winnerLabel)+"</span>"+'<span class="mix-sim-reason-pill">'+
escHtml(reasonLabel)+"</span>"+'<span class="mix-sim-duration-pill">'+
escHtml(durationLabel)+"</span>"+"</div>"+'<button type="button" class="mix-sim-close-btn" id="mix-sim-close-btn" aria-label="Close simulation result">×</button>'+"</div>"+'<div class="mix-sim-stale-banner hidden" role="status">'+
escHtml(STALE_BANNER_TEXT)+"</div>"+'<div class="mix-sim-sides">'+
renderSideColumn("attack",attack,winner==="attack",maxValues,submittedSides)+
renderSideColumn("defense",defense,winner==="defense",maxValues,submittedSides)+"</div>"+
renderEventsTimeline(result.events)+'<p class="mix-sim-disclaimer">Fast PVP approximation · '+
(options?.mode==="seasonal"?"Season 8 · Equipment Level "+options.equipmentLevel+
(getMixMap()?.charmQuality?" · Charms: "+getMixMap().charmQuality(options.equipmentLevel):""):"Classic · Level 240 · Starter Story")+".</p>";bindCloseButton(panel);updateStaleState();}
function runSimulation(opts){var state=getState();var options=opts||{};if(!state||isSimulating)return Promise.resolve(null);if(!canSimulate(state.mixSides)){syncSimulateButton();return Promise.resolve(null);}
isSimulating=true;syncSimulateButton();var mixMap=getMixMap();var mapPreset=mixMap&&state.mixMapsData?mixMap.getMapById(state.mixMapsData,state.mixMapId):null;var arena=stateArenaOptions(state);var submittedSides=state.mixSides;var signature=computeBoardSignature(state.mixMapId,submittedSides,arena);var payload=buildSimInput(mapPreset,submittedSides,null,{options:arena});return requestCombat("/v1/simulate",payload,options).then(function(result){if(!result||result.valid===false||result.emptySide===true){renderErrorPanel(EMPTY_SIDE_ERROR_TEXT);}else{renderResultPanel(result,signature,arena,submittedSides);}
return result;}).catch(function(err){var msg=err&&err.message?err.message:"Failed to run combat simulation.";if(isNetworkError(err)){msg="Could not reach the combat simulator service. Please check your connection or local server.";}
renderErrorPanel(msg);return null;}).finally(function(){isSimulating=false;syncSimulateButton();});}
function init(){ensureSimulateButton();syncSimulateButton();if(!initProbePromise){initProbePromise=probeLocalSimulator();}
return initProbePromise;}
var api={DISABLED_TOOLTIP:DISABLED_TOOLTIP,countPlacedHeroes:countPlacedHeroes,canSimulate:canSimulate,buildSimInput:buildSimInput,resolveCombatHeroSlug:resolveCombatHeroSlug,stateArenaOptions:stateArenaOptions,computeBarWidthPct:computeBarWidthPct,formatCompactNumber:formatCompactNumber,formatDuration:formatDuration,formatFactionBonusLabel:formatFactionBonusLabel,computeBoardSignature:computeBoardSignature,isResultStale:isResultStale,probeLocalSimulator:probeLocalSimulator,getEndpointState:getEndpointState,resetEndpointState:resetEndpointState,ensureSessionToken:ensureSessionToken,init:init,syncSimulateButton:syncSimulateButton,handleBoardChange:handleBoardChange,runSimulation:runSimulation,requestSuggestion:requestSuggestion,clearResultPanel:clearResultPanel,renderResultPanel:renderResultPanel,renderErrorPanel:renderErrorPanel,};if(root){root.AFKJ=root.AFKJ||{};root.AFKJ.mixSimUi=api;}
if(typeof module!=="undefined"&&module.exports){module.exports=api;}})(typeof window!=="undefined"?window:null);(function(root){"use strict";const map=root?.AFKJ?.mixMap||require("./mix-map.js");const sim=root?.AFKJ?.mixSimUi||require("./mix-sim-ui.js");const heroPrefs=root?.AFKJ?.heroPrefs||require("./hero-prefs.js");const{PREFS_KEY,normalizePreference,isHeroConfigured,readRawPreferences,readPreferences,writePreferences,applyPreferencePatch,configureHero,resetHeroConfig,storedPlacementOverrides,}=heroPrefs;const DISABLED_TOOLTIP="Place 5 heroes on the opposing side to suggest a counter";const BATCH_SIZE=12;const MAX_ROUNDS=3;const DEFAULT_TIME_BUDGET_MS=5000;const CORE_ROLES=["tank","damage_dealer","support","specialist"];const PVP_TIERS=["C","B","A","A+","S","S+"];const DEFAULT_ASC_INDEX=map.ASCENSION_TIERS.findIndex((t)=>t.id===map.DEFAULT_ASCENSION);const DEFAULT_EX_INDEX=map.EX_TIERS.findIndex((t)=>t.id===map.DEFAULT_EX);function investmentScore(rawPrefs,slug){if(!rawPrefs||!Object.hasOwn(rawPrefs,slug))return 0;const raw=rawPrefs[slug];if(!isHeroConfigured(raw))return 0;const pref=normalizePreference(raw);if(pref.excluded)return 0;const ascIdx=map.ASCENSION_TIERS.findIndex((t)=>t.id===pref.ascension);const exIdx=map.EX_TIERS.findIndex((t)=>t.id===pref.exTier);const ascDelta=ascIdx>=0&&DEFAULT_ASC_INDEX>=0?ascIdx-DEFAULT_ASC_INDEX:0;const exDelta=exIdx>=0&&DEFAULT_EX_INDEX>=0?exIdx-DEFAULT_EX_INDEX:0;return ascDelta*2+exDelta;}
function canSuggest(mixSides,playerSide){return map.isValidSide(playerSide)&&sim.countPlacedHeroes(mixSides,map.oppositeSide(playerSide))===map.MIX_MAX_PER_SIDE;}
function lockedSlugs(mixSides,playerSide){const slugs=map.getSideSlugs(mixSides,playerSide);return slugs.length<map.MIX_MAX_PER_SIDE?slugs:[];}
function rankCounterCandidates(heroes,mixSides,playerSide,mixSynergyIndex,excludeSlugs=[],rawPrefs=null){const locked=new Set(lockedSlugs(mixSides,playerSide));const excluded=new Set([...locked,...excludeSlugs]);const opposing=new Set(map.getSideSlugs(mixSides,map.oppositeSide(playerSide)));const counts=map.computeEnemyCounterCounts(mixSides,playerSide,mixSynergyIndex?.suggestedCounters);const pairs=mixSynergyIndex?.byReceiver;const rankTier=root?.AFKJ?.tiers?.prydwenTierRank||((tier)=>PVP_TIERS.indexOf(tier));const pvpTier=(hero)=>rankTier(hero.prydwenTiers?.pvp);const roster=new Map(heroes.filter((hero)=>hero.slug).map((hero)=>[hero.slug,hero]));const compareEntry=(a,b)=>b.counterScore-a.counterScore||Number(b.isMirror)-Number(a.isMirror)||b.investment-a.investment||pvpTier(b.hero)-pvpTier(a.hero)||b.synergy-a.synergy||a.hero.slug.localeCompare(b.hero.slug);const ranked=[...roster.values()].filter((hero)=>!excluded.has(hero.slug)).map((hero)=>({hero,counterScore:counts[hero.slug]||0,isMirror:opposing.has(hero.slug),investment:investmentScore(rawPrefs,hero.slug),synergy:[...locked].reduce((sum,slug)=>sum+
(pairs?.[slug]?.[hero.slug]||0)+(pairs?.[hero.slug]?.[slug]||0),0),})).sort(compareEntry);const counters=ranked.filter((candidate)=>candidate.counterScore>0);const priority=ranked.filter((candidate)=>!candidate.counterScore&&(candidate.isMirror||candidate.investment>0));const fallback=ranked.filter((candidate)=>!candidate.counterScore&&!candidate.isMirror&&candidate.investment<=0).sort((a,b)=>pvpTier(b.hero)-pvpTier(a.hero)||b.synergy-a.synergy||a.hero.slug.localeCompare(b.hero.slug));const covered=new Set([...locked,...excludeSlugs].map((slug)=>roster.get(slug)?.roleCategory));counters.forEach(({hero})=>covered.add(hero.roleCategory));priority.forEach(({hero})=>covered.add(hero.roleCategory));const rolePicks=CORE_ROLES.filter((role)=>!covered.has(role)).map((role)=>fallback.find(({hero})=>hero.roleCategory===role)).filter(Boolean);const leadCount=counters.length+priority.length;const open=BATCH_SIZE-(leadCount%BATCH_SIZE);const reserved=rolePicks.slice(0,open).sort((a,b)=>fallback.indexOf(a)-fallback.indexOf(b));return[...counters,...priority,...reserved,...fallback.filter((candidate)=>!reserved.includes(candidate))];}
function eligibleCandidates(batch,prefs,round,getHeroModes=()=>[]){return batch.flatMap(({hero,counterScore})=>{const choice=normalizePreference(prefs[hero.slug]);if(choice.excluded)return[];return[{slug:sim.resolveCombatHeroSlug(hero.slug),ascension:choice.ascension,exTier:choice.exTier,mode:map.getDefaultModeId(getHeroModes(hero.slug)),counterScore,round,}];});}
function buildSuggestInput(mapPreset,mixSides,playerSide,options,candidates,unlock,skipPriorRounds=false){const input=sim.buildSimInput(mapPreset,mixSides,null,{options});const player=input[playerSide];return{mapPreset:input.mapPreset,playerSide,opposingSide:input[map.oppositeSide(playerSide)],lockedHeroes:!unlock&&player.heroes.length<map.MIX_MAX_PER_SIDE?player.heroes:[],candidates,currentArtifact:player.artifact,phantimal:player.phantimal,options:input.options,timeBudgetMs:DEFAULT_TIME_BUDGET_MS,skipPriorRounds:Boolean(skipPriorRounds),};}
function resolveWinningBoard(mixSides,playerSide,mapPreset,mode,winningSide,heroBySlug,getHeroModes=()=>[],phantimals=[]){if(!map.isValidSide(playerSide)||!Array.isArray(winningSide?.heroes)||!winningSide.heroes.length||winningSide.heroes.length>map.MIX_MAX_PER_SIDE)return null;const validTiles=new Set(map.getDeployableTiles(mapPreset,playerSide).map(({q,r})=>map.tileKey(q,r)));const siteSlugs=new Map(Object.keys(heroBySlug).map((slug)=>[sim.resolveCombatHeroSlug(slug),slug]));const placements={};const supplementals=[];const usedSlugs=new Set();const occupied=new Set();for(const hero of winningSide.heroes){const slug=Object.hasOwn(heroBySlug,hero?.slug)?hero.slug:siteSlugs.get(hero?.slug);const key=hero?.tileKey;if(!slug||usedSlugs.has(slug)||!validTiles.has(key)||occupied.has(key))return null;usedSlugs.add(slug);occupied.add(key);placements[key]=map.createDefaultPlacement(slug,{ascension:map.getAscensionTier(hero.ascension).id,ex:map.getExTier(hero.exTier).id,mode:hero.mode??map.getDefaultModeId(getHeroModes(slug)),});const kinds=new Set(map.supplementalKinds(slug));if(hero.supplementalTiles!=null&&!Array.isArray(hero.supplementalTiles))return null;for(const extra of hero.supplementalTiles||[]){if(!kinds.delete(extra?.kind)||!validTiles.has(extra?.tileKey)||occupied.has(extra.tileKey))return null;occupied.add(extra.tileKey);supplementals.push({owner:slug,kind:extra.kind,tileKey:extra.tileKey});}}
const arena=map.normalizeArenaMode(mode);const original=mixSides[playerSide];const selected=map.setSideArtifact(mixSides,playerSide,winningSide.artifact,arena)[playerSide];const artifactField=arena==="seasonal"?"seasonalArtifactId":"starterArtifactId";if(!winningSide.artifact||selected[artifactField]!==winningSide.artifact)return null;const updated={...original,[artifactField]:selected[artifactField],placements,supplementals};if(arena==="seasonal"&&winningSide.phantimal){const{id,tileKey,subTileKey}=winningSide.phantimal;const definition=phantimals.find((pet)=>pet.id===id);if(!definition||!validTiles.has(tileKey)||occupied.has(tileKey))return null;const subId=definition.supplemental?.id;if(subTileKey&&(!subId||subTileKey===tileKey||!validTiles.has(subTileKey)||occupied.has(subTileKey)))return null;updated.phantimal={id,tileKey};updated.phantimalSub=subTileKey?{id:subId,tileKey:subTileKey}:null;updated.phantimalActive=true;}
return{...mixSides,[playerSide]:updated,};}
function boardKey(state){return state.mixPlayerSide+":"+
sim.computeBoardSignature(state.mixMapId,state.mixSides,sim.stateArenaOptions(state));}
let active=null;let info=null;let anchor=null;let button=null;let viewObserver=null;let preferences;let applySuggestedSideFn=null;const state=()=>root?.AFKJ?.state;const escape=(value)=>root.AFKJ.utils.escapeHtml(String(value));function storage(){try{return root.localStorage;}catch(_error){return null;}}
function current(session){const s=state();return active===session&&!s.dom.mixView?.classList.contains("hidden")&&boardKey(s)===session.key;}
function close(restoreFocus=false){const previous=active;active=null;info=null;previous?.controller?.abort();if(previous){root.removeEventListener("resize",fitDialog);root.removeEventListener("scroll",fitDialog);}
if(anchor)anchor.replaceChildren();button?.setAttribute("aria-expanded","false");if(restoreFocus&&!button?.disabled)button?.focus();}
function syncButton(){const s=state();const host=s?.dom.mixMapActionsLeft;if(!host)return;const existing=host.querySelector("#mix-suggest-btn");if(existing!==button||!button){button=existing||document.createElement("button");button.type="button";button.id="mix-suggest-btn";button.className="mix-simulate-btn mix-suggest-btn";button.textContent="Suggest";button.setAttribute("aria-haspopup","dialog");button.setAttribute("aria-expanded","false");button.addEventListener("click",open);if(!existing){const simulate=host.querySelector("#mix-simulate-btn");host.insertBefore(button,simulate?simulate.nextSibling:host.firstChild);}}
button.disabled=!canSuggest(s.mixSides,s.mixPlayerSide);button.title=button.disabled?DISABLED_TOOLTIP:"Find a counter team for the opposing formation";button.setAttribute("aria-label",button.disabled?DISABLED_TOOLTIP:"Suggest a counter team");if(!viewObserver&&s.dom.mixView){viewObserver=new MutationObserver(handleBoardChange);viewObserver.observe(s.dom.mixView,{attributes:true,attributeFilter:["class"]});}}
function handleBoardChange(){syncButton();const s=state();if((active&&!current(active))||(info&&(s.dom.mixView?.classList.contains("hidden")||info!==boardKey(s))))close();}
function init(options={}){if(typeof options.applySuggestedSide==="function"){applySuggestedSideFn=options.applySuggestedSide;}
if(typeof options.onBoardChange==="function"){options.onBoardChange(handleBoardChange);}
handleBoardChange();}
function ensureAnchor(){const frame=state().dom.mixMapContainer?.parentElement;if(!frame)return null;if(!anchor||anchor.parentElement!==frame.parentElement){anchor=document.createElement("div");anchor.className="mix-suggest-anchor";frame.before(anchor);}
return anchor;}
function rankForSession(session){const s=state();return rankCounterCandidates(s.heroes,session.unlock?{...s.mixSides,[s.mixPlayerSide]:{placements:{}}}:s.mixSides,s.mixPlayerSide,s.mixSynergyIndex,[],readRawPreferences(storage()));}
function open(){const s=state();if(!canSuggest(s.mixSides,s.mixPlayerSide)||!ensureAnchor())return;if(active){close(true);return;}
preferences=readPreferences(storage());info=null;active={key:boardKey(s),round:1,unlock:false,retained:[],skipPriorRounds:false,teamsTested:0,simulationsRun:0,error:"",controller:null,};active.ranked=rankForSession(active);root.addEventListener("resize",fitDialog);root.addEventListener("scroll",fitDialog,{passive:true});render(active);anchor.querySelector("h3").focus();}
function rows(session){const offset=(session.round-1)*BATCH_SIZE;return session.ranked.slice(offset,offset+BATCH_SIZE);}
function newCandidates(session){const targetingData=state()?.mixTargetingData;return eligibleCandidates(rows(session),preferences,session.round,(slug)=>map.getHeroModes(targetingData,slug));}
function optionsHtml(tiers,selected,placeholder=""){return(placeholder?`<option value="" selected disabled>${placeholder}</option>`:"")+
tiers.map(({id,label})=>`<option value="${id}"${id === selected ? " selected" : ""}>${label}</option>`).join("");}
function tierSelectHtml(attrs,tiers,selected,placeholder){return`<span class="mix-chevron-select">
      <select class="mix-select" ${attrs}>${optionsHtml(tiers, selected, placeholder)}</select>
      <span class="mix-picker-chevron" aria-hidden="true"></span>
    </span>`;}
function rowHtml({hero}){const pref=normalizePreference(preferences[hero.slug]);const utils=root.AFKJ.utils;const portrait=utils.characterPortraitPath(hero);const name=escape(hero.name||hero.slug);return`<li class="mix-suggest-row${pref.excluded ? " is-excluded" : ""}" data-suggest-slug="${escape(hero.slug)}">
      <span class="mix-suggest-hero">${portrait ? `<img src="${escape(utils.assetUrl(portrait))}"alt=""loading="lazy">` : ""}
        <span class="mix-suggest-name" title="${name}">${name}</span>
      </span>
      ${tierSelectHtml(`data-pref="ascension"aria-label="${name} ascension"title="Ascension"`, map.ASCENSION_TIERS, pref.ascension)}
      ${tierSelectHtml(`data-pref="exTier"aria-label="${name} EX"title="EX"`, map.EX_TIERS, pref.exTier)}
      <label class="mix-suggest-exclude"><input type="checkbox" data-pref="excluded" aria-label="Exclude ${name}"
        ${pref.excluded ? "checked" : ""}> Exclude</label>
    </li>`;}
function syncValidation(session){const eligible=newCandidates(session).length>0;anchor.querySelector("[data-suggest-run]").disabled=!eligible||!!session.controller;anchor.querySelector(".mix-suggest-validation").textContent=eligible?"":"Include at least one candidate to search.";}
function fitDialog(){const dialog=anchor?.querySelector(".mix-suggest-dialog");if(!dialog)return;const top=Math.max(0,anchor.getBoundingClientRect().top);const workspace=anchor.closest(".mix-map-workspace");const width=(workspace||anchor).getBoundingClientRect().width;dialog.style.setProperty("--mix-suggest-inline-size",`${width}px`);dialog.style.setProperty("--mix-suggest-available",`${Math.max(144, root.innerHeight - top - 12)}px`);}
function render(session){const busy=!!session.controller;const lockCount=lockedSlugs(state().mixSides,state().mixPlayerSide).length;const extraMessage=session.round>1?`<p class="mix-suggest-notice">No winning counter found in Round ${session.round - 1} — configure additional candidates to expand the search.
        ${session.retained.length} from previous ${session.round === 2 ? "round" : "rounds"} kept.</p>`:"";const lockNotice=lockCount&&session.round===1?`<label class="mix-suggest-notice"><input type="checkbox" data-suggest-unlock ${session.unlock ? "checked" : ""}>
        Unlock ${lockCount} placed ${lockCount === 1 ? "hero" : "heroes"} to search a new team</label>`:(lockCount&&!session.unlock?`<p class="mix-suggest-notice">${lockCount} placed ${lockCount === 1 ? "hero stays" : "heroes stay"} locked.</p>`:"");anchor.innerHTML=`<section class="mix-suggest-dialog" role="dialog" aria-labelledby="mix-suggest-title">
      <header class="mix-suggest-header">
        <h3 id="mix-suggest-title" tabindex="-1">Suggest a counter · Round ${session.round}</h3>
        <button type="button" class="mix-sim-close-btn" data-suggest-close aria-label="Close suggestions">×</button>
      </header>
      <div class="mix-suggest-scroll">
        ${extraMessage}
        <fieldset class="mix-suggest-settings" ${busy ? "disabled inert" : ""}>
          ${lockNotice}
          <div class="mix-suggest-row mix-suggest-bulk">
            <strong>Apply to all</strong>
            ${tierSelectHtml('data-bulk="ascension" aria-label="Apply ascension to all candidates"', map.ASCENSION_TIERS, null, "Ascension")}
            ${tierSelectHtml('data-bulk="exTier" aria-label="Apply EX to all candidates"', map.EX_TIERS, null, "EX")}
          </div>
          <ul class="mix-suggest-rows">${rows(session).map(rowHtml).join("")}</ul>
        </fieldset>
      </div>
      <footer class="mix-suggest-footer">
        <span class="mix-suggest-validation" role="status"></span>
        ${session.error ? `<span class="mix-suggest-error"role="alert">${escape(session.error)}</span>` : ""}
        <div class="mix-suggest-actions">
          <button type="button" class="mix-simulate-btn" data-suggest-run>Suggest</button>
        </div>
      </footer>
      ${busy ? `<div class="mix-suggest-progress"><span class="mix-suggest-spinner"aria-hidden="true"></span><span role="status">Searching for a winning counter…</span><button type="button"class="mix-map-action-btn"data-suggest-cancel>Cancel</button></div>` : ""}
    </section>`;button.setAttribute("aria-expanded","true");fitDialog();const dialog=anchor.firstElementChild;dialog.querySelector("[data-suggest-close]").addEventListener("click",()=>close(true));dialog.querySelector("[data-suggest-cancel]")?.addEventListener("click",()=>close(true));dialog.querySelector("[data-suggest-run]").addEventListener("click",()=>submit(session));dialog.addEventListener("change",(event)=>updateChoice(session,event.target));dialog.addEventListener("keydown",(event)=>{if(event.key!=="Escape")return;event.stopPropagation();close(true);});syncValidation(session);}
function updateChoice(session,target){if(!current(session)||session.controller)return;if(target.hasAttribute("data-suggest-unlock")){session.unlock=target.checked;session.ranked=rankForSession(session);render(session);anchor.querySelector("[data-suggest-unlock]").focus();return;}
const{bulk,pref}=target.dataset;const rawPrefs=readRawPreferences(storage());if(bulk){for(const{hero}of rows(session)){const next=applyPreferencePatch(rawPrefs,hero.slug,{configured:true,[bulk]:target.value});preferences[hero.slug]=normalizePreference(next);}
anchor.querySelectorAll(`[data-pref="${bulk}"]`).forEach((select)=>{select.value=target.value;});target.selectedIndex=0;}else if(pref){const row=target.closest("[data-suggest-slug]");const slug=row.dataset.suggestSlug;const patch=pref==="excluded"?{excluded:target.checked}:{configured:true,[pref]:target.value};preferences[slug]=normalizePreference(applyPreferencePatch(rawPrefs,slug,patch));if(pref==="excluded")row.classList.toggle("is-excluded",target.checked);}else{return;}
writePreferences(storage(),rawPrefs);syncValidation(session);}
function showNoMatch(key){close(true);info=key;anchor.innerHTML=`<div class="mix-suggest-info">
      <span role="status">No suitable combination found</span>
      <button type="button" class="mix-sim-close-btn" aria-label="Dismiss suggestion message">×</button>
    </div>`;anchor.querySelector("button").addEventListener("click",()=>close(true));}
async function submit(session){if(!current(session)||session.controller)return;const candidates=newCandidates(session);if(!candidates.length)return;const s=state();const mapPreset=map.getMapById(s.mixMapsData,s.mixMapId);const payload=buildSuggestInput(mapPreset,s.mixSides,s.mixPlayerSide,sim.stateArenaOptions(s),[...session.retained,...candidates],session.unlock,session.skipPriorRounds);const controller=new AbortController();session.controller=controller;session.error="";render(session);anchor.querySelector("[data-suggest-cancel]").focus();try{const result=await sim.requestSuggestion(payload,{signal:controller.signal,isCurrent:()=>current(session),});if(!current(session)||controller.signal.aborted)return;const roundTeams=Number(result?.stats?.combinationsTried)||0;const roundSims=Number(result?.stats?.simulationsRun)||0;session.teamsTested=(session.teamsTested||0)+roundTeams;session.simulationsRun=(session.simulationsRun||0)+roundSims;if(result?.found===true){const totals={combinationsTried:session.teamsTested,simulationsRun:session.simulationsRun,};if(result.simulation?.winner!==payload.playerSide||result.simulation.valid===false||!result.simulation.sides?.attack||!result.simulation.sides?.defense||result.simulation.emptySide||typeof applySuggestedSideFn!=="function"||!applySuggestedSideFn(payload.playerSide,result.winningSide,result.simulation,resolveWinningBoard,totals)){throw new Error("The simulator returned an invalid counter team.");}
close(true);return;}
if(result?.found!==false)throw new Error("The simulator returned an invalid suggestion response.");if(session.round<MAX_ROUNDS&&session.ranked.length>session.round*BATCH_SIZE){session.retained=[...session.retained,...candidates];session.skipPriorRounds=result.stats?.exhausted===true;session.round+=1;session.controller=null;render(session);anchor.querySelector("h3").focus();}else{showNoMatch(session.key);}}catch(error){if(!current(session)||controller.signal.aborted||error.name==="AbortError")return;session.controller=null;session.error=error.message||"Could not search for a counter team.";render(session);anchor.querySelector("[data-suggest-run]").focus();}}
const api={PREFS_KEY,DISABLED_TOOLTIP,MAX_ROUNDS,DEFAULT_TIME_BUDGET_MS,canSuggest,rankCounterCandidates,isHeroConfigured,readRawPreferences,readPreferences,writePreferences,configureHero,resetHeroConfig,storedPlacementOverrides,eligibleCandidates,buildSuggestInput,resolveWinningBoard,handleBoardChange,init,};if(root)root.AFKJ.mixSuggestUi=api;if(typeof module!=="undefined"&&module.exports)module.exports=api;})(typeof window!=="undefined"?window:null);(function(root){"use strict";const mixMap=root?.AFKJ?.mixMap||require("./mix-map.js");const heroPrefs=root?.AFKJ?.heroPrefs||require("./hero-prefs.js");let interactionsBound=false;let dragState=null;let lastHeroTap=null;function getStorage(){try{return root?root.localStorage:null;}catch(_error){return null;}}
function compareHeroesByName(a,b){const an=String(a?.name||a?.slug||"");const bn=String(b?.name||b?.slug||"");return an.localeCompare(bn);}
const STAR_POINTS="12,1.8 14.95,8.05 21.8,8.95 16.8,13.7 18.05,20.5 12,17.2 5.95,20.5 7.2,13.7 2.2,8.95 9.05,8.05";function getExStarSpec(exTier){const id=mixMap.getExTier(exTier).id;switch(id){case"0":return{count:1,variant:"white"};case"5":return{count:2,variant:"white"};case"10":return{count:3,variant:"white"};case"15":return{count:4,variant:"white"};case"20":return{count:5,variant:"white"};case"25":return{count:6,variant:"white"};case"r1":return{count:6,variant:"pink"};case"r2":return{count:6,variant:"gold"};case"r3":return{count:6,variant:"purple"};case"r4":return{count:6,variant:"crystal"};default:return{count:0,variant:null};}}
function renderExStarsHtml(exTier){const spec=getExStarSpec(exTier);if(spec.count<=0){return'<div class="heroes-ex-stars" data-ex-stars aria-hidden="true"></div>';}
let stars="";for(let i=0;i<spec.count;i++){stars+='<svg class="heroes-ex-star" viewBox="0 0 24 24" focusable="false">'+'<polygon points="'+STAR_POINTS+'" />'+"</svg>";}
return('<div class="heroes-ex-stars heroes-ex-stars--'+
escape(spec.variant)+'" data-ex-stars aria-hidden="true">'+
stars+"</div>");}
function partitionHeroes(heroes,rawPrefs){const prefs=rawPrefs&&typeof rawPrefs==="object"?rawPrefs:{};const configured=[];const unconfigured=[];const list=Array.isArray(heroes)?heroes.slice().sort(compareHeroesByName):[];for(let i=0;i<list.length;i++){const hero=list[i];if(hero&&hero.slug&&Object.hasOwn(prefs,hero.slug)&&heroPrefs.isHeroConfigured(prefs[hero.slug])){configured.push(hero);}else{unconfigured.push(hero);}}
configured.sort(function(a,b){const pa=prefs[a.slug];const pb=prefs[b.slug];const ascDiff=mixMap.getAscensionRank(pb?.ascension)-mixMap.getAscensionRank(pa?.ascension);if(ascDiff!==0)return ascDiff;const exDiff=mixMap.getExRank(pb?.exTier)-mixMap.getExRank(pa?.exTier);if(exDiff!==0)return exDiff;return compareHeroesByName(a,b);});return{configured:configured,unconfigured:unconfigured};}
function escape(value){return root.AFKJ.utils.escapeHtml(String(value));}
function buildTierSelectHtml(slug,heroName,field,tiers,selectedId,label){const options=tiers.map(function(tier){const selected=tier.id===selectedId?" selected":"";return('<option value="'+
escape(tier.id)+'" title="'+
escape(tier.label)+'"'+
selected+">"+
escape(tier.short)+"</option>");}).join("");const activeTier=tiers.find(function(t){return t.id===selectedId;})||tiers[0];const title=label+": "+(activeTier?activeTier.label:"");return('<span class="mix-chevron-select heroes-tier-select-wrap">'+'<select class="mix-select heroes-tier-select" data-hero-field="'+
escape(field)+'" data-slug="'+
escape(slug)+'" aria-label="'+
escape(heroName+" "+label)+'" title="'+
escape(title)+'">'+
options+"</select>"+'<span class="mix-picker-chevron" aria-hidden="true"></span>'+"</span>");}
function buildConfiguredChromeHtml(hero,rawEntry){const ascId=mixMap.getAscensionTier(rawEntry?.ascension).id;const exId=mixMap.getExTier(rawEntry?.exTier).id;const heroName=hero.name||hero.slug;return(renderExStarsHtml(exId)+'<div class="heroes-card-controls">'+
buildTierSelectHtml(hero.slug,heroName,"ascension",mixMap.ASCENSION_TIERS,ascId,"Ascension")+
buildTierSelectHtml(hero.slug,heroName,"exTier",mixMap.EX_TIERS,exId,"EX")+"</div>");}
function toggleHeroZone(slug,zone){if(!slug)return;if(zone==="unconfigured"){heroPrefs.configureHero(getStorage(),slug);}else if(zone==="configured"){heroPrefs.resetHeroConfig(getStorage(),slug);}
renderHeroes();}
function doubleTapThresholdMs(){return root?.AFKJ?.config?.MIX_SLOT_DOUBLE_TAP_MS||400;}
function getParagonVariant(ascension){const id=mixMap.getAscensionTier(ascension).id;switch(id){case"paragon_1":return"pink";case"paragon_2":return"gold";case"paragon_3":return"purple";case"paragon_4":return"crystal";default:return null;}}
function paragonCardClass(ascension){const variant=getParagonVariant(ascension);return variant?" heroes-card--paragon-"+variant:"";}
function updateCardParagonBorder(card,ascension){if(!card)return;card.classList.remove("heroes-card--paragon-pink","heroes-card--paragon-gold","heroes-card--paragon-purple","heroes-card--paragon-crystal");const variant=getParagonVariant(ascension);if(variant){card.classList.add("heroes-card--paragon-"+variant);}}
function renderHeroes(){const state=root.AFKJ.state;const dom=state.dom;const grid=root.AFKJ.views.grid;if(!dom.heroesConfiguredGrid||!dom.heroesUnconfiguredGrid){return;}
const rawPrefs=heroPrefs.readRawPreferences(getStorage());const filtered=root.AFKJ.utils.filteredHeroes();const parts=partitionHeroes(filtered,rawPrefs);dom.heroesConfiguredGrid.innerHTML=parts.configured.map(function(h){const entry=rawPrefs[h.slug];return grid.buildHeroCardHtml(h,{draggable:true,extraClass:paragonCardClass(entry?.ascension),chromeHtml:buildConfiguredChromeHtml(h,entry),});}).join("");dom.heroesUnconfiguredGrid.innerHTML=parts.unconfigured.map(function(h){return grid.buildHeroCardHtml(h,{draggable:true,});}).join("");if(dom.heroesConfiguredCount){dom.heroesConfiguredCount.textContent="("+parts.configured.length+")";}
if(dom.heroesUnconfiguredCount){dom.heroesUnconfiguredCount.textContent="("+parts.unconfigured.length+")";}
if(dom.heroesConfiguredEmpty){dom.heroesConfiguredEmpty.classList.toggle("hidden",parts.configured.length>0);}
if(dom.heroesUnconfiguredEmpty){dom.heroesUnconfiguredEmpty.classList.toggle("hidden",parts.unconfigured.length>0);}
grid.scheduleFitHeroCardNames();}
function clearDropTargets(){const view=root?.AFKJ?.state?.dom?.heroesView;if(!view)return;view.querySelectorAll(".is-drop-target").forEach(function(el){el.classList.remove("is-drop-target");});view.querySelectorAll(".is-dragging").forEach(function(el){el.classList.remove("is-dragging");});}
function updateSelectTitle(select){const field=select.dataset.heroField;const label=field==="ascension"?"Ascension":"EX";const tiers=field==="ascension"?mixMap.ASCENSION_TIERS:mixMap.EX_TIERS;const active=tiers.find(function(t){return t.id===select.value;});if(active){select.title=label+": "+active.label;}}
function initHeroesInteractions(){const dom=root.AFKJ.state.dom;const view=dom.heroesView;if(!view||interactionsBound){return;}
interactionsBound=true;view.addEventListener("change",function(e){const select=e.target.closest("select[data-hero-field]");if(!select)return;const slug=select.dataset.slug;const field=select.dataset.heroField;if(!slug||(field!=="ascension"&&field!=="exTier"))return;const patch={};patch[field]=select.value;heroPrefs.configureHero(getStorage(),slug,patch);updateSelectTitle(select);if(field==="exTier"){const wrapper=select.closest(".hero-card-wrapper");const existingStars=wrapper&&wrapper.querySelector("[data-ex-stars]");if(existingStars){existingStars.outerHTML=renderExStarsHtml(select.value);}}else if(field==="ascension"){const wrapper=select.closest(".hero-card-wrapper");updateCardParagonBorder(wrapper&&wrapper.querySelector(".hero-card"),select.value);}});view.addEventListener("dblclick",function(e){if(e.target.closest("select, button"))return;const card=e.target.closest(".hero-card");const zoneEl=card&&card.closest("[data-heroes-zone]");if(!card||!zoneEl||!card.dataset.slug)return;e.preventDefault();e.stopPropagation();lastHeroTap=null;toggleHeroZone(card.dataset.slug,zoneEl.dataset.heroesZone);});view.addEventListener("pointerup",function(e){if(e.pointerType!=="touch")return;if(e.target.closest("select, button"))return;const card=e.target.closest(".hero-card");const zoneEl=card&&card.closest("[data-heroes-zone]");if(!card||!zoneEl||!card.dataset.slug)return;const now=Date.now();const slug=card.dataset.slug;const zone=zoneEl.dataset.heroesZone;if(lastHeroTap&&lastHeroTap.slug===slug&&lastHeroTap.zone===zone&&now-lastHeroTap.time<=doubleTapThresholdMs()){lastHeroTap=null;e.preventDefault();toggleHeroZone(slug,zone);}else{lastHeroTap={slug:slug,zone:zone,time:now};}});view.addEventListener("keydown",function(e){if(e.key!=="Enter"&&e.key!==" ")return;if(e.target.closest("select, button"))return;const card=e.target.closest(".hero-card");if(!card||!card.dataset.slug)return;const zoneEl=card.closest("[data-heroes-zone]");if(!zoneEl)return;e.preventDefault();e.stopPropagation();toggleHeroZone(card.dataset.slug,zoneEl.dataset.heroesZone);});view.addEventListener("dragstart",function(e){if(e.target.closest("select, button")){e.preventDefault();return;}
const card=e.target.closest(".hero-card");const zoneEl=card&&card.closest("[data-heroes-zone]");if(!card||!zoneEl||!card.dataset.slug)return;dragState={slug:card.dataset.slug,sourceZone:zoneEl.dataset.heroesZone,};if(e.dataTransfer){e.dataTransfer.effectAllowed="move";e.dataTransfer.setData("text/plain",card.dataset.slug);if(typeof e.dataTransfer.setDragImage==="function"){const rect=card.getBoundingClientRect();const offsetX=e.clientX?Math.max(0,Math.min(rect.width,e.clientX-rect.left)):rect.width/2;const offsetY=e.clientY?Math.max(0,Math.min(rect.height,e.clientY-rect.top)):rect.height/2;e.dataTransfer.setDragImage(card,offsetX,offsetY);}}
const wrapper=card.closest(".hero-card-wrapper")||card;wrapper.classList.add("is-dragging");});view.addEventListener("dragover",function(e){if(!dragState)return;const zoneEl=e.target.closest("[data-heroes-zone]");if(!zoneEl||zoneEl.dataset.heroesZone===dragState.sourceZone){return;}
e.preventDefault();if(e.dataTransfer){e.dataTransfer.dropEffect="move";}
zoneEl.classList.add("is-drop-target");});view.addEventListener("dragleave",function(e){const zoneEl=e.target.closest("[data-heroes-zone]");if(!zoneEl)return;const rect=zoneEl.getBoundingClientRect();if(e.clientX<rect.left||e.clientX>=rect.right||e.clientY<rect.top||e.clientY>=rect.bottom){zoneEl.classList.remove("is-drop-target");}});view.addEventListener("drop",function(e){if(!dragState)return;const zoneEl=e.target.closest("[data-heroes-zone]");if(!zoneEl)return;const targetZone=zoneEl.dataset.heroesZone;const{slug,sourceZone}=dragState;clearDropTargets();dragState=null;if(targetZone===sourceZone||!slug)return;e.preventDefault();if(targetZone==="configured"){heroPrefs.configureHero(getStorage(),slug);}else{heroPrefs.resetHeroConfig(getStorage(),slug);}
renderHeroes();});view.addEventListener("dragend",function(){dragState=null;clearDropTargets();});}
const api={getExStarSpec:getExStarSpec,getParagonVariant:getParagonVariant,partitionHeroes:partitionHeroes,renderHeroes:renderHeroes,initHeroesInteractions:initHeroesInteractions,};if(root){root.AFKJ.views.heroes=api;}
if(typeof module!=="undefined"&&module.exports){module.exports=api;}})(typeof window!=="undefined"?window:null);window.AFKJ=window.AFKJ||{};(function(){const utils=window.AFKJ.utils;const config=window.AFKJ.config;const chips=window.AFKJ.chips;const tiers=window.AFKJ.tiers;const mixMap=window.AFKJ.mixMap;const mixTargeting=window.AFKJ.mixTargeting;const gridView=window.AFKJ.views.grid;const escapeHtml=utils.escapeHtml.bind(utils);const MIX_SLOT_COUNT=mixMap?mixMap.MIX_MAX_PER_SIDE:5;const MIX_CORE_ROLES=["tank","damage_dealer","support","specialist"];const MIX_CROWN_BODY="M3.5 17.5 L2 10.5 Q1.5 7.5 3.5 10 Q6.5 13.5 9 11"+" Q12 4 15 11 Q17.5 13.5 20.5 10 Q22.5 7.5 22 10.5 L20.5 17.5Z";const MIX_CROWN_BAND='x="3.5" y="19" width="17" height="3" rx="1.2"';const MIX_CROWN_SVG='<svg class="hero-card-crown" viewBox="0 0 24 24" aria-hidden="true">'+'<path fill="#d4a017" d="'+MIX_CROWN_BODY+'"/>'+'<rect fill="#d4a017" '+MIX_CROWN_BAND+'/>'+'</svg>';const MIX_CONTEXT_ICONS={mark:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" '+'stroke-width="1.8"><path d="'+MIX_CROWN_BODY+'"/>'+'<rect '+MIX_CROWN_BAND+'/></svg>',unmark:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" '+'stroke-width="1.8"><path d="'+MIX_CROWN_BODY+'"/>'+'<rect '+MIX_CROWN_BAND+'/>'+'<path d="M4 4l16 16"/></svg>',highlight:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" '+'stroke-width="2"><path d="M12 3l2.4 7.4H22l-6 4.6 2.3 7 L12 17.4 '+'5.7 22l2.3-7-6-4.6h7.6z"/></svg>',replace:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" '+'stroke-width="2"><path d="M16 3h5v5M4 21 20.5 4.5M21 16v5h-5'+'M4 21 3 16"/></svg>',remove:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" '+'stroke-width="2"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/></svg>',view:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" '+'stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>'+'<circle cx="12" cy="12" r="3"/></svg>',add:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" '+'stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>',};const MIX_TOUCH_DEVICE=window.matchMedia("(hover: none) and (pointer: coarse)");let mixHighlightMap={};let mixHighlightSource=null;let mixHighlightSourceSide=null;let mixGridOrder=[];let mixGridFadeTimer=null;let mixPointerDrag=null;let mixHexDragGhostEl=null;let mixFeedbackTimer=null;let mixContextMenuEl=null;let mixContextSide=null;let mixContextTileKey=null;let mixContextMoveKey=null;let mixMoveSelection=null;let mixContextGridSlug=null;let mixArtifactMenuEl=null;let mixArtifactMenuSide=null;let mixArtifactMenuAnchor=null;let mixSuppressNextDocClick=false;let mixSlotLastTap=null;const mixMarkedBySide={attack:new Set(),defense:new Set()};const mixContextMenuExtensions=[];const mixContextListeners={open:[],change:[],close:[]};const mixBoardChangeListeners=[];function emitContextOpen(side,tileKey,placement){mixContextListeners.open.forEach(function(fn){try{fn(side,tileKey,placement);}catch(err){}});}
function emitContextChange(side,tileKey,placement){mixContextListeners.change.forEach(function(fn){try{fn(side,tileKey,placement);}catch(err){}});}
function emitContextClose(){mixContextListeners.close.forEach(function(fn){try{fn();}catch(err){}});}
function onContextOpen(fn){if(typeof fn==="function")mixContextListeners.open.push(fn);}
function onContextChange(fn){if(typeof fn==="function")mixContextListeners.change.push(fn);}
function onContextClose(fn){if(typeof fn==="function")mixContextListeners.close.push(fn);}
function onBoardChange(fn){if(typeof fn==="function")mixBoardChangeListeners.push(fn);}
function getHeroModes(slug){return mixMap.getHeroModes(window.AFKJ.state.mixTargetingData,slug);}
function defaultPlacementOverrides(slug,side){const stored=window.AFKJ.heroPrefs&&typeof window.AFKJ.heroPrefs.storedPlacementOverrides==="function"?window.AFKJ.heroPrefs.storedPlacementOverrides(slug,side):undefined;const defaultMode=mixMap.getDefaultModeId(getHeroModes(slug));if(!stored&&defaultMode===null)return undefined;const overrides=stored?Object.assign({},stored):{};if(defaultMode!==null)overrides.mode=defaultMode;return overrides;}
function activeMarkedSet(){const side=window.AFKJ.state.mixPlayerSide||"attack";if(!mixMarkedBySide[side])mixMarkedBySide[side]=new Set();return mixMarkedBySide[side];}
function isMarkedOnSide(side,slug){return!!(mixMarkedBySide[side]&&mixMarkedBySide[side].has(slug));}
function syncSlotsFromActiveSide(){const state=window.AFKJ.state;const slugs=mixMap.getActiveSideSlugs(state.mixSides,state.mixPlayerSide);state.mixSlots=slugs.slice(0,MIX_SLOT_COUNT).concat(Array(Math.max(0,MIX_SLOT_COUNT-slugs.length)).fill(null));state.mixMode="pvp";}
function getActiveMapDef(){const state=window.AFKJ.state;return mixMap.getMapById(state.mixMapsData,state.mixMapId);}
function showMixFeedback(message,isError,durationMs){const el=window.AFKJ.state.dom.mixMapFeedback;if(!el)return;el.textContent=message||"";el.classList.toggle("is-error",!!isError);el.classList.toggle("is-visible",!!message);clearTimeout(mixFeedbackTimer);if(message){const timeout=typeof durationMs==="number"&&durationMs>0?durationMs:2600;mixFeedbackTimer=setTimeout(function(){el.classList.remove("is-visible");},timeout);}}
function formatSuggestionFeedback(suggestStats){const teams=Number(suggestStats&&suggestStats.combinationsTried);const sims=Number(suggestStats&&suggestStats.simulationsRun);if(Number.isFinite(teams)&&teams>0){const teamLabel=teams===1?"team":"teams";if(Number.isFinite(sims)&&sims>0){const simLabel=sims===1?"simulation":"simulations";return"Counter found — tested "+teams+" "+teamLabel+" ("+sims+" "+simLabel+").";}
return"Counter found — tested "+teams+" "+teamLabel+".";}
return"Counter found.";}
function mixDataUrl(path){const state=window.AFKJ.state;const bust=state.heroesMeta&&state.heroesMeta.generated?"?v="+encodeURIComponent(state.heroesMeta.generated):"";return utils.assetUrl(path)+bust;}
function normalizeMixConfig(raw){const out=Object.assign({},raw||{});const focusTags=Object.assign({},out.focusTags||{});Object.keys(config.MIX_FOCUS_TAG_DEFAULTS).forEach(function(key){focusTags[key]=Object.assign({},config.MIX_FOCUS_TAG_DEFAULTS[key],focusTags[key]||{});});out.focusTags=focusTags;return out;}
function fetchRequiredMixJson(url,name){return fetch(url).then(function(r){if(!r.ok){throw new Error("Failed to load "+name+" (HTTP "+r.status+")");}
return r.json();});}
function loadMixData(){const state=window.AFKJ.state;const needsHeroSections=!state.heroSectionsLoaded&&Boolean(window.AFKJ.main&&typeof window.AFKJ.main.loadFullHeroData==="function");if(Object.keys(state.mixSynergyIndex).length&&state.mixMapsData&&state.mixTargetingData&&state.mixPhantimals?.length&&state.mixArtifacts.length&&!needsHeroSections){return Promise.resolve();}
const idxUrl=mixDataUrl("data/mix-synergy-index.json");const configUrl=mixDataUrl("data/mix-config.json");const promUrl=mixDataUrl("data/mix-role-prominence.json");const mapsUrl=mixDataUrl("data/maps.json");const targetingUrl=mixDataUrl("data/mix-targeting.json");const artifactsUrl=mixDataUrl("data/mix-artifacts.json");return Promise.all([Object.keys(state.mixSynergyIndex).length?Promise.resolve(state.mixSynergyIndex):fetchRequiredMixJson(idxUrl,"mix-synergy-index.json"),Object.keys(state.mixConfig).length?Promise.resolve(state.mixConfig):fetchRequiredMixJson(configUrl,"mix-config.json"),Object.keys(state.mixRoleProminence).length?Promise.resolve(state.mixRoleProminence):fetchRequiredMixJson(promUrl,"mix-role-prominence.json"),state.mixMapsData?Promise.resolve(state.mixMapsData):fetchRequiredMixJson(mapsUrl,"maps.json"),state.mixArtifacts.length?Promise.resolve({artifacts:state.mixArtifacts}):fetch(artifactsUrl).then(function(r){return r.ok?r.json():{artifacts:[]};}).catch(function(){return{artifacts:[]};}),state.mixTargetingData?Promise.resolve(state.mixTargetingData):fetch(targetingUrl).then(function(r){return r.ok?r.json():{bySlug:{}};}).catch(function(){return{bySlug:{}};}),state.mixPhantimals?.length?Promise.resolve({phantimals:state.mixPhantimals}):fetch(mixDataUrl("data/mix-phantimals.json")).then((r)=>r.ok?r.json():{}).catch(()=>({})),needsHeroSections?window.AFKJ.main.loadFullHeroData().catch(function(){return null;}):Promise.resolve(),]).then(function(results){state.mixSynergyIndex=results[0]||{};state.mixConfig=normalizeMixConfig(results[1]);state.mixRoleProminence=results[2]||{};state.mixMapsData=results[3]||{maps:[]};const artDoc=results[4]||{};state.mixArtifacts=Array.isArray(artDoc.artifacts)?artDoc.artifacts:[];state.mixTargetingData=results[5]||{bySlug:{}};state.mixPhantimals=Array.isArray(results[6]?.phantimals)?results[6].phantimals:[];if(state.mixMapsData.maps&&state.mixMapsData.maps.length){const chosen=mixMap.getMapById(state.mixMapsData,state.mixMapId);if(chosen)state.mixMapId=chosen.id;}
populateMixPresetSelect();populateMixArtifactSelects();});}
function mixSlottedSlugSet(){syncSlotsFromActiveSide();const set={};window.AFKJ.state.mixSlots.forEach(function(slug){if(slug){set[slug]=true;}});return set;}
function removeSlugFromMixSlots(slug,side){const state=window.AFKJ.state;const targetSide=side||state.mixPlayerSide;const key=mixMap.findTileKeyForSlug(state.mixSides,targetSide,slug);if(key){const res=mixMap.removeHeroAtTile(state.mixSides,targetSide,key);state.mixSides=res.mixSides;}
if(mixMarkedBySide[targetSide]){mixMarkedBySide[targetSide].delete(slug);}
if(mixHighlightSource===slug&&(!mixHighlightSourceSide||mixHighlightSourceSide===targetSide)){mixHighlightSource=null;mixHighlightSourceSide=null;mixHighlightMap={};}
syncSlotsFromActiveSide();}
function clearMixAlternativeHighlights(){mixHighlightSource=null;mixHighlightSourceSide=null;mixHighlightMap={};}
function tryReplaceHighlightedAlternative(slug){const state=window.AFKJ.state;const side=mixHighlightSourceSide||state.mixPlayerSide;if(!mixHighlightSource||!mixHighlightMap[slug]){return false;}
if(mixMap.findTileKeyForSlug(state.mixSides,side,slug)){return false;}
const sourceKey=mixMap.findTileKeyForSlug(state.mixSides,side,mixHighlightSource);if(!sourceKey){clearMixAlternativeHighlights();return false;}
const mapDef=getActiveMapDef();const res=mixMap.replaceHeroAtTile(state.mixSides,mapDef,side,sourceKey,slug,defaultPlacementOverrides(slug,side));if(!res.ok){return false;}
state.mixSides=res.mixSides;if(mixMarkedBySide[side])mixMarkedBySide[side].delete(mixHighlightSource);clearMixAlternativeHighlights();syncSlotsFromActiveSide();renderMix();return true;}
function describeRejectReason(reason,side){const sideLabel=side==="defense"?"Defense":"Attack";if(reason==="duplicate")return"Already placed on "+sideLabel+" side.";if(reason==="cap"||reason==="no_free_tile")return sideLabel+" side is full (5/5).";if(reason==="invalid_tile")return"Drop onto a valid "+sideLabel+" tile.";if(reason==="occupied")return"Tile is already occupied.";return"Cannot place hero here.";}
function addHeroToMixZone(slug,side){const state=window.AFKJ.state;const targetSide=side||state.mixPlayerSide;const mapDef=getActiveMapDef();if(!mapDef){loadMixData().then(function(){addHeroToMixZone(slug,targetSide);}).catch(function(err){showMixFeedback((err&&err.message)||"Failed to load map data.",true);});return false;}
const res=mixMap.placeHeroOnSide(state.mixSides,mapDef,targetSide,slug,null,defaultPlacementOverrides(slug,targetSide));if(!res.ok){showMixFeedback(describeRejectReason(res.reason,targetSide),true);return false;}
state.mixSides=res.mixSides;clearMixAlternativeHighlights();syncSlotsFromActiveSide();showMixFeedback("",false);renderMix();return true;}
function placeHeroOnMapTile(slug,side,tileKey){const state=window.AFKJ.state;const mapDef=getActiveMapDef();if(!mapDef)return false;const overrides=defaultPlacementOverrides(slug,side);const res=mixMap.placeHeroOnSide(state.mixSides,mapDef,side,slug,tileKey,overrides);if(!res.ok){if(res.reason==="occupied"){const rep=mixMap.replaceHeroAtTile(state.mixSides,mapDef,side,tileKey,slug,overrides);if(!rep.ok){showMixFeedback(describeRejectReason(rep.reason,side),true);return false;}
state.mixSides=rep.mixSides;if(rep.replaced&&mixMarkedBySide[side]){mixMarkedBySide[side].delete(rep.replaced.slug);}
clearMixAlternativeHighlights();syncSlotsFromActiveSide();showMixFeedback("",false);renderMix();return true;}
showMixFeedback(describeRejectReason(res.reason,side),true);return false;}
state.mixSides=res.mixSides;clearMixAlternativeHighlights();syncSlotsFromActiveSide();showMixFeedback("",false);renderMix();return true;}
function getMixCompositionConfig(){const state=window.AFKJ.state;const cfg=state.mixConfig&&state.mixConfig.compositionScoring?state.mixConfig.compositionScoring:{};return{baseBonus:cfg.baseBonus!=null?cfg.baseBonus:10.0,urgencyPerFilledSlot:cfg.urgencyPerFilledSlot!=null?cfg.urgencyPerFilledSlot:0.25,maxHyperCarryPremium:cfg.maxHyperCarryPremium!=null?cfg.maxHyperCarryPremium:0.5,};}
function getMixSlottedCoreRoles(){const state=window.AFKJ.state;const roles={};MIX_CORE_ROLES.forEach(function(role){roles[role]=false;});state.mixSlots.forEach(function(slug){if(!slug){return;}
const hero=state.heroBySlug[slug];if(!hero||!hero.roleCategory){return;}
if(Object.prototype.hasOwnProperty.call(roles,hero.roleCategory)){roles[hero.roleCategory]=true;}});return roles;}
function getMixMissingCoreRoles(){const slotted=getMixSlottedCoreRoles();return MIX_CORE_ROLES.filter(function(role){return!slotted[role];});}
function mixCompositionUrgencyMultiplier(filledSlots){const cfg=getMixCompositionConfig();return 1+cfg.urgencyPerFilledSlot*filledSlots;}
function computeDamageDealerCarryScores(pool){const damageDealers=pool.filter(function(h){return h.roleCategory==="damage_dealer";});if(!damageDealers.length){return{};}
const scored=damageDealers.map(function(h){const tierRank=resolvePrydwenTierRank(h);const prominence=mixRawRoleProminence(h.slug,"damage_dealer");return{slug:h.slug,tierRank:tierRank<0?-1:tierRank,prominence:prominence,};});let minTier=Infinity;let maxTier=-Infinity;let minProm=Infinity;let maxProm=-Infinity;scored.forEach(function(s){if(s.tierRank<minTier){minTier=s.tierRank;}
if(s.tierRank>maxTier){maxTier=s.tierRank;}
if(s.prominence<minProm){minProm=s.prominence;}
if(s.prominence>maxProm){maxProm=s.prominence;}});const out={};scored.forEach(function(s){const tierNorm=maxTier===minTier?1:(s.tierRank-minTier)/(maxTier-minTier);const promNorm=maxProm===minProm?1:(s.prominence-minProm)/(maxProm-minProm);out[s.slug]=tierNorm*1000+promNorm;});const composites=Object.keys(out).map(function(slug){return out[slug];});const cMin=Math.min.apply(null,composites);const cMax=Math.max.apply(null,composites);Object.keys(out).forEach(function(slug){if(cMax===cMin){out[slug]=1;}else{out[slug]=(out[slug]-cMin)/(cMax-cMin);}});return out;}
function computeMixCompositionBonus(slug,missingRoles,filledSlots,carryScores){const state=window.AFKJ.state;if(!missingRoles.length){return 0;}
const hero=state.heroBySlug[slug];if(!hero||!hero.roleCategory){return 0;}
if(missingRoles.indexOf(hero.roleCategory)===-1){return 0;}
const cfg=getMixCompositionConfig();let bonus=cfg.baseBonus*mixCompositionUrgencyMultiplier(filledSlots);if(hero.roleCategory==="damage_dealer"&&carryScores){const carryNorm=carryScores[slug]||0;bonus*=1+cfg.maxHyperCarryPremium*carryNorm;}
return bonus;}
function synergyScoreForPair(providerSlug,receiverSlug){const state=window.AFKJ.state;const byReceiver=state.mixSynergyIndex&&state.mixSynergyIndex.byReceiver;if(!byReceiver||!byReceiver[receiverSlug]){return 0;}
return byReceiver[receiverSlug][providerSlug]||0;}
function mixIndexPair(table,receiverSlug,providerSlug){const row=table&&table[receiverSlug];return(row&&row[providerSlug])||0;}
function mixHasGrouper(index,slugs){const groupers=(index&&index.groupers)||[];return slugs.some(function(slug){return groupers.indexOf(slug)!==-1;});}
function mixGroupingUplift(index,candidate,team,isMarked,markMult){if(!index||!index.groupingUplift){return 0;}
const candidateGroups=mixHasGrouper(index,[candidate]);if(!candidateGroups&&!mixHasGrouper(index,team)){return 0;}
const factor=function(receiver){return isMarked(receiver)?markMult:1.0;};let total=0;team.forEach(function(receiver){total+=mixIndexPair(index.groupingUplift,receiver,candidate)*factor(receiver);});if(candidateGroups){team.forEach(function(receiver){team.forEach(function(provider){if(provider!==receiver){total+=mixIndexPair(index.groupingUplift,receiver,provider)*factor(receiver);}});});}
return total;}
function mixDistinctAlliesBonus(index,candidate,team,isMarked,markMult){if(!index||!index.distinctAllies||!index.tempBuff){return 0;}
let total=0;team.forEach(function(receiver){if(receiver===candidate){return;}
if((index.distinctAllies[receiver]||0)<2){return;}
const own=mixIndexPair(index.tempBuff,receiver,candidate);if(own<=0){return;}
const others=team.filter(function(slug){return(slug!==receiver&&slug!==candidate&&mixIndexPair(index.tempBuff,receiver,slug)>0);});if(others.length===1){total+=0.5*own*(isMarked(receiver)?markMult:1.0);}});return total;}
function mixProtectionCorrection(index,candidate,team,isMarked,markMult){if(!index||!index.protection){return 0;}
let sum=0;let best=0;team.forEach(function(receiver){if(receiver===candidate){return;}
const score=mixIndexPair(index.protection,receiver,candidate)*(isMarked(receiver)?markMult:1.0);sum+=score;best=Math.max(best,score);});return best-sum;}
function mixBestTileAssignment(index,units,isMarked,markMult){const buffers=units.filter(function(slug){return index.tileBuffers.indexOf(slug)!==-1;});const behind={};const taken={};function formsCycle(provider,receiver){let cur=receiver;while(behind[cur]){cur=behind[cur];if(cur===provider){return true;}}
return false;}
function search(i){if(i===buffers.length){return 0;}
const provider=buffers[i];let best=search(i+1);units.forEach(function(receiver){if(receiver===provider||taken[receiver]||formsCycle(provider,receiver)){return;}
const score=mixIndexPair(index.tileBuff,receiver,provider)*(isMarked(receiver)?markMult:1.0);if(score<=0){return;}
taken[receiver]=true;behind[provider]=receiver;best=Math.max(best,score+search(i+1));delete taken[receiver];delete behind[provider];});return best;}
return search(0);}
function mixTileBuffCorrection(index,candidate,team,isMarked,markMult,ctx){if(!index||!index.tileBuff||!index.tileBuffers){return 0;}
const withCandidate=team.concat([candidate]);const hasBuffer=withCandidate.some(function(slug){return index.tileBuffers.indexOf(slug)!==-1;});if(!hasBuffer){return 0;}
let counted=0;team.forEach(function(receiver){counted+=mixIndexPair(index.tileBuff,receiver,candidate)*(isMarked(receiver)?markMult:1.0);});const base=ctx&&ctx.baseTileAssignment!==undefined?ctx.baseTileAssignment:mixBestTileAssignment(index,team,isMarked,markMult);const gain=mixBestTileAssignment(index,withCandidate,isMarked,markMult)-base;return gain-counted;}
function getQualifyingMixFactions(){const state=window.AFKJ.state;const count={};state.mixSlots.forEach(function(slug){if(!slug){return;}
const hero=state.heroBySlug[slug];if(hero&&hero.faction){const key=utils.factionBonusGroupKey(hero.faction);count[key]=(count[key]||0)+1;}});const qualifying={};Object.keys(count).forEach(function(key){if(count[key]>=2){qualifying[key]=true;}});return qualifying;}
function mixHeroSkillTags(hero){const state=window.AFKJ.state;if(!hero||!hero.sections||!hero.sections.skillCards){return[];}
const list=[];hero.sections.skillCards.forEach(function(card){const tags=card.tags||card.effects||[];tags.forEach(function(t){const label=window.AFKJ.skills.skillCardTagLabel(t);const key=window.AFKJ.skills.skillCardChipKey(label);if(key){list.push({key:key,label:label});}});});return list;}
function mixHeroBehaviorTags(hero){const behavior=hero&&hero.sections&&hero.sections.behavior;if(!behavior){return[];}
const match=behavior.match(/\*\*Behavior tags\*\*:\s*([^\n]+)/);if(!match){return[];}
const found=[];const re=/`([^`]+)`/g;let m;while((m=re.exec(match[1]))!==null){found.push(m[1]);}
return found;}
function mixTagBaseLabel(tag){const parts=String(tag).split(/\s+[—–-]\s+/);return parts[0].trim();}
function mixFocusTagWeight(map,key){if(!map||!key){return null;}
if(map[key]!=null){return map[key];}
const lower=key.toLowerCase();const keys=Object.keys(map);for(let i=0;i<keys.length;i++){if(keys[i].toLowerCase()===lower){return map[keys[i]];}}
return null;}
function mixCcTargetingWeight(tag){const state=window.AFKJ.state;const weights=(state.mixConfig&&state.mixConfig.ccTargetingWeight)||{};const lower=String(tag).toLowerCase();if(lower.indexOf("all units")!==-1){return weights["All units"]||2.0;}
if(lower.indexOf("area")!==-1){return weights.Area||1.6;}
if(lower.indexOf("arc")!==-1){return weights.Arc||1.3;}
if(lower.indexOf("multiple targets")!==-1){return weights["Multiple targets"]||1.3;}
return weights["Single target"]||1.0;}
function mixTagTargetingWeight(tag){const lower=tag.trim().toLowerCase();const isSummons=lower.indexOf("to summons")!==-1||lower.indexOf("to owned summons")!==-1;const isAllies=lower.indexOf("to allies")!==-1;if(isSummons||isAllies){return 1.4;}
const re=/\b(?:all\s+enemies|center\s+of\s+the\s+battlefield|all\s+units|area)\b/i;if(re.test(tag)){return 1.25;}
return 1.0;}
function mixHeroSkillOverviewSpeeds(hero){if(!hero||!hero.sections||!hero.sections.behavior){return{};}
const md=hero.sections.behavior;const overviewLines=md.split("\n").filter(function(line){return line.startsWith("- **Signature skill")||line.startsWith("- **Ultimate")||line.startsWith("- **Non-ultimate");});const out={};overviewLines.forEach(function(line){const match=line.match(/^\s*-\s*\*\*([^*]+)\*\*:\s*([^\n]+)$/);if(!match)return;const slot=match[1].replace(/\s*\(ult\)$/,"").trim().toLowerCase();const right=match[2];const speedMatch=right.match(/`([^`]+)`\s*first\s+cast\s+speed/i)||right.match(/`([^`]+)`\s*speed/i);if(speedMatch){out[slot]=speedMatch[1].trim().toLowerCase();}});return out;}
function computeMixSpeedBonus(hero,ctx){const state=window.AFKJ.state;const weight=(state.mixConfig.mixMode&&state.mixConfig.mixMode.role_prominence_tier_weight)??7;const scoreMult=weight*1.5;const speeds=mixHeroSkillOverviewSpeeds(hero);const signature=speeds.signature||speeds.ultimate||"average";const multipliers={slow:1.6,average:1.2,fast:1.0};const mult=multipliers[signature]||1.2;let energyBuffValue=0;let hasteBuffValue=0;state.mixSlots.forEach(function(slotSlug){if(!slotSlug){return;}
const slotHero=state.heroBySlug[slotSlug];if(!slotHero){return;}
const byReceiver=state.mixSynergyIndex&&state.mixSynergyIndex.byReceiver;const row=byReceiver&&byReceiver[hero.slug];if(!row){return;}
const pairScore=row[slotSlug]||0;if(pairScore===0){return;}
const cached=ctx&&ctx.slotHeroCache&&ctx.slotHeroCache[slotSlug];const recSpeeds=cached?cached.speeds:mixHeroSkillOverviewSpeeds(slotHero);const recSig=recSpeeds.signature||recSpeeds.ultimate||"average";const recMult=multipliers[recSig]||1.2;const providerTags=cached?cached.tags:mixHeroSkillTags(slotHero);providerTags.forEach(function(tag){const base=mixTagBaseLabel(tag.label).toLowerCase();const polarity=chips.effectLabelPolarity(tag.label)||"buff";if(polarity!=="buff")return;const tw=mixTagTargetingWeight(tag.label);if(base==="energy"||base==="energy recovery"||base==="energy recovery buff"){energyBuffValue=Math.max(energyBuffValue,3.0*tw*recMult);}
if(base==="haste"||base==="haste buff"||base==="atk spd"||base==="atk spd buff"){hasteBuffValue=Math.max(hasteBuffValue,3.0*tw*recMult);}});});return(energyBuffValue+hasteBuffValue)*mult*scoreMult*0.05;}
function mixHasActiveFocus(){const state=window.AFKJ.state;return Object.values(state.mixFocus).some(Boolean);}
function computeMixFocusBonus(hero,ctx){const state=window.AFKJ.state;if(!state.mixConfig||!state.mixConfig.focusTags){return 0;}
const focusTags=state.mixConfig.focusTags;const heroSkillTags=mixHeroSkillTags(hero);const heroBehaviorTags=mixHeroBehaviorTags(hero);const focusKeys=config.MIX_FOCUS_CONFIG_KEYS;let bonus=0;function addFromMap(map,isCc){if(!map){return 0;}
let focusMax=0;heroSkillTags.forEach(function(tag){const base=mixTagBaseLabel(tag.label);const weight=mixFocusTagWeight(map,base);if(weight!=null){const mult=isCc?mixCcTargetingWeight(tag.label):1;focusMax=Math.max(focusMax,weight*mult);}});heroBehaviorTags.forEach(function(bt){const weight=mixFocusTagWeight(map,bt);if(weight!=null){focusMax=Math.max(focusMax,weight);}});return focusMax;}
if(state.mixFocus.ccImmunity){bonus+=addFromMap(focusTags[focusKeys.ccImmunity],false);}
if(state.mixFocus.cc){bonus+=addFromMap(focusTags[focusKeys.cc],true);}
if(state.mixFocus.sustain){bonus+=addFromMap(focusTags[focusKeys.sustain],false);}
if(state.mixFocus.speed){bonus+=computeMixSpeedBonus(hero,ctx);}
if(state.mixFocus.noUltimate){bonus+=addFromMap(focusTags[focusKeys.noUltimate],false);}
return bonus;}
function computeMixScore(slug,ctx){const state=window.AFKJ.state;const team=ctx?ctx.team:state.mixSlots.filter(Boolean);const hero=state.heroBySlug[slug];if(!team.length){if(!mixHasActiveFocus()||!hero){return 0;}
return computeMixFocusBonus(hero,ctx);}
let total=0;const markMult=ctx&&ctx.markMult!=null?ctx.markMult:state.mixConfig&&state.mixConfig.markSynergyMultiplier!=null?state.mixConfig.markSynergyMultiplier:2.0;const markedSet=ctx?ctx.markedSet:activeMarkedSet();team.forEach(function(receiverSlug){const score=synergyScoreForPair(slug,receiverSlug);const mult=markedSet.has(receiverSlug)?markMult:1.0;total+=score*mult;});const isMarked=ctx&&ctx.isMarked?ctx.isMarked:function(s){return markedSet.has(s);};total+=mixGroupingUplift(state.mixSynergyIndex,slug,team,isMarked,markMult);total+=mixDistinctAlliesBonus(state.mixSynergyIndex,slug,team,isMarked,markMult);total+=mixProtectionCorrection(state.mixSynergyIndex,slug,team,isMarked,markMult);total+=mixTileBuffCorrection(state.mixSynergyIndex,slug,team,isMarked,markMult,ctx);if(hero){total+=computeMixFocusBonus(hero,ctx);const qualifying=ctx?ctx.qualifyingFactions:getQualifyingMixFactions();if(hero.faction&&qualifying[utils.factionBonusGroupKey(hero.faction)]){const factionBonus=state.mixConfig&&state.mixConfig.factionBonus!=null?state.mixConfig.factionBonus:3.0;total+=factionBonus;}}
return total;}
function mixRawRoleProminence(slug,roleKey){const state=window.AFKJ.state;const bySlug=state.mixRoleProminence&&state.mixRoleProminence.bySlug?state.mixRoleProminence.bySlug:null;if(!bySlug||!roleKey){return 0;}
const row=bySlug[slug];if(!row||row[roleKey]==null){return 0;}
return row[roleKey];}
function resolvePrydwenTierRank(hero){const modeTiers=window.AFKJ.tiers.getHeroPrydwenTiers(hero);return window.AFKJ.tiers.prydwenTierRank(modeTiers.pvp);}
function roleProminenceTierPoints(hero){const rank=resolvePrydwenTierRank(hero);if(rank<0){return 0;}
return(rank+1)*100;}
function mixCombinedRoleProminenceRaw(hero,roleKey){const rawProm=mixRawRoleProminence(hero.slug,roleKey);const points=roleProminenceTierPoints(hero);return rawProm+points;}
function normalizeScores(pool,scoreFn){const bonuses={};if(!pool||!pool.length){return bonuses;}
let min=Infinity;let max=-Infinity;const rawScores=new Array(pool.length);for(let i=0;i<pool.length;i++){const raw=scoreFn(pool[i]);rawScores[i]=raw;if(raw<min){min=raw;}
if(raw>max){max=raw;}}
if(!isFinite(min)||!isFinite(max)||min===max){pool.forEach(function(h){bonuses[h.slug]=0;});return bonuses;}
const range=max-min;for(let i=0;i<pool.length;i++){bonuses[pool[i].slug]=((rawScores[i]-min)/range)*10;}
return bonuses;}
function computeNormalizedRoleBonuses(pool,roleKey){if(!roleKey){return{};}
return normalizeScores(pool,function(h){return mixCombinedRoleProminenceRaw(h,roleKey);});}
function computeNormalizedTierBonuses(pool){return normalizeScores(pool,function(h){return roleProminenceTierPoints(h);});}
function getHeroPlacedSides(slug){const state=window.AFKJ.state;const attack=!!(slug&&state.mixSides&&mixMap.findTileKeyForSlug(state.mixSides,"attack",slug));const defense=!!(slug&&state.mixSides&&mixMap.findTileKeyForSlug(state.mixSides,"defense",slug));return{attack:attack,defense:defense};}
function mixPoolHeroes(placedBySlug){const list=window.AFKJ.utils.filteredHeroes();return list.filter(function(h){const placed=getHeroPlacedSides(h.slug);if(placedBySlug){placedBySlug[h.slug]=placed;}
return!(placed.attack&&placed.defense);});}
function mixSortedPoolHeroes(){const state=window.AFKJ.state;syncSlotsFromActiveSide();const placedBySlug={};const pool=mixPoolHeroes(placedBySlug);const candidates=[];const team=state.mixSlots.filter(Boolean);const filledSlots=team.length;const markedSet=activeMarkedSet();const isMarked=function(s){return markedSet.has(s);};const markMult=state.mixConfig&&state.mixConfig.markSynergyMultiplier!=null?state.mixConfig.markSynergyMultiplier:2.0;const qualifyingFactions=getQualifyingMixFactions();const synergyIndex=state.mixSynergyIndex;const baseTileAssignment=synergyIndex&&synergyIndex.tileBuff&&synergyIndex.tileBuffers&&team.some(function(s){return synergyIndex.tileBuffers.indexOf(s)!==-1;})?mixBestTileAssignment(synergyIndex,team,isMarked,markMult):0;const slotHeroCache={};if(state.mixFocus&&state.mixFocus.speed){team.forEach(function(slotSlug){const slotHero=state.heroBySlug[slotSlug];if(!slotHero){return;}
slotHeroCache[slotSlug]={speeds:mixHeroSkillOverviewSpeeds(slotHero),tags:mixHeroSkillTags(slotHero),};});}
const scoreCtx={team:team,markedSet:markedSet,isMarked:isMarked,markMult:markMult,qualifyingFactions:qualifyingFactions,baseTileAssignment:baseTileAssignment,slotHeroCache:slotHeroCache,};const missingRoles=getMixMissingCoreRoles();const carryScores=missingRoles.indexOf("damage_dealer")>=0?computeDamageDealerCarryScores(pool):null;const modeTiers=computeNormalizedTierBonuses(pool);const roleTiers=state.activeRole?computeNormalizedRoleBonuses(pool,state.activeRole):{};const counterCounts=mixMap.computeEnemyCounterCounts(state.mixSides,state.mixPlayerSide,state.mixSynergyIndex?.suggestedCounters);const counterWeight=state.mixConfig?.counterBonusWeight??0;const heroPrefs=window.AFKJ.heroPrefs;let prefStorage=null;try{prefStorage=window.localStorage;}catch(_error){prefStorage=null;}
const rawPrefs=heroPrefs&&typeof heroPrefs.readRawPreferences==="function"?heroPrefs.readRawPreferences(prefStorage):{};const defaultAscRank=mixMap.getAscensionRank(mixMap.DEFAULT_ASCENSION);const defaultExRank=mixMap.getExRank(mixMap.DEFAULT_EX);pool.forEach(function(h){const placed=placedBySlug[h.slug]||getHeroPlacedSides(h.slug);const isPlacedOnce=(placed.attack||placed.defense)&&!(placed.attack&&placed.defense);const score=computeMixScore(h.slug,scoreCtx);let promBonus=0;if(state.activeRole){promBonus=roleTiers[h.slug]||0;}else{promBonus=modeTiers[h.slug]||0;}
const compBonus=computeMixCompositionBonus(h.slug,missingRoles,filledSlots,carryScores);const finalScore=score+promBonus+compBonus+(counterCounts[h.slug]||0)*counterWeight;const pref=rawPrefs[h.slug];const configured=pref&&heroPrefs&&typeof heroPrefs.isHeroConfigured==="function"&&heroPrefs.isHeroConfigured(pref);const ascRank=configured?mixMap.getAscensionRank(pref.ascension):defaultAscRank;const exRank=configured?mixMap.getExRank(pref.exTier):defaultExRank;candidates.push({hero:h,score:finalScore,placedOnce:isPlacedOnce?1:0,ascRank:ascRank,exRank:exRank,});});candidates.sort(function(a,b){if(a.placedOnce!==b.placedOnce){return b.placedOnce-a.placedOnce;}
if(a.ascRank!==b.ascRank){return b.ascRank-a.ascRank;}
if(a.exRank!==b.exRank){return b.exRank-a.exRank;}
if(Math.abs(a.score-b.score)<0.0001){return a.hero.name.localeCompare(b.hero.name);}
return b.score-a.score;});return candidates.map(function(c){return c.hero;});}
function replacementCategoryIcon(label){return config.REPLACEMENT_CATEGORY_ICONS[label]||"";}
function renderMixHighlightIcons(categories){if(!categories||!categories.length){return"";}
let html='<div class="mix-highlight-icons">';categories.forEach(function(label){const icon=replacementCategoryIcon(label);html+='<span class="mix-highlight-icon" title="'+
escapeHtml(label)+'">'+
escapeHtml(icon)+"</span>";});html+="</div>";return html;}
function renderMixHeroCard(h,opts){opts=opts||{};const factionKey=utils.factionDataKey(h.faction);let extraClass="";const isHighlightSource=opts.highlightSource||mixHighlightSource===h.slug;if(opts.marked||isHighlightSource){extraClass+=" hero-card--mix-marked";}
let highlightCats=[];if(!opts.inSlot&&mixHighlightMap[h.slug]){highlightCats=mixHighlightMap[h.slug];extraClass+=" hero-card--mix-highlight";}
let placedSideAttr="";if(opts.mixSource==="grid"){const placed=getHeroPlacedSides(h.slug);if(placed.attack&&!placed.defense){extraClass+=" hero-card--placed-attack";placedSideAttr=' data-placed-side="attack"';}else if(placed.defense&&!placed.attack){extraClass+=" hero-card--placed-defense";placedSideAttr=' data-placed-side="defense"';}}
const draggable=opts.mixSource==="grid"?false:opts.draggable!==false;const chromeHtml=(opts.marked||isHighlightSource?MIX_CROWN_SVG:"")+
(highlightCats.length&&!opts.inSlot?renderMixHighlightIcons(highlightCats):"");const cardHtml='<article class="hero-card afkj-box afkj-box-sm'+
extraClass+'" data-slug="'+
escapeHtml(h.slug)+'" data-faction="'+
escapeHtml(factionKey)+'"'+
placedSideAttr+
(draggable?' draggable="true"':"")+
(opts.mixSource?' data-mix-source="'+escapeHtml(opts.mixSource)+'"':"")+' tabindex="0" aria-label="'+
escapeHtml(h.name)+'">'+
gridView.renderHeroPortrait(h)+
gridView.renderHeroCardWave(h.slug)+'<div class="hero-card-info">'+'<div class="hero-card-name"><h2>'+
escapeHtml(h.name)+"</h2></div>"+'<div class="hero-card-meta">'+
gridView.renderGridCardRole(h)+"</div></div>"+
gridView.renderGridCardFactionStack(h)+"</article>";if(!chromeHtml){return'<div class="mix-hero-card-shell">'+cardHtml+"</div>";}
return('<div class="mix-hero-card-shell">'+
cardHtml+'<div class="mix-hero-card-chrome" aria-hidden="true">'+
chromeHtml+"</div></div>");}
function populateMixPresetSelect(){const state=window.AFKJ.state;const sel=state.dom.mixMapPreset;if(!sel||!state.mixMapsData||!state.mixMapsData.maps){return;}
const groups=mixMap.groupMapPresets(state.mixMapsData.maps);sel.innerHTML=groups.map(function(group){const opts=group.maps.map(function(m){return('<option value="'+
escapeHtml(m.id)+'">'+
escapeHtml(m.name)+"</option>");}).join("");return('<optgroup label="'+escapeHtml(group.label)+'">'+opts+"</optgroup>");}).join("");sel.value=state.mixMapId;}
function artifactIconUrl(artId){return utils.assetUrl("assets/icons/artifacts/"+encodeURIComponent(artId)+".webp");}
function getArtifactMeta(artId){const state=window.AFKJ.state;const list=state.mixArtifacts||[];for(let i=0;i<list.length;i++){if(list[i]&&list[i].id===artId)return list[i];}
const fallbackId=artId||mixMap.DEFAULT_ARTIFACT_ID;return{id:fallbackId,name:fallbackId.charAt(0).toUpperCase()+fallbackId.slice(1),};}
function getArtifactButtonEl(side){return document.getElementById(side==="defense"?"mix-artifact-btn-defense":"mix-artifact-btn-attack");}
function renderArtifactIcon(art){return'<span class="mix-artifact-icon'+(art.season===8?' mix-artifact-icon--seasonal':'')+'"><img src="'+escapeHtml(artifactIconUrl(art.id))+'" alt="" width="20" height="20"></span>';}
function syncArtifactPickerButton(side){const state=window.AFKJ.state;const btn=getArtifactButtonEl(side);const sideState=state.mixSides&&state.mixSides[side];const desired=mixMap.activeArtifactId(sideState,state.mixArenaMode);const art=getArtifactMeta(desired);const sel=side==="defense"?state.dom.mixArtifactDefense:state.dom.mixArtifactAttack;if(sel){sel.value=desired;Array.from(sel.options).forEach((option)=>{option.disabled=option.dataset.season==="8"&&state.mixArenaMode!=="seasonal";});}
if(!btn)return;const sideLabel=side==="defense"?"Defense":"Attack";const name=art.name||art.id;btn.innerHTML='<span class="mix-artifact-btn-content">'+
renderArtifactIcon(art)+'<span class="mix-artifact-name">'+
escapeHtml(name)+"</span></span>"+'<span class="mix-picker-chevron" aria-hidden="true"></span>';btn.setAttribute("aria-label",sideLabel+" side artifact: "+name);}
function syncAllArtifactPickers(){syncArtifactPickerButton("attack");syncArtifactPickerButton("defense");}
function closeMixArtifactMenu(restoreFocus){if(mixArtifactMenuEl){mixArtifactMenuEl.hidden=true;}
const prevAnchor=mixArtifactMenuAnchor;if(prevAnchor){prevAnchor.setAttribute("aria-expanded","false");}
mixArtifactMenuSide=null;mixArtifactMenuAnchor=null;if(restoreFocus&&prevAnchor&&typeof prevAnchor.focus==="function"){prevAnchor.focus();}}
function positionMixArtifactMenu(menu,anchorEl){menu.hidden=false;menu.style.left="8px";menu.style.top="8px";const anchorRect=anchorEl.getBoundingClientRect();const minW=Math.max(anchorRect.width,196);menu.style.minWidth=minW+"px";const rect=menu.getBoundingClientRect();let left=anchorRect.left;let top=anchorRect.bottom+4;if(top+rect.height>window.innerHeight-8){top=anchorRect.top-rect.height-4;}
const maxLeft=Math.max(8,window.innerWidth-rect.width-8);const maxTop=Math.max(8,window.innerHeight-rect.height-8);menu.style.left=Math.min(Math.max(8,left),maxLeft)+"px";menu.style.top=Math.min(Math.max(8,top),maxTop)+"px";}
function selectArtifactForSide(side,artifactId){const state=window.AFKJ.state;if(!mixMap.isValidSide(side)||!artifactId)return;state.mixSides=mixMap.setSideArtifact(state.mixSides,side,artifactId,state.mixArenaMode);syncArtifactPickerButton(side);notifyMixBoardChange();}
function ensureMixArtifactMenu(){if(mixArtifactMenuEl){return mixArtifactMenuEl;}
mixArtifactMenuEl=document.createElement("div");mixArtifactMenuEl.id="mix-artifact-menu";mixArtifactMenuEl.className="mix-artifact-menu";mixArtifactMenuEl.hidden=true;mixArtifactMenuEl.setAttribute("role","listbox");document.body.appendChild(mixArtifactMenuEl);mixArtifactMenuEl.addEventListener("pointerdown",function(e){e.stopPropagation();});mixArtifactMenuEl.addEventListener("click",function(e){const item=e.target.closest(".mix-artifact-menu-item[data-artifact-id]");if(!item||item.disabled)return;e.preventDefault();e.stopPropagation();const side=mixArtifactMenuSide;const artId=item.dataset.artifactId;closeMixArtifactMenu(true);if(side&&artId){selectArtifactForSide(side,artId);}});mixArtifactMenuEl.addEventListener("keydown",function(e){if(!["ArrowDown","ArrowUp","Home","End","Tab"].includes(e.key))return;if(e.key==="Tab"){closeMixArtifactMenu(true);return;}
e.preventDefault();const options=Array.from(mixArtifactMenuEl.querySelectorAll("button:not(:disabled)"));const index=options.indexOf(document.activeElement);const next=e.key==="Home"?0:e.key==="End"?options.length-1:Math.max(0,Math.min(options.length-1,index+(e.key==="ArrowDown"?1:-1)));options[next]?.focus();});document.addEventListener("click",function(e){if(!mixArtifactMenuEl||mixArtifactMenuEl.hidden||mixArtifactMenuEl.contains(e.target)){return;}
if(mixArtifactMenuAnchor&&mixArtifactMenuAnchor.contains(e.target)){return;}
closeMixArtifactMenu(false);});document.addEventListener("keydown",function(e){if(e.key==="Escape"&&mixArtifactMenuEl&&!mixArtifactMenuEl.hidden){e.preventDefault();closeMixArtifactMenu(true);}});return mixArtifactMenuEl;}
function openMixArtifactMenu(side,anchorEl){const state=window.AFKJ.state;const artifacts=state.mixArtifacts||[];if(!artifacts.length||!anchorEl)return;if(mixArtifactMenuEl&&!mixArtifactMenuEl.hidden&&mixArtifactMenuSide===side){closeMixArtifactMenu(false);return;}
closeMixContextMenu();if(mixArtifactMenuAnchor){mixArtifactMenuAnchor.setAttribute("aria-expanded","false");}
const menu=ensureMixArtifactMenu();const sideState=state.mixSides&&state.mixSides[side];const currentId=mixMap.activeArtifactId(sideState,state.mixArenaMode);const sideLabel=side==="defense"?"Defense":"Attack";menu.setAttribute("aria-label",sideLabel+" side artifact");function renderOptions(list){return list.map(function(art){const label=art.name||art.id;const selected=art.id===currentId;const disabled=art.season===8&&state.mixArenaMode!=="seasonal";return('<button type="button" class="mix-artifact-menu-item'+
(selected?" is-selected":"")+'" role="option" data-artifact-id="'+
escapeHtml(art.id)+'" aria-selected="'+
(selected?"true":"false")+'" tabindex="-1"'+(disabled?' disabled aria-disabled="true"':"")+">"+
renderArtifactIcon(art)+'<span class="mix-artifact-name">'+
escapeHtml(label)+"</span></button>");}).join("");}
menu.innerHTML='<div role="group" aria-label="Starter Story"><div class="mix-artifact-menu-label" aria-hidden="true">Starter Story</div>'+
renderOptions(artifacts.filter((art)=>art.season!==8))+"</div>"+'<div class="mix-artifact-season" role="group" aria-label="Season 8"><div class="mix-artifact-menu-label" aria-hidden="true">Season 8</div>'+
renderOptions(artifacts.filter((art)=>art.season===8))+"</div>";mixArtifactMenuSide=side;mixArtifactMenuAnchor=anchorEl;anchorEl.setAttribute("aria-expanded","true");positionMixArtifactMenu(menu,anchorEl);const option=menu.querySelector(".is-selected")||menu.querySelector("button:not(:disabled)");option?.focus();}
function populateMixArtifactSelects(){const state=window.AFKJ.state;const artifacts=state.mixArtifacts||[];const optionsHtml=artifacts.map(function(art){const label=art.name||art.id;return('<option value="'+
escapeHtml(art.id)+'" data-season="'+(art.season===8?"8":"0")+'">'+
escapeHtml(label)+"</option>");}).join("");[{el:state.dom.mixArtifactAttack,side:"attack"},{el:state.dom.mixArtifactDefense,side:"defense"},].forEach(function(pair){if(!pair.el)return;pair.el.innerHTML=optionsHtml;});syncAllArtifactPickers();}
const supplementalNames={illusion:["Phraesto Illusion","Illusion"],lailah:["Lailah","Lailah"],"laser-turret-1":["Zanie Laser Turret 1","Turret 1"],"laser-turret-2":["Zanie Laser Turret 2","Turret 2"],};function getExtraUnitDisplay(occupant,state){if(!occupant||occupant.type==="hero")return null;const unit=occupant.unit;if(occupant.type==="phantimal"){const pet=(state.mixPhantimals||[]).flatMap((p)=>[p,p.supplemental]).find((p)=>p?.id===unit.id);return pet&&{name:pet.name,badge:"Phantimal",kind:"phantimal",portrait:pet.boardIcon||pet.portrait,isBoardIcon:!!pet.boardIcon};}
const[name,badge]=supplementalNames[unit.kind];const isBoardIcon=unit.kind.startsWith("laser-turret");return{name,badge,kind:unit.kind,isBoardIcon,portrait:isBoardIcon?"assets/icons/laser-turret.webp":utils.characterPortraitPath(state.heroBySlug[unit.owner]),};}
function renderFormationLinks(links,layout){return'<g class="mix-formation-links" aria-hidden="true">'+links.map((link)=>{const from=layout.tileByKey[link.from];const to=layout.tileByKey[link.to];if(!from||!to)return"";return`<line class="mix-formation-link mix-formation-link--${link.kind}" x1="${from.cx}" y1="${from.cy}" x2="${to.cx}" y2="${to.cy}"/>`;}).join("")+"</g>";}
function renderDirectionPip(marker,tile,size){const delta=mixMap.axialToPixel(marker.offset.dq,marker.offset.dr,size);const x=tile.cx+delta.x*0.39;const y=tile.cy+delta.y*0.39;const angle=Math.atan2(delta.y,delta.x)*180/Math.PI;return`<g class="mix-direction-pip${marker.active ? " is-active" : ""}" transform="translate(${x} ${y}) rotate(${angle})">
      <title>${escapeHtml(marker.label + " · " + marker.direction + (marker.active ? " · ally in position" : " · no ally"))}</title>
      <path d="M-5-5 5 0-5 5Z"/>
    </g>`;}
function renderMixHexMap(opts){const state=window.AFKJ.state;const container=state.dom.mixMapContainer;if(!container)return;const mapDef=getActiveMapDef();if(!mapDef){container.innerHTML='<div class="mix-map-loading">Loading arena map…</div>';return;}
const size=38;const layout=mixMap.computeMapLayout(mapDef,size,5);const playerSide=state.mixPlayerSide||"attack";const defsParts=[];const tileParts=[];const formation=mixTargeting.resolveFormationOverlay(state.mixSides,state.mixPhantimals);layout.tiles.forEach(function(tile){const side=mixMap.sideForTileType(tile.type);const occupant=side?mixMap.getTileOccupant(state.mixSides[side],tile.key):null;const isPlayerSide=side&&side===playerSide;const placement=occupant?.type==="hero"?occupant.unit:null;const hero=placement&&state.heroBySlug[placement.slug];const extra=getExtraUnitDisplay(occupant,state);const isElijah=hero&&(hero.slug==="twins"||hero.slug==="elijah-and-lailah");const moveTarget=!!(mixMoveSelection&&side===mixMoveSelection.side);const isSpecial=!!(tile.special&&tile.special.label);const isMarked=!!(hero&&isMarkedOnSide(side,hero.slug));const isHighlightSrc=!!(hero&&mixHighlightSource===hero.slug&&(!mixHighlightSourceSide||mixHighlightSourceSide===side));const isSelected=!!(occupant&&mixContextMenuEl&&!mixContextMenuEl.hidden&&mixContextSide===side&&mixContextTileKey===tile.key);const classes=["mix-hex-tile","mix-hex-tile--"+tile.type];if(tile.type==="wall"&&tile.breakable)classes.push("is-breakable");if(isPlayerSide)classes.push("is-player-side");if(isSpecial)classes.push("has-special");if(occupant)classes.push("is-occupied");if(extra||isElijah)classes.push("mix-hex-unit--"+(extra?extra.kind:"elijah"));if(formation.linkedTiles.has(tile.key))classes.push("is-stellar-linked");if(moveTarget)classes.push("is-move-target");if(isMarked||isHighlightSrc)classes.push("is-marked");if(isSelected)classes.push("is-selected");const tooltipLines=[];if(tile.type==="attacker")tooltipLines.push("Attack tile ("+tile.q+", "+tile.r+")");else if(tile.type==="defender")tooltipLines.push("Defense tile ("+tile.q+", "+tile.r+")");else if(tile.type==="wall")tooltipLines.push(tile.breakable?"Breakable wall obstacle":"Wall obstacle");else tooltipLines.push("Walkable tile ("+tile.q+", "+tile.r+")");if(isSpecial)tooltipLines.push("Special: "+tile.special.label);if(hero){const badge=mixMap.formatPlacementBadge(placement,getHeroModes(hero.slug));const badgeTip=badge.combined+(badge.modeLabel?" · "+badge.modeLabel:"");tooltipLines.push((isElijah?"Elijah":hero.name)+" · "+badgeTip+" (click/tap for options, double-click to remove, drag to move/swap)");}
if(extra)tooltipLines.push(extra.name+" (click/tap for options, drag to move/swap)");const markers=formation.directions.filter((marker)=>marker.source===tile.key);markers.forEach((marker)=>tooltipLines.push(marker.label+" "+marker.direction));const safeId="hex-clip-"+tile.key.replace(/[^a-zA-Z0-9_-]/g,"_");let inner="<title>"+
escapeHtml(tooltipLines.join(" · "))+"</title>"+'<polygon class="mix-hex-poly" points="'+
tile.points+'"/>';if(isSpecial&&!occupant){inner+='<circle class="mix-hex-special-dot" cx="'+
tile.cx.toFixed(1)+'" cy="'+
tile.cy.toFixed(1)+'" r="7"/>'+'<text class="mix-hex-special-text" x="'+
tile.cx.toFixed(1)+'" y="'+
(tile.cy+1).toFixed(1)+'" text-anchor="middle" dominant-baseline="central">✦</text>';}
if(hero||extra){const portraitPath=hero?utils.characterPortraitPath(hero):extra.portrait;const icon=extra?.isBoardIcon;const imgW=size*1.72;const imgH=size*(icon?2:2.35);const x=tile.cx-imgW/2;const y=tile.cy-size*(icon?1:1.25);defsParts.push('<clipPath id="'+
safeId+'"><polygon points="'+
tile.points+'"/></clipPath>');if(portraitPath){inner+='<image class="mix-hex-portrait" href="'+
escapeHtml(utils.assetUrl(portraitPath))+'" x="'+
x.toFixed(1)+'" y="'+
y.toFixed(1)+'" width="'+
imgW.toFixed(1)+'" height="'+
imgH.toFixed(1)+'" preserveAspectRatio="'+(icon?"xMidYMid meet":"xMidYMin slice")+'" clip-path="url(#'+
safeId+')"/>';}
if(isElijah||extra?.kind==="illusion"||extra?.kind==="lailah"){inner+='<polygon class="mix-hex-unit-tint" points="'+tile.points+'"/>';}
inner+='<polygon class="mix-hex-select-outer" points="'+
tile.points+'" pointer-events="none"/>'+'<polygon class="mix-hex-ring" points="'+
tile.points+'"/>';if(isSpecial){const dotCx=tile.cx-size*0.48;const dotCy=tile.cy-size*0.48;inner+='<circle class="mix-hex-special-dot" cx="'+
dotCx.toFixed(1)+'" cy="'+
dotCy.toFixed(1)+'" r="5" pointer-events="none"/>';}
const badge=extra?{combined:extra.badge,isDefault:true}:mixMap.formatPlacementBadge(placement,getHeroModes(hero.slug));if(isElijah)badge.combined="Elijah · "+badge.combined;const badgeY=tile.cy+size*0.48;const badgeW=Math.max(32,badge.combined.length*5.2+8);inner+='<g class="mix-hex-badge'+
(badge.isDefault?"":" is-non-default")+'" pointer-events="none">'+'<rect class="mix-hex-badge-bg" x="'+
(tile.cx-badgeW/2).toFixed(1)+'" y="'+
(badgeY-6.5).toFixed(1)+'" width="'+
badgeW.toFixed(1)+'" height="13" rx="6.5"/>'+'<text class="mix-hex-badge-text" x="'+
tile.cx.toFixed(1)+'" y="'+
(badgeY+0.5).toFixed(1)+'" text-anchor="middle" dominant-baseline="central">'+
escapeHtml(badge.combined)+"</text></g>";if(badge.mode){const modeX=tile.cx+size*0.5;const modeY=tile.cy-size*0.42;inner+='<g class="mix-hex-mode-badge" pointer-events="none">'+"<title>"+
escapeHtml(badge.modeLabel)+"</title>"+'<circle class="mix-hex-mode-bg" cx="'+
modeX.toFixed(1)+'" cy="'+
modeY.toFixed(1)+'" r="7.5"/>'+'<text class="mix-hex-mode-text" x="'+
modeX.toFixed(1)+'" y="'+
(modeY+0.5).toFixed(1)+'" text-anchor="middle" dominant-baseline="central">'+
escapeHtml(badge.mode)+"</text></g>";}
if(isMarked||isHighlightSrc){inner+='<g class="mix-hex-crown" transform="translate('+
(tile.cx-10).toFixed(1)+","+
(tile.cy-size*0.92).toFixed(1)+') scale(0.83)">'+'<path fill="#d4a017" stroke="#1f2937" stroke-width="1" d="'+
MIX_CROWN_BODY+'"/>'+'<rect fill="#d4a017" '+
MIX_CROWN_BAND+"/></g>";}}else if(tile.type==="wall"){inner+='<text class="mix-hex-wall-icon" x="'+
tile.cx.toFixed(1)+'" y="'+
(tile.cy+1).toFixed(1)+'" text-anchor="middle" dominant-baseline="central">'+
(tile.breakable?"◇":"✕")+"</text>";}
markers.forEach((marker)=>{inner+=renderDirectionPip(marker,tile,size);});tileParts.push('<g class="'+
classes.join(" ")+'" data-tile-key="'+
escapeHtml(tile.key)+'" data-tile-type="'+
escapeHtml(tile.type)+'"'+
(side?' data-side="'+escapeHtml(side)+'"':"")+
(hero?' data-slug="'+escapeHtml(hero.slug)+'"':"")+' tabindex="'+
(occupant||moveTarget?"0":"-1")+'" role="'+
(occupant||moveTarget?"button":"presentation")+'" aria-label="'+
escapeHtml(tooltipLines.join(" · "))+'">'+
inner+"</g>");});container.innerHTML='<svg class="mix-hex-svg" viewBox="'+
layout.viewBox+'" preserveAspectRatio="xMidYMid meet" role="group" aria-label="'+
escapeHtml(mapDef.name+" PVP arena hex map")+'">'+
(defsParts.length?"<defs>"+defsParts.join("")+"</defs>":"")+
tileParts.join("")+
renderFormationLinks(formation.links,layout)+"</svg>";if(!(opts&&opts.skipSobOverlay)){refreshMixSobOverlay();}}
function clearMixSobOverlay(){if(!mixTargeting)return;const container=window.AFKJ.state.dom.mixMapContainer;const svg=container&&container.querySelector(".mix-hex-svg");if(svg)mixTargeting.clearOverlay(svg);}
function refreshMixSobOverlay(){if(!mixTargeting)return;const state=window.AFKJ.state;const container=state.dom.mixMapContainer;const svg=container&&container.querySelector(".mix-hex-svg");if(!svg)return;if(!mixContextSide||!mixContextTileKey||!mixContextMenuEl||mixContextMenuEl.hidden){mixTargeting.clearOverlay(svg);return;}
const mapDef=getActiveMapDef();if(!mapDef){mixTargeting.clearOverlay(svg);return;}
mixTargeting.renderOverlay(svg,mapDef,state.mixSides,mixContextSide,mixContextTileKey,state.mixTargetingData,state.mixPhantimals);}
onContextOpen(function(){refreshMixSobOverlay();});onContextChange(function(){refreshMixSobOverlay();});onContextClose(function(){clearMixSobOverlay();});function renderMixSidebar(){const state=window.AFKJ.state;const dom=state.dom;if(dom.mixMapPreset&&state.mixMapId){dom.mixMapPreset.value=state.mixMapId;}
["attack","defense"].forEach(function(side){const sideState=state.mixSides[side]||{placements:{}};const count=mixMap.getSideSlugCount(state.mixSides,side);const countEl=side==="attack"?dom.mixSideCountAttack:dom.mixSideCountDefense;if(countEl){countEl.textContent=count+"/"+MIX_SLOT_COUNT;}
const bonusEl=side==="attack"?dom.mixFactionBonusAttack:dom.mixFactionBonusDefense;if(bonusEl){const bonus=mixMap.computeFactionBonus(sideState.placements,state.heroBySlug);bonusEl.textContent=bonus.pct>0?"Faction bonus: "+bonus.label+" ATK/HP ("+bonus.topGroup+")":"Faction bonus: 0%";bonusEl.classList.toggle("has-bonus",bonus.pct>0);}
syncArtifactPickerButton(side);});}
function renderMixSlots(){const state=window.AFKJ.state;state.mixSides=mixMap.reconcileBoardUnits(state.mixSides,getActiveMapDef(),state.mixArenaMode,state.heroBySlug,state.mixPhantimals||[]);renderMixHexMap();renderMixSidebar();syncArenaControls();}
const MIX_GRID_FADE_MS=200;function animateMixGridFadeIn(){const grid=window.AFKJ.state.dom.mixHeroGrid;if(!grid){return;}
requestAnimationFrame(function(){const shells=grid.querySelectorAll(".mix-hero-card-shell");shells.forEach(function(shell){shell.style.opacity="0";});requestAnimationFrame(function(){shells.forEach(function(shell){shell.classList.add("mix-sort-anim");shell.style.opacity="1";});setTimeout(function(){shells.forEach(function(shell){shell.classList.remove("mix-sort-anim");shell.style.opacity="";});},MIX_GRID_FADE_MS);});});}
function fadeOutMixGridThen(run){const grid=window.AFKJ.state.dom.mixHeroGrid;if(!grid){run();return;}
const shells=grid.querySelectorAll(".mix-hero-card-shell");if(!shells.length){run();return;}
shells.forEach(function(shell){shell.classList.add("mix-sort-anim");});requestAnimationFrame(function(){shells.forEach(function(shell){shell.style.opacity="0";});clearTimeout(mixGridFadeTimer);mixGridFadeTimer=setTimeout(function(){mixGridFadeTimer=null;run();},MIX_GRID_FADE_MS);});}
function renderMixGrid(){const state=window.AFKJ.state;const dom=state.dom;if(!dom.mixHeroGrid){return;}
const list=mixSortedPoolHeroes();const newOrder=list.map(function(h){return h.slug;});const orderChanged=mixGridOrder.join(",")!==newOrder.join(",");const hadShells=dom.mixHeroGrid.querySelectorAll(".mix-hero-card-shell").length>0;function applyMixGrid(fadeIn){mixGridOrder=newOrder;dom.mixHeroGrid.innerHTML=list.map(function(h){return renderMixHeroCard(h,{mixSource:"grid"});}).join("");if(dom.mixEmptyState){dom.mixEmptyState.classList.toggle("hidden",list.length>0);}
if(fadeIn){animateMixGridFadeIn();}
gridView.scheduleFitHeroCardNames();}
if(orderChanged&&hadShells){clearTimeout(mixGridFadeTimer);fadeOutMixGridThen(function(){applyMixGrid(true);});return;}
applyMixGrid(false);}
function notifyMixBoardChange(){window.AFKJ.mixSimUi?.handleBoardChange();mixBoardChangeListeners.forEach(function(fn){try{fn();}catch(err){}});}
function applySuggestedSide(side,winningSide,simulation,resolveBoard,suggestStats){const state=window.AFKJ.state;if(side!==state.mixPlayerSide||typeof resolveBoard!=="function")return false;const options=window.AFKJ.mixSimUi.stateArenaOptions(state);const next=resolveBoard(state.mixSides,side,getActiveMapDef(),options.mode,winningSide,state.heroBySlug,getHeroModes,state.mixPhantimals);if(!next)return false;state.mixSides=next;closeMixContextMenu();closeMixArtifactMenu(false);clearMixAlternativeHighlights();const placed=new Set(mixMap.getSideSlugs(next,side));for(const slug of mixMarkedBySide[side]){if(!placed.has(slug))mixMarkedBySide[side].delete(slug);}
renderMix();const signature=window.AFKJ.mixSimUi.computeBoardSignature(state.mixMapId,state.mixSides,options);window.AFKJ.mixSimUi.renderResultPanel(simulation,signature,options,state.mixSides);showMixFeedback(formatSuggestionFeedback(suggestStats),false,6000);return true;}
function renderMix(){mixMoveSelection=null;syncSlotsFromActiveSide();renderMixSlots();renderMixGrid();syncMixFocusButtons();notifyMixBoardChange();}
function syncMixFocusButtons(){const state=window.AFKJ.state;const toolbar=document.querySelector(".mix-focus-selector");if(!toolbar){return;}
toolbar.querySelectorAll(".mix-focus-btn").forEach(function(btn){const fKey=btn.dataset.focus;const active=!!state.mixFocus[fKey];btn.classList.toggle("active",active);btn.setAttribute("aria-pressed",active?"true":"false");});}
function buildMixHighlightMap(sourceSlug){const state=window.AFKJ.state;const hero=state.heroBySlug[sourceSlug];const map={};if(!hero||!hero.sections||!hero.sections.replacements){return map;}
hero.sections.replacements.forEach(function(cat){(cat.entries||[]).forEach(function(entry){if(!entry.slug){return;}
if(!map[entry.slug]){map[entry.slug]=[];}
if(map[entry.slug].indexOf(cat.category)===-1){map[entry.slug].push(cat.category);}});});return map;}
function getMixOverallReplacement(sourceSlug){const state=window.AFKJ.state;const hero=state.heroBySlug[sourceSlug];if(!hero||!hero.sections||!hero.sections.replacements){return null;}
const overall=hero.sections.replacements.find(function(cat){return cat.category==="Best overall replacement";});if(!overall||!overall.entries||!overall.entries.length){return null;}
return overall.entries[0];}
function ensureMixContextMenu(){if(mixContextMenuEl){return mixContextMenuEl;}
mixContextMenuEl=document.createElement("div");mixContextMenuEl.className="mix-context-menu";mixContextMenuEl.hidden=true;mixContextMenuEl.setAttribute("role","menu");document.body.appendChild(mixContextMenuEl);mixContextMenuEl.addEventListener("change",function(e){const sel=e.target.closest(".mix-context-menu-select[data-config-field]");if(!sel||!mixContextSide||!mixContextTileKey){return;}
e.stopPropagation();const field=sel.dataset.configField;const value=sel.value;const patch={};if(field==="ascension")patch.ascension=value;else if(field==="ex")patch.ex=value;else if(field==="mode")patch.mode=value;else return;const state=window.AFKJ.state;const res=mixMap.updatePlacementConfig(state.mixSides,mixContextSide,mixContextTileKey,patch);if(!res.ok){return;}
state.mixSides=res.mixSides;renderMixHexMap({skipSobOverlay:true});notifyMixBoardChange();emitContextChange(mixContextSide,mixContextTileKey,res.placement);});mixContextMenuEl.addEventListener("pointerdown",function(e){e.stopPropagation();});mixContextMenuEl.addEventListener("click",function(e){const menuBtn=e.target.closest(".mix-context-menu-item");if(!menuBtn||menuBtn.disabled){return;}
e.preventDefault();e.stopPropagation();if(mixContextGridSlug){handleMixGridContextAction(menuBtn.dataset.action);}else{handleMixContextAction(menuBtn.dataset.action);}});document.addEventListener("click",function(e){if(mixSuppressNextDocClick){mixSuppressNextDocClick=false;return;}
if(mixContextMenuEl&&!mixContextMenuEl.hidden&&!mixContextMenuEl.contains(e.target)){closeMixContextMenu();}});document.addEventListener("keydown",function(e){if(e.key==="Escape"){closeMixContextMenu();}});return mixContextMenuEl;}
function syncSelectedHexTileClass(){const state=window.AFKJ.state;const dom=state.dom;const activeOpen=!!(mixContextMenuEl&&!mixContextMenuEl.hidden&&mixContextSide&&mixContextTileKey);let selectedSlug=null;if(activeOpen){const placement=state.mixSides&&state.mixSides[mixContextSide]&&state.mixSides[mixContextSide].placements&&state.mixSides[mixContextSide].placements[mixContextTileKey];selectedSlug=placement?placement.slug:null;}
if(dom&&dom.mixMapContainer){dom.mixMapContainer.querySelectorAll(".mix-hex-tile.is-selected").forEach(function(el){el.classList.remove("is-selected");});if(activeOpen){const sel=dom.mixMapContainer.querySelector('.mix-hex-tile[data-side="'+mixContextSide+'"][data-tile-key="'+mixContextTileKey+'"]');if(sel){sel.classList.add("is-selected");const links=sel.parentNode?.querySelector(".mix-formation-links");if(links){sel.parentNode.insertBefore(sel,links);}}}}
if(dom&&dom.mixHeroGrid){dom.mixHeroGrid.querySelectorAll(".hero-card.hero-card--selected").forEach(function(el){el.classList.remove("hero-card--selected");});if(selectedSlug){const card=dom.mixHeroGrid.querySelector('.hero-card[data-slug="'+selectedSlug+'"]');if(card){card.classList.add("hero-card--selected");}}}}
function closeMixContextMenu(){const wasOpen=!!(mixContextMenuEl&&!mixContextMenuEl.hidden);if(mixContextMenuEl){mixContextMenuEl.hidden=true;}
mixContextSide=null;mixContextTileKey=null;mixContextMoveKey=null;mixContextGridSlug=null;syncSelectedHexTileClass();if(wasOpen){emitContextClose();}}
function getContextTarget(){const state=window.AFKJ.state;if(!mixContextSide||!mixContextTileKey)return null;const placement=state.mixSides[mixContextSide]&&state.mixSides[mixContextSide].placements[mixContextTileKey];if(!placement)return null;return{side:mixContextSide,tileKey:mixContextTileKey,placement:placement};}
function registerContextMenuExtension(fn){if(typeof fn==="function"){mixContextMenuExtensions.push(fn);}}
function positionMixContextMenuLeftOfMap(menu){const dom=window.AFKJ.state.dom;menu.hidden=false;menu.style.left="8px";menu.style.top="8px";const rect=menu.getBoundingClientRect();const container=dom&&dom.mixMapContainer;if(!container){return;}
const containerRect=container.getBoundingClientRect();const inset=10;const minLeft=containerRect.left+inset;const maxContainerLeft=Math.max(minLeft,containerRect.right-rect.width-inset);const left=Math.min(minLeft,maxContainerLeft);let top=containerRect.top+inset;if(top+rect.height>containerRect.bottom-inset){top=Math.max(containerRect.top+inset,containerRect.bottom-rect.height-inset);}
const maxLeft=Math.max(8,window.innerWidth-rect.width-8);const maxTop=Math.max(8,window.innerHeight-rect.height-8);menu.style.left=Math.min(Math.max(8,left),maxLeft)+"px";menu.style.top=Math.min(Math.max(8,top),maxTop)+"px";}
function positionMixContextMenu(menu,clientX,clientY){menu.hidden=false;menu.style.left=clientX+"px";menu.style.top=clientY+"px";const rect=menu.getBoundingClientRect();let left=clientX;let top=clientY;if(rect.right>window.innerWidth-8){left=clientX-rect.width;}
if(rect.bottom>window.innerHeight-8){top=clientY-rect.height;}
const maxLeft=Math.max(8,window.innerWidth-rect.width-8);const maxTop=Math.max(8,window.innerHeight-rect.height-8);menu.style.left=Math.min(Math.max(8,left),maxLeft)+"px";menu.style.top=Math.min(Math.max(8,top),maxTop)+"px";}
function mixContextMenuItem(label,iconKey,action,disabled){const isDisabled=!!disabled;return('<button type="button" class="mix-context-menu-item'+
(isDisabled?" mix-context-menu-item--disabled":"")+'" data-action="'+
escapeHtml(action)+'"'+
(isDisabled?" disabled":"")+">"+'<span class="mix-context-menu-icon">'+
(MIX_CONTEXT_ICONS[iconKey]||"")+"</span>"+
escapeHtml(label)+"</button>");}
function openMixHexContextMenu(side,tileKey,clientX,clientY){const state=window.AFKJ.state;const occupant=mixMap.getTileOccupant(state.mixSides[side],tileKey);if(!occupant)return;const moveKey=tileKey;if(occupant.type==="supplemental"){tileKey=mixMap.findTileKeyForSlug(state.mixSides,side,occupant.unit.owner);}
if(occupant.type==="phantimal"){const pet=getExtraUnitDisplay(occupant,state);if(!pet)return;closeMixArtifactMenu(false);closeMixContextMenu();const menu=ensureMixContextMenu();mixContextSide=side;mixContextTileKey=tileKey;mixContextMoveKey=moveKey;menu.innerHTML='<div class="mix-context-menu-title">'+escapeHtml(pet.name)+" · Phantimal</div>"+
mixContextMenuItem("Move on board","replace","move");positionMixContextMenu(menu,clientX,clientY);syncSelectedHexTileClass();refreshMixSobOverlay();return;}
const placement=state.mixSides[side]&&state.mixSides[side].placements&&state.mixSides[side].placements[tileKey];if(!placement||!placement.slug){return;}
const slug=placement.slug;closeMixArtifactMenu(false);const menu=ensureMixContextMenu();mixContextSide=side;mixContextTileKey=tileKey;mixContextMoveKey=moveKey;mixContextGridSlug=null;const hero=state.heroBySlug[slug];const heroModes=getHeroModes(slug);const currentAsc=placement.ascension!=null?placement.ascension:mixMap.DEFAULT_ASCENSION;const currentEx=placement.ex!=null?String(placement.ex):mixMap.DEFAULT_EX;const currentMode=placement.mode!=null?placement.mode:mixMap.getDefaultModeId(heroModes);const sideLabel=side==="defense"?"Defense":"Attack";const ascOptions=mixMap.ASCENSION_TIERS.map(function(t){return('<option value="'+
escapeHtml(t.id)+'"'+
(t.id===currentAsc?" selected":"")+">"+
escapeHtml(t.label)+"</option>");}).join("");const exOptions=mixMap.EX_TIERS.map(function(t){return('<option value="'+
escapeHtml(t.id)+'"'+
(t.id===currentEx?" selected":"")+">"+
escapeHtml(t.label)+"</option>");}).join("");let controlsHtml='<div class="mix-context-menu-controls">'+'<label class="mix-context-menu-field">'+'<span class="mix-context-menu-field-label">Ascension</span>'+'<select class="mix-context-menu-select" data-config-field="ascension" aria-label="Ascension">'+
ascOptions+"</select></label>"+'<label class="mix-context-menu-field">'+'<span class="mix-context-menu-field-label">EX / Ref.</span>'+'<select class="mix-context-menu-select" data-config-field="ex" aria-label="EX weapon or refinement">'+
exOptions+"</select></label>";if(mixMap.hasModes(heroModes)){const modeOptions=heroModes.map(function(m){return('<option value="'+
escapeHtml(m.id)+'"'+
(m.id===currentMode?" selected":"")+">"+
escapeHtml(m.label||m.id)+"</option>");}).join("");controlsHtml+='<label class="mix-context-menu-field">'+'<span class="mix-context-menu-field-label">Mode</span>'+'<select class="mix-context-menu-select" data-config-field="mode" aria-label="Prep mode">'+
modeOptions+"</select></label>";}
controlsHtml+="</div>";let html='<div class="mix-context-menu-header">'+
escapeHtml((hero?hero.name:slug)+" · "+sideLabel)+"</div>"+
controlsHtml;if(isMarkedOnSide(side,slug)){html+=mixContextMenuItem("Unmark","unmark","unmark");}else{html+=mixContextMenuItem("Mark","mark","mark");}
html+=mixContextMenuItem(mixHighlightSource===slug&&(!mixHighlightSourceSide||mixHighlightSourceSide===side)?"Unmark alternatives":"Highlight alternatives","highlight","highlight");if(getMixOverallReplacement(slug)){html+=mixContextMenuItem("Replace","replace","replace");}
html+=mixContextMenuItem("View character","view","view");html+=mixContextMenuItem("Move on board","replace","move");html+=mixContextMenuItem("Remove","remove","remove");menu.innerHTML=html;mixContextMenuExtensions.forEach(function(ext){try{ext(menu,{side:side,tileKey:tileKey,placement:placement,hero:hero});}catch(err){}});positionMixContextMenuLeftOfMap(menu);syncSelectedHexTileClass();emitContextOpen(side,tileKey,placement);}
function openMixGridContextMenu(slug,clientX,clientY){if(!slug){return;}
const state=window.AFKJ.state;const onActiveSide=!!mixSlottedSlugSet()[slug];if(mixContextSide&&mixContextTileKey&&mixContextMenuEl&&!mixContextMenuEl.hidden){emitContextClose();}
const menu=ensureMixContextMenu();mixContextSide=null;mixContextTileKey=null;mixContextGridSlug=slug;syncSelectedHexTileClass();const isReplacement=mixHighlightSource&&mixHighlightMap[slug];const zoneFull=mixMap.getSideSlugCount(state.mixSides,state.mixPlayerSide)>=MIX_SLOT_COUNT;const addDisabled=onActiveSide||(!isReplacement&&zoneFull);let html=mixContextMenuItem("View character","view","grid-view");html+=mixContextMenuItem(isReplacement?"Replace":"Add",isReplacement?"replace":"add",isReplacement?"grid-replace":"grid-add",addDisabled);menu.innerHTML=html;positionMixContextMenu(menu,clientX,clientY);}
function removePlacedMixHero(side,tileKey){const slug=window.AFKJ.state.mixSides[side]?.placements[tileKey]?.slug;if(!slug)return;closeMixContextMenu();removeSlugFromMixSlots(slug,side);renderMix();focusMixTile(side,tileKey);}
function handleMixGridContextAction(action){const slug=mixContextGridSlug;closeMixContextMenu();if(!slug){return;}
if(action==="grid-view"){window.AFKJ.router.navigateTo(utils.heroUrl(slug));return;}
if(action==="grid-replace"){tryReplaceHighlightedAlternative(slug);return;}
if(action==="grid-add"){addHeroToMixZone(slug);}}
function handleMixContextAction(action){if(action==="move"&&mixContextSide&&mixContextMoveKey){mixMoveSelection={side:mixContextSide,tileKey:mixContextMoveKey};closeMixContextMenu();renderMixHexMap();focusMixTile(mixMoveSelection.side,mixMoveSelection.tileKey);showMixFeedback("Choose a tile on this side to move or swap. Use the arrow keys to browse tiles or Escape to cancel.",false);return;}
const state=window.AFKJ.state;const side=mixContextSide||state.mixPlayerSide||"attack";const key=mixContextTileKey;const placement=key&&state.mixSides[side]&&state.mixSides[side].placements[key];const slug=placement?placement.slug:null;closeMixContextMenu();if(!slug||!key){return;}
if(action==="view"){window.AFKJ.router.navigateTo(utils.heroUrl(slug));return;}
if(action==="mark"){if(!mixMarkedBySide[side])mixMarkedBySide[side]=new Set();mixMarkedBySide[side].add(slug);renderMix();return;}
if(action==="unmark"){if(mixMarkedBySide[side])mixMarkedBySide[side].delete(slug);renderMix();return;}
if(action==="highlight"){if(mixHighlightSource===slug&&(!mixHighlightSourceSide||mixHighlightSourceSide===side)){clearMixAlternativeHighlights();}else{mixHighlightSource=slug;mixHighlightSourceSide=side;mixHighlightMap=buildMixHighlightMap(slug);}
renderMix();return;}
if(action==="replace"){const rep=getMixOverallReplacement(slug);if(!rep||!rep.slug){return;}
const mapDef=getActiveMapDef();const res=mixMap.replaceHeroAtTile(state.mixSides,mapDef,side,key,rep.slug,defaultPlacementOverrides(rep.slug,side));if(!res.ok){showMixFeedback(describeRejectReason(res.reason,side),true);return;}
state.mixSides=res.mixSides;if(mixMarkedBySide[side])mixMarkedBySide[side].delete(slug);if(mixHighlightSource===slug&&(!mixHighlightSourceSide||mixHighlightSourceSide===side)){clearMixAlternativeHighlights();}
syncSlotsFromActiveSide();renderMix();return;}
if(action==="remove"){removePlacedMixHero(side,key);}}
function clearHexDragGhost(){if(mixHexDragGhostEl&&mixHexDragGhostEl.parentNode){mixHexDragGhostEl.parentNode.removeChild(mixHexDragGhostEl);}
mixHexDragGhostEl=null;}
function isPointOverMixMap(x,y){const dom=window.AFKJ.state.dom;if(!dom||!dom.mixMapContainer)return false;const rect=dom.mixMapContainer.getBoundingClientRect();return x>=rect.left&&x<=rect.right&&y>=rect.top&&y<=rect.bottom;}
function showHexDragGhost(hero,x,y,initialMode,sourceCardEl,extra){clearHexDragGhost();if(!hero)return;const el=document.createElement("div");el.className="mix-hex-drag-ghost";el.dataset.ghostMode=initialMode||"hex";el.setAttribute("aria-hidden","true");const hexWrap=document.createElement("div");hexWrap.className="mix-drag-ghost-hex";const portrait=extra?extra.portrait:utils.characterPortraitPath(hero);const clipId="mix-drag-hex-clip";const hexPts="36,2 68,20 68,56 36,74 4,56 4,20";let svgHtml='<svg viewBox="0 0 72 76" width="72" height="76">'+'<defs><clipPath id="'+clipId+'"><polygon points="'+hexPts+'"/></clipPath></defs>'+'<polygon class="mix-drag-ghost-hex-bg" points="'+hexPts+'"/>';if(portrait){svgHtml+='<image href="'+
escapeHtml(utils.assetUrl(portrait))+'" x="4" y="-10" width="64" height="88" preserveAspectRatio="xMidYMin slice" clip-path="url(#'+
clipId+')"/>';}else{svgHtml+='<text x="36" y="39" text-anchor="middle" dominant-baseline="central" font-size="16" font-weight="700" fill="currentColor">'+
escapeHtml(hero.name.slice(0,2))+"</text>";}
svgHtml+='<polygon class="mix-drag-ghost-hex-ring" points="'+hexPts+'"/></svg>';hexWrap.innerHTML=svgHtml;el.appendChild(hexWrap);const cardWrap=document.createElement("div");cardWrap.className="mix-drag-ghost-card";if(sourceCardEl){const clone=sourceCardEl.cloneNode(true);clone.removeAttribute("tabindex");clone.style.margin="0";cardWrap.appendChild(clone);}else if(!extra){cardWrap.innerHTML=renderMixHeroCard(hero,{mixSource:"ghost",draggable:false});}
el.appendChild(cardWrap);el.style.left=x+"px";el.style.top=y+"px";document.body.appendChild(el);mixHexDragGhostEl=el;}
function updateDragGhostPositionAndMode(x,y,hexOnly=false){if(!mixHexDragGhostEl)return;mixHexDragGhostEl.style.left=x+"px";mixHexDragGhostEl.style.top=y+"px";mixHexDragGhostEl.dataset.ghostMode=hexOnly||isPointOverMixMap(x,y)?"hex":"card";}
function clearHexDragHighlights(rootEl){if(!rootEl)return;rootEl.querySelectorAll(".mix-hex-tile.is-drop-valid, .mix-hex-tile.is-drop-invalid, .mix-hex-tile.is-dragging").forEach(function(el){el.classList.remove("is-drop-valid","is-drop-invalid","is-dragging");});}
function syncArenaControls(preserveNumericInput){const state=window.AFKJ.state;const equipment=document.getElementById("mix-equipment");if(!equipment)return;const seasonal=state.mixArenaMode==="seasonal";document.getElementById("mix-arena-switch")?.setAttribute("aria-checked",String(seasonal));equipment.disabled=!seasonal;const level=state.mixEquipmentLevel;document.getElementById("mix-equipment-slider").value=level;const numeric=document.getElementById("mix-equipment-number");numeric.disabled=!seasonal;if(!preserveNumericInput)numeric.value=level;const phase=mixMap.equipmentPhase(level);const output=document.getElementById("mix-equipment-phase");const message=phase.label+" · Artifact +"+phase.artifact+" · Phantimal Lv. "+phase.phantimal+" · Charms: "+phase.charm;if(output.textContent!==message)output.textContent=message;document.querySelectorAll("#mix-equipment [data-equipment-phase]").forEach((btn)=>{const active=btn.dataset.equipmentPhase===phase.label;btn.classList.toggle("is-active",active);if(active)btn.setAttribute("aria-current","true");else btn.removeAttribute("aria-current");});}
function focusMixTile(side,key){window.AFKJ.state.dom.mixMapContainer?.querySelector(`.mix-hex-tile[data-side="${side}"][data-tile-key="${key}"]`)?.focus();}
function finishMixMove(targetKey){const state=window.AFKJ.state;const source=mixMoveSelection;mixMoveSelection=null;if(targetKey){const result=mixMap.moveOrSwapHero(state.mixSides,getActiveMapDef(),source.side,source.tileKey,targetKey);if(result.ok)state.mixSides=result.mixSides;syncSlotsFromActiveSide();showMixFeedback(result.ok?"Position updated.":describeRejectReason(result.reason,source.side),!result.ok);}else{showMixFeedback("",false);}
renderMix();focusMixTile(source.side,targetKey||source.tileKey);}
function initArenaControls(){const state=window.AFKJ.state;const equipment=document.getElementById("mix-equipment");const arenaSwitch=document.getElementById("mix-arena-switch");if(!equipment||!arenaSwitch)return;function setLevel(value,preserveNumericInput=false){if(state.mixArenaMode!=="seasonal")return;state.mixEquipmentLevel=mixMap.clampEquipmentLevel(value);syncArenaControls(preserveNumericInput);notifyMixBoardChange();}
arenaSwitch.addEventListener("click",()=>{state.mixArenaMode=state.mixArenaMode==="seasonal"?"classic":"seasonal";closeMixContextMenu();closeMixArtifactMenu(false);renderMix();});equipment.addEventListener("click",(e)=>{const tick=e.target.closest("[data-equipment-level]");if(tick)setLevel(tick.dataset.equipmentLevel);});const slider=document.getElementById("mix-equipment-slider");const numeric=document.getElementById("mix-equipment-number");slider.addEventListener("input",()=>setLevel(mixMap.snapEquipmentLevel(slider.value)));numeric.addEventListener("input",()=>{if(numeric.value!=="")setLevel(numeric.value,true);});numeric.addEventListener("change",()=>setLevel(numeric.value||state.mixEquipmentLevel));numeric.addEventListener("blur",()=>syncArenaControls());syncArenaControls();}
function initMixInteractions(){const state=window.AFKJ.state;const dom=state.dom;if(!dom.mixView){return;}
initArenaControls();const mixFocusSelector=dom.mixView.querySelector(".mix-focus-selector");if(mixFocusSelector){mixFocusSelector.addEventListener("click",function(e){const btn=e.target.closest(".mix-focus-btn");if(!btn){return;}
const key=btn.dataset.focus;if(key&&Object.prototype.hasOwnProperty.call(state.mixFocus,key)){state.mixFocus[key]=!state.mixFocus[key];}
syncMixFocusButtons();loadMixData().then(renderMix).catch(function(err){showMixFeedback((err&&err.message)||"Failed to load map data.",true);});});}
if(dom.mixMapPreset){dom.mixMapPreset.addEventListener("change",function(){const nextId=dom.mixMapPreset.value;if(!nextId||nextId===state.mixMapId)return;const nextMap=mixMap.getMapById(state.mixMapsData,nextId);if(!nextMap)return;state.mixMapId=nextMap.id;state.mixSides=mixMap.remapSidesToMap(state.mixSides,nextMap);closeMixContextMenu();closeMixArtifactMenu(false);syncSlotsFromActiveSide();showMixFeedback("Switched to "+nextMap.name+".",false);renderMix();});}
[{el:dom.mixArtifactAttack,side:"attack"},{el:dom.mixArtifactDefense,side:"defense"},].forEach(function(pair){if(pair.el){pair.el.addEventListener("change",function(){selectArtifactForSide(pair.side,pair.el.value);});}
const btn=getArtifactButtonEl(pair.side);if(btn){btn.addEventListener("click",function(e){e.preventDefault();e.stopPropagation();openMixArtifactMenu(pair.side,btn);});}});syncAllArtifactPickers();const saveSetupBtn=document.getElementById("mix-save-setup-btn");const loadSetupBtn=document.getElementById("mix-load-setup-btn");const loadSetupInput=document.getElementById("mix-load-setup-input");if(saveSetupBtn){saveSetupBtn.addEventListener("click",function(){const mapId=state.mixMapId||mixMap.DEFAULT_MAP_ID;const payload=mixMap.serializeMapSetup(mapId,state.mixPlayerSide,state.mixSides,{mode:state.mixArenaMode,equipmentLevel:state.mixEquipmentLevel});const json=JSON.stringify(payload,null,2);const blob=new Blob([json],{type:"application/json"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="afkj-pvp-setup-"+mapId+".json";document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(url);},1000);showMixFeedback("Saved setup to "+a.download+".",false);});}
if(loadSetupBtn&&loadSetupInput){loadSetupBtn.addEventListener("click",function(){loadSetupInput.click();});loadSetupInput.addEventListener("change",function(){const file=loadSetupInput.files&&loadSetupInput.files[0];if(!file)return;let loadStage="data";loadMixData().then(function(){loadStage="file";return file.text();}).then(function(text){const knownSlugs=state.heroBySlug&&Object.keys(state.heroBySlug).length?Object.keys(state.heroBySlug):null;const parsed=mixMap.parseMapSetup(text,state.mixMapsData,knownSlugs);if(!parsed.ok){showMixFeedback(parsed.error||"Could not load setup file.",true);return;}
state.mixMapId=parsed.mapId;state.mixSides=parsed.mixSides;state.mixArenaMode=parsed.mode;state.mixEquipmentLevel=parsed.equipmentLevel;mixMarkedBySide.attack.clear();mixMarkedBySide.defense.clear();clearMixAlternativeHighlights();closeMixContextMenu();closeMixArtifactMenu(false);syncSlotsFromActiveSide();renderMix();const loadedMap=getActiveMapDef();showMixFeedback("Loaded setup"+(loadedMap?" ("+loadedMap.name+")":"")+".",false);}).catch(function(err){if(loadStage==="data"){showMixFeedback((err&&err.message)||"Failed to load map data.",true);}else{showMixFeedback("Failed to read setup file.",true);}}).finally(function(){loadSetupInput.value="";});});}
if(dom.mixClearSideBtn){dom.mixClearSideBtn.addEventListener("click",function(){const side=state.mixPlayerSide||"attack";state.mixSides=mixMap.clearSide(state.mixSides,side);if(mixMarkedBySide[side])mixMarkedBySide[side].clear();if(mixHighlightSourceSide===side)clearMixAlternativeHighlights();closeMixContextMenu();syncSlotsFromActiveSide();showMixFeedback("Cleared Attack side.",false);renderMix();});}
if(dom.mixClearAllBtn){dom.mixClearAllBtn.addEventListener("click",function(){state.mixSides=mixMap.clearAllSides(state.mixSides);mixMarkedBySide.attack.clear();mixMarkedBySide.defense.clear();clearMixAlternativeHighlights();closeMixContextMenu();syncSlotsFromActiveSide();showMixFeedback("Cleared both sides.",false);renderMix();});}
dom.mixView.addEventListener("dragstart",function(e){if(state.viewMode!=="map"){return;}
if(e.target&&e.target.closest&&e.target.closest("#mix-hero-grid")){e.preventDefault();}});dom.mixView.addEventListener("dragover",function(e){if(state.viewMode!=="map"){return;}
const hexTile=e.target.closest(".mix-hex-tile");clearHexDragHighlights(dom.mixView);if(hexTile){const side=hexTile.dataset.side;if(side){e.preventDefault();e.dataTransfer.dropEffect="move";hexTile.classList.add("is-drop-valid");}else{hexTile.classList.add("is-drop-invalid");}}});dom.mixView.addEventListener("dragleave",function(e){const related=e.relatedTarget;if(related&&dom.mixView.contains(related)){return;}
clearHexDragHighlights(dom.mixView);});dom.mixView.addEventListener("drop",function(e){if(state.viewMode!=="map"){return;}
e.preventDefault();clearHexDragHighlights(dom.mixView);const slug=e.dataTransfer.getData("text/plain");if(!slug){return;}
const hexTile=e.target.closest(".mix-hex-tile");if(hexTile){const side=hexTile.dataset.side;const tileKey=hexTile.dataset.tileKey;if(side&&tileKey){placeHeroOnMapTile(slug,side,tileKey);}else{showMixFeedback("Drop onto an Attack or Defense tile.",true);}}});dom.mixMapContainer?.addEventListener("dblclick",function(e){if(state.viewMode!=="map"||mixMoveSelection)return;const tile=e.target.closest(".mix-hex-tile[data-slug]");if(!tile)return;e.preventDefault();removePlacedMixHero(tile.dataset.side,tile.dataset.tileKey);});function finishMixPointerDrag(){const drag=mixPointerDrag;mixPointerDrag=null;if(drag&&drag.el){drag.el.classList.remove("is-dragging");}
clearHexDragGhost();clearHexDragHighlights(dom.mixMapContainer);return drag;}
dom.mixView.addEventListener("pointerdown",function(e){if(state.viewMode!=="map"||e.button!==0){return;}
const hexTile=e.target.closest(".mix-hex-tile.is-occupied");if(mixMoveSelection&&e.target.closest(".mix-hex-tile")){const target=e.target.closest(".mix-hex-tile");e.preventDefault();if(target.dataset.side===mixMoveSelection.side)finishMixMove(target.dataset.tileKey);return;}
if(hexTile&&hexTile.dataset.side&&hexTile.dataset.tileKey){mixPointerDrag={source:"hex",side:hexTile.dataset.side,tileKey:hexTile.dataset.tileKey,slug:hexTile.dataset.slug,startX:e.clientX,startY:e.clientY,dragging:false,el:hexTile,};if(hexTile.setPointerCapture){try{hexTile.setPointerCapture(e.pointerId);}catch(err){}}
return;}
const card=e.target.closest("#mix-hero-grid .hero-card");if(!card){mixPointerDrag=null;return;}
e.preventDefault();mixPointerDrag={source:"grid",slug:card.dataset.slug,el:card,startX:e.clientX,startY:e.clientY,dragging:false,};});window.addEventListener("pointermove",function(e){if(state.viewMode!=="map"||!mixPointerDrag){return;}
const drag=mixPointerDrag;const isHex=drag.source==="hex";const dx=e.clientX-drag.startX;const dy=e.clientY-drag.startY;if(!drag.dragging&&dx*dx+dy*dy>36){closeMixContextMenu();drag.dragging=true;if(drag.el){drag.el.classList.add("is-dragging");}
const occupant=isHex?mixMap.getTileOccupant(state.mixSides[drag.side],drag.tileKey):null;const extra=isHex?getExtraUnitDisplay(occupant,state):null;showHexDragGhost(extra||state.heroBySlug[drag.slug],e.clientX,e.clientY,isPointOverMixMap(e.clientX,e.clientY)?"hex":"card",isHex?null:drag.el,isHex?extra:undefined);}
if(!drag.dragging){return;}
updateDragGhostPositionAndMode(e.clientX,e.clientY,isHex?!drag.slug:undefined);clearHexDragHighlights(dom.mixMapContainer);if(isHex&&drag.el){drag.el.classList.add("is-dragging");}
const under=document.elementFromPoint(e.clientX,e.clientY);const destTile=under&&under.closest?under.closest(".mix-hex-tile"):null;if(destTile&&(!isHex||destTile!==drag.el)){const isValid=isHex?destTile.dataset.side===drag.side:!!destTile.dataset.side;destTile.classList.add(isValid?"is-drop-valid":"is-drop-invalid");}});window.addEventListener("pointerup",function(e){if(state.viewMode!=="map"){finishMixPointerDrag();return;}
if(!mixPointerDrag){return;}
const drag=finishMixPointerDrag();if(drag.source==="hex"){if(drag.dragging){const under=document.elementFromPoint(e.clientX,e.clientY);const destTile=under&&under.closest?under.closest(".mix-hex-tile"):null;if(!destTile){return;}
const toKey=destTile.dataset.tileKey;const destSide=destTile.dataset.side;if(!destSide||destSide!==drag.side){showMixFeedback("Can only move or swap on the same side.",true);return;}
const mapDef=getActiveMapDef();const res=mixMap.moveOrSwapHero(state.mixSides,mapDef,drag.side,drag.tileKey,toKey);if(!res.ok){showMixFeedback(describeRejectReason(res.reason,drag.side),true);return;}
state.mixSides=res.mixSides;syncSlotsFromActiveSide();showMixFeedback("",false);renderMix();return;}
e.preventDefault();e.stopPropagation();if(e.pointerType==="touch"){const now=Date.now();const lastTap=state.mixSlotLastTap;const threshold=window.AFKJ.config?.MIX_SLOT_DOUBLE_TAP_MS||400;if(lastTap&&lastTap.side===drag.side&&lastTap.tileKey===drag.tileKey&&now-lastTap.time<=threshold){state.mixSlotLastTap=null;removePlacedMixHero(drag.side,drag.tileKey);return;}
state.mixSlotLastTap={side:drag.side,tileKey:drag.tileKey,time:now};}
mixSuppressNextDocClick=true;setTimeout(function(){mixSuppressNextDocClick=false;},0);openMixHexContextMenu(drag.side,drag.tileKey,e.clientX,e.clientY);return;}
if(drag.dragging){const under=document.elementFromPoint(e.clientX,e.clientY);const destTile=under&&under.closest?under.closest(".mix-hex-tile"):null;if(destTile){const side=destTile.dataset.side;const tileKey=destTile.dataset.tileKey;if(side&&tileKey){placeHeroOnMapTile(drag.slug,side,tileKey);}else{showMixFeedback("Drop onto an Attack or Defense tile.",true);}}
return;}
const card=e.target&&e.target.closest?e.target.closest("#mix-hero-grid .hero-card"):null;if(!card||card.dataset.slug!==drag.slug){return;}
const dx=e.clientX-drag.startX;const dy=e.clientY-drag.startY;if(dx*dx+dy*dy>36){return;}
e.preventDefault();if(!tryReplaceHighlightedAlternative(drag.slug)){addHeroToMixZone(drag.slug);}});window.addEventListener("pointercancel",finishMixPointerDrag);dom.mixView.addEventListener("contextmenu",function(e){if(state.viewMode!=="map"){return;}
const hexTile=e.target.closest(".mix-hex-tile.is-occupied");if(hexTile&&hexTile.dataset.side&&hexTile.dataset.tileKey){e.preventDefault();e.stopPropagation();openMixHexContextMenu(hexTile.dataset.side,hexTile.dataset.tileKey,e.clientX,e.clientY);return;}
const gridCard=e.target.closest("#mix-hero-grid .hero-card");if(gridCard&&gridCard.dataset.slug){e.preventDefault();e.stopPropagation();openMixGridContextMenu(gridCard.dataset.slug,e.clientX,e.clientY);}});dom.mixView.addEventListener("keydown",function(e){if(state.viewMode!=="map"){return;}
if(e.key==="Escape"&&mixMoveSelection){e.preventDefault();finishMixMove(null);return;}
if(mixMoveSelection&&["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e.key)){const tiles=Array.from(dom.mixMapContainer.querySelectorAll(".mix-hex-tile.is-move-target"));const index=tiles.indexOf(e.target);if(index>=0){e.preventDefault();const direction=e.key==="ArrowUp"||e.key==="ArrowLeft"?-1:1;tiles[(index+direction+tiles.length)%tiles.length].focus();}
return;}
if(e.key!=="Enter"&&e.key!==" "){return;}
if(mixMoveSelection){const dest=e.target.closest(".mix-hex-tile.is-move-target");if(dest?.dataset.side===mixMoveSelection.side){e.preventDefault();finishMixMove(dest.dataset.tileKey);}
return;}
const hexTile=e.target.closest(".mix-hex-tile.is-occupied");if(!hexTile||!hexTile.dataset.side||!hexTile.dataset.tileKey){return;}
e.preventDefault();e.stopPropagation();const rect=hexTile.getBoundingClientRect();openMixHexContextMenu(hexTile.dataset.side,hexTile.dataset.tileKey,rect.left+rect.width/2,rect.top+rect.height/2);mixContextMenuEl?.querySelector('[data-action="move"]')?.focus();});ensureMixContextMenu();if(window.AFKJ.mixSimUi){window.AFKJ.mixSimUi.init();}}
window.AFKJ.views.mix={loadMixData:loadMixData,showMixFeedback:showMixFeedback,mixSlottedSlugSet:mixSlottedSlugSet,removeSlugFromMixSlots:removeSlugFromMixSlots,clearMixAlternativeHighlights:clearMixAlternativeHighlights,tryReplaceHighlightedAlternative:tryReplaceHighlightedAlternative,addHeroToMixZone:addHeroToMixZone,placeHeroOnMapTile:placeHeroOnMapTile,synergyScoreForPair:synergyScoreForPair,mixHasGrouper:mixHasGrouper,mixGroupingUplift:mixGroupingUplift,mixDistinctAlliesBonus:mixDistinctAlliesBonus,mixProtectionCorrection:mixProtectionCorrection,mixBestTileAssignment:mixBestTileAssignment,mixTileBuffCorrection:mixTileBuffCorrection,getQualifyingMixFactions:getQualifyingMixFactions,mixHeroSkillTags:mixHeroSkillTags,mixHeroBehaviorTags:mixHeroBehaviorTags,computeMixSpeedBonus:computeMixSpeedBonus,computeMixFocusBonus:computeMixFocusBonus,computeMixScore:computeMixScore,getMixCompositionConfig:getMixCompositionConfig,getMixSlottedCoreRoles:getMixSlottedCoreRoles,getMixMissingCoreRoles:getMixMissingCoreRoles,mixCompositionUrgencyMultiplier:mixCompositionUrgencyMultiplier,computeDamageDealerCarryScores:computeDamageDealerCarryScores,computeMixCompositionBonus:computeMixCompositionBonus,mixRawRoleProminence:mixRawRoleProminence,resolvePrydwenTierRank:resolvePrydwenTierRank,roleProminenceTierPoints:roleProminenceTierPoints,mixCombinedRoleProminenceRaw:mixCombinedRoleProminenceRaw,normalizeScores:normalizeScores,computeNormalizedRoleBonuses:computeNormalizedRoleBonuses,computeNormalizedTierBonuses:computeNormalizedTierBonuses,mixPoolHeroes:mixPoolHeroes,mixSortedPoolHeroes:mixSortedPoolHeroes,renderMixHeroCard:renderMixHeroCard,renderMixSlots:renderMixSlots,renderMixHexMap:renderMixHexMap,renderMixSidebar:renderMixSidebar,renderMixGrid:renderMixGrid,renderMix:renderMix,applySuggestedSide:applySuggestedSide,formatSuggestionFeedback:formatSuggestionFeedback,syncMixFocusButtons:syncMixFocusButtons,buildMixHighlightMap:buildMixHighlightMap,getMixOverallReplacement:getMixOverallReplacement,closeMixContextMenu:closeMixContextMenu,openMixHexContextMenu:openMixHexContextMenu,openMixGridContextMenu:openMixGridContextMenu,getContextTarget:getContextTarget,onContextOpen:onContextOpen,onContextChange:onContextChange,onContextClose:onContextClose,onBoardChange:onBoardChange,registerContextMenuExtension:registerContextMenuExtension,initMixInteractions:initMixInteractions,};})();window.AFKJ=window.AFKJ||{};(function(){const utils=window.AFKJ.utils;const config=window.AFKJ.config;const chips=window.AFKJ.chips;const tiers=window.AFKJ.tiers;const skills=window.AFKJ.skills;const markdown=window.AFKJ.markdown;const gridView=window.AFKJ.views.grid;const escapeHtml=utils.escapeHtml.bind(utils);const BENEFIT_MAX_STARS=5;const BENEFIT_MIN_STARS=1;const BENEFIT_STAR="⭐";function clampBenefitRating(scoreRating){const rating=Number(scoreRating);if(!isFinite(rating)){return 0;}
return Math.max(BENEFIT_MIN_STARS,Math.min(BENEFIT_MAX_STARS,rating));}
function boxedRatingIconCount(rating){const clamped=clampBenefitRating(rating);if(!clamped){return 0;}
return Math.max(BENEFIT_MIN_STARS,Math.min(BENEFIT_MAX_STARS,Math.round(clamped)));}
function renderCompactRatingIcons(filledCount,glyph){const emptyCount=BENEFIT_MAX_STARS-filledCount;let html="";for(let i=0;i<BENEFIT_MAX_STARS;i++){if(i<emptyCount){html+='<span class="compact-rating-icon compact-rating-icon--empty" aria-hidden="true"></span>';}else{html+='<span class="compact-rating-icon" aria-hidden="true">'+
glyph+"</span>";}}
return html;}
function renderBoxedCompactScore(filledCount,glyph,tooltip,modifierClass){if(!filledCount||!glyph){return"";}
const classes="hero-compact-score hero-compact-score--boxed";return('<div class="'+
classes+
(modifierClass?" "+modifierClass:"")+'" title="'+
escapeHtml(tooltip)+'" aria-label="'+
escapeHtml(tooltip)+'">'+
renderCompactRatingIcons(filledCount,glyph)+"</div>");}
function beneficiaryScoreTooltip(scoreRating){const clamped=clampBenefitRating(scoreRating);if(!clamped){return"Benefit rating out of 5";}
return"Benefit rating: "+clamped.toFixed(1)+" out of 5";}
function renderBeneficiaryScore(scoreRating){const count=boxedRatingIconCount(scoreRating);return renderBoxedCompactScore(count,BENEFIT_STAR,beneficiaryScoreTooltip(scoreRating));}
function replacementScoreRating(score){const value=Number(score);if(!isFinite(value)||value<=0){return BENEFIT_MIN_STARS;}
return Math.max(BENEFIT_MIN_STARS,Math.min(BENEFIT_MAX_STARS,BENEFIT_MIN_STARS+(BENEFIT_MAX_STARS-BENEFIT_MIN_STARS)*value));}
function replacementRatingIconCount(score){return boxedRatingIconCount(replacementScoreRating(score));}
function replacementScoreTooltip(score){const value=Number(score);if(!isFinite(value)){return"Replacement fit";}
return"Replacement fit: "+Math.round(value*100)+"%";}
function renderReplacementScore(score,categoryLabel){const icon=replacementCategoryIcon(categoryLabel);const count=replacementRatingIconCount(score);const glyph=icon||"•";return renderBoxedCompactScore(count,glyph,replacementScoreTooltip(score),"hero-compact-score--replacement");}
function renderHeroCompactCard(slug,name,bodyHtml,footerHtml,headerHtml){const hero=window.AFKJ.state.heroBySlug[slug];const factionKey=hero?utils.factionDataKey(hero.faction):"";const portraitHero=hero||{name:name,faction:""};const portraitHtml=gridView.renderHeroPortrait(portraitHero,"compact-portrait");return('<article class="hero-compact-card afkj-box afkj-box-sm" data-slug="'+
escapeHtml(slug)+'" data-faction="'+
escapeHtml(factionKey)+'" tabindex="0" role="link" aria-label="'+
escapeHtml(name)+'">'+'<div class="hero-compact-portrait-wrap">'+
portraitHtml+"</div>"+'<div class="hero-compact-body">'+'<div class="hero-compact-header">'+'<div class="hero-compact-name">'+
utils.linkifyHero(name,slug)+"</div>"+
(headerHtml||"")+"</div>"+
(bodyHtml||"")+
(footerHtml||"")+"</div></article>");}
function renderHeroRowList(items,layoutClass){if(!items.length){return"";}
return('<div class="hero-row-list'+
(layoutClass?" "+layoutClass:"")+'">'+
items.join("")+"</div>");}
function parseSkillOverviewMetricEntry(entry){const match=entry.trim().match(/^(.+?)\s+`(high|average|low|slow|fast)`$/i);if(!match){return null;}
return{label:match[1].trim(),value:match[2].trim(),};}
function formatSkillOverviewRow(labelHtml,pillsHtml){if(pillsHtml){return('<span class="skill-overview-label">'+
labelHtml+"</span>"+'<span class="skill-overview-pills">'+
pillsHtml+"</span>");}
return'<span class="skill-overview-full">'+labelHtml+"</span>";}
function renderDamageTypeEntry(typeName,quality){const merged=chips.mergeEffectWithQuality(typeName,quality);if(merged){return merged;}
const typeChip=chips.tryChipify(typeName);const qualityChip=chips.formatTag(quality);return((typeChip!==null?typeChip:escapeHtml(typeName))+" "+
qualityChip);}
function renderDamageTypesOverviewLine(text){const match=text.match(/^\*\*Damage types\*\*:\s*(.+)$/i);if(!match){return null;}
const entries=match[1].split(/\s*,\s*/).map(function(s){return s.trim();}).filter(Boolean);const rendered=entries.map(function(entry){const parsed=parseSkillOverviewMetricEntry(entry);if(!parsed){return chips.renderInline(entry);}
return renderDamageTypeEntry(parsed.label,parsed.value);});return formatSkillOverviewRow("<strong>Damage types</strong>",rendered.join(""));}
function formatMovementChip(text){const trimmed=text.trim();if(!trimmed){return null;}
const lower=trimmed.toLowerCase();for(let i=0;i<chips.MOVEMENT_KEYS.length;i++){const key=chips.MOVEMENT_KEYS[i];if(lower===key.toLowerCase()){const def=chips.MOVEMENT_DEFINITIONS[key];return chips.chipSpan(def.emoji,trimmed,def.cls);}}
return null;}
function renderSignatureSkillLine(text,hero){const match=text.match(/^\*\*Signature skill\*\*:\s*(.+)$/i);if(!match){return null;}
const body=match[1].trim();let pillsHtml;if(hero&&hero.signatureSkill){pillsHtml='<a href="#" class="signature-skill-link" data-skill-category="'+
escapeHtml(hero.signatureSkill.category)+'">'+
escapeHtml(body)+"</a>";}else{pillsHtml=escapeHtml(body);}
return formatSkillOverviewRow("<strong>Signature skill</strong>",pillsHtml);}
function renderMovementLine(text){const match=text.match(/^\*\*Movement\*\*:\s*(.+)$/i);if(!match){return null;}
let rest=match[1].trim();let walkSpeed="";const walkMatch=rest.match(/;\s*walk speed\s+(\S+)\s*$/i);if(walkMatch){walkSpeed=walkMatch[1].trim();rest=rest.slice(0,walkMatch.index).trim();}
const paren=rest.match(/^(.+?)\s*(\([^)]+\))\s*$/);const base=paren?paren[1].trim():rest;const suffix=paren?" "+escapeHtml(paren[2]):"";let chip=null;if(walkSpeed){chip=chips.mergeMovementWithWalkSpeed(base,walkSpeed);}
if(!chip){chip=formatMovementChip(base);}
return formatSkillOverviewRow("<strong>Movement</strong>",(chip!==null?chip:escapeHtml(base))+suffix);}
function renderBehaviorTagsLine(text){const match=text.match(/^\*\*Behavior tags\*\*:\s*(.+)$/i);if(!match){return null;}
const tags=match[1].match(/`([^`]+)`/g);if(!tags||!tags.length){return null;}
const tagChips=tags.map(function(raw){return chips.behaviorTagChip(raw.slice(1,-1),true);}).join(" ");return formatSkillOverviewRow("<strong>Behavior tags</strong>",'<span class="behavior-tags-cell">'+tagChips+"</span>");}
function renderSkillOverviewMetric(text){const trimmed=text.trim();const parsed=parseSkillOverviewMetricEntry(trimmed);if(!parsed){return chips.renderInline(trimmed);}
const labelParts=chips.parseEffectLabelParts(parsed.label);if(chips.isSpeedMetricLabel(labelParts.base)){return(chips.mergeLabelWithIndicator(labelParts.base,parsed.value,labelParts.tier)||chips.renderSummaryEffectChip(labelParts.base,labelParts.tier,parsed.value));}
return(chips.mergeEffectWithQuality(labelParts.base,parsed.value,labelParts.tier)||chips.mergeLabelWithIndicator(labelParts.base,parsed.value,labelParts.tier)||chips.renderSummaryEffectChip(labelParts.base,labelParts.tier,parsed.value));}
function renderSkillOverviewItem(text){if(renderDamageTypesOverviewLine(text)!==null){return"";}
const colonMatch=text.match(/^(.+?:\s*)(.+)$/);if(colonMatch){const segments=colonMatch[2].trim().split(/\s*,\s*/).filter(Boolean);const allMetrics=segments.length>0&&segments.every(function(segment){return parseSkillOverviewMetricEntry(segment.trim())!==null;});if(allMetrics){const parsedSegments=segments.map(function(segment){return parseSkillOverviewMetricEntry(segment.trim());});const speedEntry=parsedSegments.find(function(entry){return entry&&entry.label.trim().toLowerCase()==="speed";});const filteredSegments=segments.filter(function(segment){const entry=parseSkillOverviewMetricEntry(segment.trim());if(entry&&entry.label.trim().toLowerCase()==="first cast speed"&&speedEntry&&entry.value.toLowerCase()===speedEntry.value.toLowerCase()){return false;}
return true;});const pills=filteredSegments.map(function(segment){return renderSkillOverviewMetric(segment);});return formatSkillOverviewRow(chips.renderInline(colonMatch[1].trim().replace(/:\s*$/,"")),pills.join(""));}}
return chips.renderInline(text);}
function renderBehaviorItem(text,options){const hero=options&&options.behaviorHero;const signature=renderSignatureSkillLine(text,hero);if(signature!==null){return signature;}
const movement=renderMovementLine(text);if(movement!==null){return movement;}
const behaviorTags=renderBehaviorTagsLine(text);if(behaviorTags!==null){return behaviorTags;}
const damageTypes=renderDamageTypesOverviewLine(text);if(damageTypes!==null){return damageTypes;}
const colonMatch=text.match(/^\*\*(.+?)\*\*:\s*(.+)$/);if(colonMatch){const label=colonMatch[1].trim();return formatSkillOverviewRow("<strong>"+escapeHtml(label)+"</strong>",chips.renderInline(colonMatch[2].trim()));}
return chips.renderInline(text);}
const SYNERGY_TARGETING_TOKENS={"single target":true,"multiple targets":true,"all units":true,area:true,arc:true,global:true,self:true,allies:true,enemies:true,"on skill":true,"all summons":true,"owned summons":true,"summons only":true,};const SYNERGY_QUALITY_TOKENS={low:true,average:true,high:true,};const SYNERGY_KEPT_REASON_PREFIXES={"enemy defense":true,};function splitSynergyReasonDetail(text){const match=text.match(/^(.+?)\s*\((.+)\)\s*$/);if(!match){return{label:text.trim(),quality:"",conditional:"",modifiers:[],};}
let label=match[1].trim();let inner=match[2].trim();let conditional="";const condMatch=inner.match(/(?:,\s*)?conditional\s*\(([^)]+)\)\s*$/i);if(condMatch){conditional=condMatch[1].trim();inner=inner.slice(0,condMatch.index).replace(/,\s*$/,"").trim();}
let quality="";const modifiers=[];inner.split(/\s*,\s*/).forEach(function(part){const trimmed=part.trim();if(!trimmed){return;}
const lower=trimmed.toLowerCase();if(SYNERGY_QUALITY_TOKENS[lower]){quality=lower;return;}
if(SYNERGY_TARGETING_TOKENS[lower]){return;}
modifiers.push(trimmed);});return{label:label,quality:quality,conditional:conditional,modifiers:modifiers,};}
function stripSynergyReasonTargeting(text){const detail=splitSynergyReasonDetail(text);const kept=detail.modifiers.slice();if(detail.quality){kept.push(detail.quality);}
if(detail.conditional){kept.push("conditional ("+detail.conditional+")");}
if(!kept.length){return detail.label;}
return detail.label+" ("+kept.join(", ")+")";}
function parseSynergyReason(reason){let text=chips.normalizeSummaryText(reason);let signatureFuel=false;if(/`signature fuel`\s*$/i.test(text)){signatureFuel=true;text=text.replace(/`signature fuel`\s*$/i,"").trim();}
if(/^Enables /i.test(text)||/^Grants /i.test(text)){return{type:"enable",text:stripSynergyReasonTargeting(text),};}
const viaIdx=text.toLowerCase().indexOf(" via ");if(viaIdx!==-1){const prefix=text.slice(0,viaIdx).trim().toLowerCase();if(SYNERGY_KEPT_REASON_PREFIXES[prefix]){return{type:"enable",text:stripSynergyReasonTargeting(text),};}
text=text.slice(viaIdx+5).trim();}
const detail=splitSynergyReasonDetail(text);const parsed=chips.parseEffectLabelParts(detail.label);return{type:"effect",base:parsed.base,tier:parsed.tier,quality:detail.quality,conditional:detail.conditional,signatureFuel:signatureFuel,};}
function synergyReasonKey(parsed){return[parsed.base,parsed.tier,parsed.quality,parsed.conditional,parsed.signatureFuel?"1":"0",].join("|");}
function chipifySynergyEnableLabel(text){const direct=chips.tryChipify(text);if(direct){return direct;}
return escapeHtml(text);}
function chipifySynergyEnableDetail(text){const detail=splitSynergyReasonDetail(text);const parsed=chips.parseEffectLabelParts(detail.label);const parts=parsed.base.split(/\s+\+\s+/);function renderPart(part,applyQuality){const partParsed=chips.parseEffectLabelParts(part.trim());const polarity=chips.effectLabelPolarity(partParsed.base)||"buff";return chips.renderMergedEffectPill(partParsed.base,applyQuality?detail.quality:"",applyQuality?parsed.tier||partParsed.tier:partParsed.tier,applyQuality?detail.conditional:"",polarity);}
if(parts.length===1){return renderPart(parts[0],true);}
return parts.map(function(part,idx){const applyQuality=idx===parts.length-1&&!!detail.quality;return renderPart(part,applyQuality);}).join(" + ");}
function renderSynergyEnableLine(text){if(/^Grants /i.test(text)){return escapeHtml(text);}
const viaIdx=text.toLowerCase().indexOf(" via ");if(viaIdx===-1){return chipifySynergyEnableLabel(text);}
const prefix=text.slice(0,viaIdx).trim();const effect=text.slice(viaIdx+5).trim();const enableMatch=prefix.match(/^Enables\s+(.+)$/i);const enableLabel=enableMatch?enableMatch[1].trim():prefix;return((enableMatch?"Enables ":"")+
chipifySynergyEnableLabel(enableLabel)+" via "+
chipifySynergyEnableDetail(effect));}
function renderSynergyPartnerExplanation(reasons,options){if(!reasons||!reasons.length){return"";}
options=options||{};const prioritizeSignatureFuel=!!options.prioritizeSignatureFuel;const effects=[];const enables=[];const seen=Object.create(null);reasons.forEach(function(reason){const parsed=parseSynergyReason(reason);if(parsed.type==="enable"){enables.push(parsed.text);return;}
const key=synergyReasonKey(parsed);if(seen[key]){return;}
seen[key]=true;effects.push(parsed);});let html="";if(effects.length){const hasSignatureFuel=prioritizeSignatureFuel&&effects.some(function(effect){return effect.signatureFuel;});const pillsClass="synergy-partner-pills"+
(hasSignatureFuel?" synergy-partner-pills-has-signature-fuel":"");function renderEffectPill(effect,inlineSignatureFuel){let pill=chips.renderMergedEffectPill(effect.base,effect.quality,effect.tier,"");if(inlineSignatureFuel&&effect.signatureFuel){pill+=" "+chips.formatTag("signature fuel");}
return'<span class="synergy-partner-pill">'+pill+"</span>";}
if(hasSignatureFuel){const fuelEffects=effects.filter(function(effect){return effect.signatureFuel;});const otherEffects=effects.filter(function(effect){return!effect.signatureFuel;});html+='<div class="'+pillsClass+'">';html+='<div class="synergy-partner-fuel-row">';html+='<span class="synergy-partner-signature-fuel">'+
chips.formatTag("signature fuel")+"</span>";fuelEffects.forEach(function(effect){html+=renderEffectPill(effect,false);});html+="</div>";if(otherEffects.length){html+='<div class="synergy-partner-other-pills">';otherEffects.forEach(function(effect){html+=renderEffectPill(effect,false);});html+="</div>";}
html+="</div>";}else{html+='<div class="'+pillsClass+'">';effects.forEach(function(effect){html+=renderEffectPill(effect,true);});html+="</div>";}}
if(enables.length){html+='<div class="synergy-partner-specials">';enables.forEach(function(line){html+='<div class="synergy-partner-special">'+
renderSynergyEnableLine(line)+"</div>";});html+="</div>";}
return html;}
function synergyPartnerScoreRating(ref){const rating=ref.scoreRating!=null?ref.scoreRating:ref.score_rating;const value=Number(rating);return Number.isFinite(value)?value:0;}
function sortSynergyHeroes(heroes){return heroes.slice().sort(function(a,b){const aRating=a.scoreRating!=null?a.scoreRating:a.score_rating;const bRating=b.scoreRating!=null?b.scoreRating:b.score_rating;if(bRating!==aRating){return bRating-aRating;}
return String(a.name||"").localeCompare(String(b.name||""));});}
function renderSynergyHeroCard(ref,bodyHtml){const scoreHtml=renderBeneficiaryScore(ref.scoreRating!=null?ref.scoreRating:ref.score_rating);return renderHeroCompactCard(ref.slug,ref.name,bodyHtml||"","",scoreHtml);}
function renderSynergyHeroGrid(heroes,bodyForHero){if(!heroes||!heroes.length){return"";}
return renderHeroRowList(sortSynergyHeroes(heroes).map(function(hero){return renderSynergyHeroCard(hero,bodyForHero(hero));}),"hero-compact-grid-2");}
function synergyIntroWithoutCommonBuffers(intro){if(!intro){return"";}
return intro.split("\n").filter(function(line){return!/^Common buffers are /i.test(line.trim());}).join("\n").trim();}
function renderCommonBuffers(buffers){if(!buffers||!buffers.length){return"";}
const chips=window.AFKJ.chips;const items=buffers.map(function(ref){return chips.renderCharacterPill(ref.name);});return('<div class="synergy-common-buffers">Common buffers are '+
joinIntroFragments(items)+".</div>");}
function renderSynergyOverflowTooltipGrid(partners){const names=partners.slice().sort(function(a,b){const ratingDiff=synergyPartnerScoreRating(b)-synergyPartnerScoreRating(a);if(ratingDiff!==0){return ratingDiff;}
return a.name.localeCompare(b.name);}).map(function(ref){return{name:ref.name,rating:synergyPartnerScoreRating(ref)};});const chips=window.AFKJ.chips;return('<div class="synergy-overflow-tip-grid">'+
names.map(function(entry){return('<span class="synergy-overflow-tip-item">'+
chips.renderCharacterPill(entry.name)+' <span class="synergy-overflow-tip-score">'+
escapeHtml(entry.rating.toFixed(1).replace(/\.0$/,""))+"/5</span></span>");}).join("")+"</div>");}
function renderSynergyPartnerOverflow(morePartners){if(!morePartners||!morePartners.length){return"";}
const overflowCount=morePartners.length;const unitLabel=overflowCount===1?"unit":"units";const moreUnitsPhrase=overflowCount+" more "+unitLabel;if(overflowCount<=5){return('<p class="synergy-partner-overflow">There were '+'<span class="synergy-overflow-trigger chip-has-tip" data-tip-html="'+
escapeHtml(renderSynergyOverflowTooltipGrid(morePartners))+'" tabindex="0" role="button" aria-describedby="chip-tooltip">'+
moreUnitsPhrase+"</span> detected.</p>");}
const highRated=morePartners.filter(function(ref){return synergyPartnerScoreRating(ref)>2;});const highCount=highRated.length;let html='<p class="synergy-partner-overflow">There were '+
overflowCount+" more "+
unitLabel+" detected of which ";if(highCount>0){html+='<span class="synergy-overflow-trigger chip-has-tip" data-tip-html="'+
escapeHtml(renderSynergyOverflowTooltipGrid(highRated))+'" tabindex="0" role="button" aria-describedby="chip-tooltip">'+
highCount+" score higher</span>";}else{html+=highCount+" score higher";}
html+=" than 2.</p>";return html;}
function renderSynergies(sections,heroName){const syn=sections.benefits_from;if(!syn)return"";let html='<div class="detail-section synergy-section">';html+="<h2>Units improving "+escapeHtml(heroName)+"</h2>";if(syn.intro||(syn.common_buffers&&syn.common_buffers.length)){const introText=synergyIntroWithoutCommonBuffers(syn.intro);const buffersHtml=renderCommonBuffers(syn.common_buffers);if(introText||buffersHtml){html+='<div class="synergy-intro-block">';if(introText){html+='<div class="synergy-intro">'+
chips.renderInline(introText.replace(/\n/g," "))+"</div>";}
html+=buffersHtml;html+="</div>";}}
if(syn.requires&&syn.requires.text){html+='<div class="synergy-requires"><p>'+
chips.renderInline(syn.requires.text)+"</p></div>";}
if(syn.partners&&syn.partners.length){html+=renderSynergyHeroGrid(syn.partners,function(partner){return renderSynergyPartnerExplanation(partner.reasons,{prioritizeSignatureFuel:true,});});html+=renderSynergyPartnerOverflow(syn.more_partners);}else{html+="<p><em>No synergy partners matched stat buffs or enablers.</em></p>";}
html+="</div>";if(syn.benefited_by){html+=renderBenefitedBySection(syn.benefited_by,heroName);}
return html;}
function joinIntroFragments(fragments){if(!fragments.length){return"";}
if(fragments.length===1){return fragments[0];}
if(fragments.length===2){return fragments[0]+" and "+fragments[1];}
return(fragments.slice(0,-1).join(", ")+", and "+
fragments[fragments.length-1]);}
function renderBuffsProvidedIntro(data){if(!data||!data.buffs||!data.buffs.length){return"";}
const entries=data.buffs.map(chips.renderBuffProvidedEntry);return(escapeHtml(data.hero+" provides ")+'<span class="synergy-buff-pills">'+
joinIntroFragments(entries)+"</span>.");}
function renderBenefitedBySection(bb,heroName){const hasHeroes=bb.heroes&&bb.heroes.length;const hasOverflow=bb.intro||(bb.overflow_reasons&&bb.overflow_reasons.length)||bb.strongest_note;const buffsProvided=bb.buffs_provided||null;if(!buffsProvided&&!bb.buffs_intro&&!hasHeroes&&!hasOverflow){return"";}
let html='<div class="detail-section synergy-section synergy-benefited-by-section">';html+="<h2>Units benefitting most from "+escapeHtml(heroName)+"</h2>";if(buffsProvided){html+='<div class="synergy-intro">'+
renderBuffsProvidedIntro(buffsProvided)+"</div>";}else if(bb.buffs_intro){html+='<div class="synergy-intro">'+
chips.renderInline(bb.buffs_intro)+"</div>";}
if(bb.intro){html+='<div class="synergy-intro">'+
chips.renderInline(bb.intro.replace(/\n/g," "))+"</div>";}
if(bb.overflow_reasons&&bb.overflow_reasons.length){html+="<ul>";bb.overflow_reasons.forEach(function(r){html+="<li>"+chips.renderInline(r)+"</li>";});html+="</ul>";}
if(bb.strongest_note){html+='<div class="synergy-intro">'+
chips.renderInline(bb.strongest_note)+"</div>";}
if(hasHeroes){html+=renderSynergyHeroGrid(bb.heroes,function(hero){return renderSynergyPartnerExplanation(hero.reasons);});}
html+="</div>";return html;}
function replacementCategoryIcon(label){return config.REPLACEMENT_CATEGORY_ICONS[label]||"";}
function replacementCategoryClass(label){const classes={"Best overall replacement":"replacement-category--overall","Buffs on allies":"replacement-category--buff","Energy provider":"replacement-category--energy",Healing:"replacement-category--healing","Similar Skills":"replacement-category--similar",Damage:"replacement-category--damage","Debuffs on enemies":"replacement-category--debuff","Crowd Control":"replacement-category--cc",};return classes[label]||"replacement-category--generic";}
function renderReplacementCategoryHeading(label){const icon=replacementCategoryIcon(label);if(!icon){return"<h4>"+escapeHtml(label)+"</h4>";}
return("<h4>"+'<span class="replacement-category-icon" aria-hidden="true">'+
icon+"</span> "+
escapeHtml(label)+"</h4>");}
function renderReplacements(sections,mainHero){const reps=sections.replacements;if(!reps||!reps.length)return"";let html='<div class="detail-section">';html+="<h2>Replacement options</h2>";reps.forEach(function(cat){html+='<div class="replacement-category '+
replacementCategoryClass(cat.category)+'">';html+=renderReplacementCategoryHeading(cat.category);html+=renderHeroRowList(cat.entries.map(function(e){let body="";if(e.detail){body='<div class="hero-compact-detail">'+
chips.renderInline(e.detail)+"</div>";}
let footer="";const repHero=window.AFKJ.state.heroBySlug[e.slug];if(repHero){footer=tiers.renderPrydwenTierBoxes(tiers.getHeroPrydwenTiers(repHero),"compact",mainHero?tiers.getHeroPrydwenTiers(mainHero):null,mainHero&&mainHero.name);}
let header="";if(e.score!=null){header=renderReplacementScore(e.score,cat.category);}
return renderHeroCompactCard(e.slug,e.name,body,footer,header);}),"hero-compact-grid-3");html+="</div>";});html+="</div>";return html;}
function renderRoleCategoryIcon(roleCategory){const icon=config.ROLE_CATEGORY_ICONS[roleCategory];if(!icon){return"";}
const parts=icon.viewBox.split(/\s+/).map(Number);const iconCx=parts[0]+parts[2]/2;const iconCy=parts[1]+parts[3]/2;const iconScale=13.5/Math.max(parts[2],parts[3]);return('<span class="role-category-icon" aria-hidden="true">'+'<svg class="role-category-icon-svg" viewBox="0 0 24 24" focusable="false">'+'<circle class="role-category-icon-bg" cx="12" cy="12" r="10.5"/>'+'<g transform="translate(12 12) scale('+
iconScale+") translate("+
-iconCx+" "+
-iconCy+')">'+'<path class="role-category-icon-shape" d="'+
icon.path+'"/>'+"</g></svg></span>");}
function renderRoleCategoryBadge(heroOrCategory,options){const key=typeof heroOrCategory==="string"?heroOrCategory:heroOrCategory.roleCategory;const meta=window.AFKJ.tiers.roleCategoryMeta(key)||config.ROLE_CATEGORY_META[key];if(!meta){return"";}
const useSheetIcon=options&&options.sheetIcon===true;const iconHtml=useSheetIcon?renderRoleCategoryIcon(key):'<span class="badge-emoji" aria-hidden="true">'+
meta.emoji+"</span>";const badgeClass=meta.className+(useSheetIcon?" badge-role-with-icon":"");return('<span class="badge '+
badgeClass+'">'+
iconHtml+
escapeHtml(meta.label)+"</span>");}
function renderBadges(hero,options){const includeRoleCategory=options&&options.includeRoleCategory===true;const badges=[];if(hero.faction){const icon=utils.iconPath("factions",hero.faction);badges.push('<span class="badge '+
utils.factionClass(hero.faction)+'">'+
(icon?'<img src="'+utils.assetUrl(icon)+'" alt="" loading="lazy">':"")+
escapeHtml(hero.faction)+"</span>");}
if(hero.class){const icon=utils.iconPath("class",hero.class);badges.push('<span class="badge">'+
(icon?'<img src="'+utils.assetUrl(icon)+'" alt="" loading="lazy">':"")+
escapeHtml(hero.class)+"</span>");}
if(includeRoleCategory){const roleBadge=renderRoleCategoryBadge(hero,{sheetIcon:true});if(roleBadge){badges.push(roleBadge);}}
if(hero.damage_type){const dmgDef=config.TAG_DEFINITIONS[hero.damage_type];badges.push('<span class="badge">'+
(dmgDef?'<span class="badge-emoji" aria-hidden="true">'+
dmgDef.emoji+"</span>":"")+
escapeHtml(hero.damage_type)+"</span>");}
return badges.join("");}
const REPLACEMENT_ALGORITHM_URL="https://github.com/arnecls/afjk-characters/blob/main/docs/replacement-algorithm.md";function renderAlgorithmDisclaimer(){return('<div class="replacement-warning" role="note">'+'<p class="replacement-warning-text"><span class="replacement-warning-icon" aria-hidden="true">⚠️ </span>'+"The sections below are not curated lists but have been <a href=\""+
REPLACEMENT_ALGORITHM_URL+'" target="_blank" rel="noopener noreferrer">detected by an algorithm</a>.</p>'+"</div>");}
function renderSummaryCards(md){const cards=[];let current=null;md.split("\n").forEach(function(line){if(line.startsWith("### Summary")){return;}
if(line.startsWith("#### ")){if(current){cards.push(current);}
const cardTitle=line.slice(5).trim();if(/ Requires$/i.test(cardTitle)){current=null;return;}
current={title:cardTitle,items:[]};return;}
if(line.startsWith("- ")&&current){current.items.push(line.slice(2));}});if(current){cards.push(current);}
if(!cards.length){return"";}
let html='<div class="detail-section summary-section">';html+="<h2>Summary</h2>";html+='<div class="summary-grid">';cards.forEach(function(card){html+='<div class="summary-card">';html+="<h4>"+chips.renderInline(card.title)+"</h4>";if(card.items.length){html+="<ul>";const polarity=chips.summaryCardPolarity(card.title);chips.groupSummaryItems(card.items,polarity).forEach(function(item){if(item.type==="group"){html+="<li>"+chips.renderGroupedVariantPill(item.variants)+"</li>";return;}
html+="<li>"+chips.renderRichLine(item.item,polarity)+"</li>";});html+="</ul>";}
html+="</div>";});html+="</div>";html+="</div>";return html;}
function splitBehavior(md){const marker="#### Skill overview";const idx=md.indexOf(marker);if(idx===-1){return{behavior:md,skillOverview:null};}
return{behavior:md.slice(0,idx).trim(),skillOverview:md.slice(idx).trim(),};}
function splitBehaviorHeading(md){if(!md){return{title:"",body:""};}
const lines=md.split("\n");const firstLine=lines[0].trim();if(firstLine.startsWith("### ")){return{title:firstLine.slice(4).trim(),body:lines.slice(1).join("\n").trim(),};}
return{title:"",body:md.trim()};}
function renderSkillOverviewMetrics(md){if(!md){return"";}
const metrics=stripSkillSummarySubsections(stripSkillOverviewDamageTypesLine(md));const lines=metrics.split("\n").filter(function(line){return!line.startsWith("#### ");});return markdown.renderMarkdown(lines.join("\n"),{skillOverview:true,renderItem:renderSkillOverviewItem,});}
function stripSkillSummarySubsections(md){if(!md)return"";return md.replace(/^\s*####\s+[^\n]*\n?/gm,"");}
function stripSkillOverviewDamageTypesLine(md){return md.replace(/\n- \*\*Damage types\*\*:[^\n]*/gi,"");}
function renderStatsOverviewRow(entries,rowKind){if(!entries||!entries.length){return"";}
return entries.map(function(entry){if(rowKind==="category"){return chips.renderClassRankCategoryPill(entry);}
return chips.renderClassRankMergedPill(entry.label,entry.rank,"buff",true);}).join("");}
function renderStatsOverview(statsOverview){if(!statsOverview){return"";}
const categories=renderStatsOverviewRow(statsOverview.categories,"category");const stats=renderStatsOverviewRow(statsOverview.stats,"stat");if(!categories&&!stats){return"";}
let html='<div class="detail-section summary-section skill-overview-section stats-overview-section">';html+="<h2>Stats overview</h2>";html+='<div class="skill-overview-metrics stats-overview-pills">';if(categories){html+='<div class="stats-overview-row">'+categories+"</div>";}
if(stats){html+='<div class="stats-overview-row">'+stats+"</div>";}
html+="</div></div>";return html;}
function highlightSkillCard(category){const state=window.AFKJ.state;if(!category||!state.dom.heroDetail){return;}
const card=state.dom.heroDetail.querySelector('.skill-card[data-skill-category="'+category+'"]');if(!card||card.classList.contains("skill-card-highlight")){return;}
function onHighlightEnd(event){if(event.animationName!=="skill-card-glow"){return;}
card.classList.remove("skill-card-highlight");card.removeEventListener("animationend",onHighlightEnd);}
card.addEventListener("animationend",onHighlightEnd);card.classList.add("skill-card-highlight");}
function showDetail(hero){const state=window.AFKJ.state;state.closeSkillCardPopover();state.detailHero=hero;state.dom.gridView.classList.add("hidden");state.dom.listView.classList.add("hidden");if(state.dom.mixView){state.dom.mixView.classList.add("hidden");}
state.dom.detailView.classList.remove("hidden");let html='<div class="detail-panel afkj-box afkj-box-lg">';html+='<div class="detail-header">';html+='<div class="detail-portrait-wrap afkj-box afkj-box-sm">'+
gridView.renderHeroPortrait(hero,"detail-portrait")+"</div>";html+='<div class="detail-title">';html+="<h1>"+escapeHtml(hero.name)+"</h1>";if(hero.season!=null&&hero.seasonNumber!=null){html+='<p class="detail-subtitle"><b>Season:</b> '+
escapeHtml(hero.season)+" (S"+
hero.seasonNumber+")</p>";}else if(hero.season){html+='<p class="detail-subtitle"><b>Season:</b> '+
escapeHtml(hero.season)+"</p>";}
html+='<div class="badges badges-left">'+
renderBadges(hero,{includeRoleCategory:true})+"</div>";if(hero.description){html+='<p class="detail-desc">'+escapeHtml(hero.description)+"</p>";}
html+="</div></div>";if(!hero.sections){html+='<div class="detail-section"><p class="empty-state">Loading hero details…</p></div>';html+="</div>";state.dom.heroDetail.innerHTML=html;state.dom.heroDetail.setAttribute("data-faction",utils.factionDataKey(hero.faction)||"");document.title=hero.name+" — AFK Journey Heroes";window.AFKJ.ui.updateHeaderNav(true);window.scrollTo(0,0);if(window.AFKJ.main&&typeof window.AFKJ.main.loadFullHeroData==="function"){window.AFKJ.main.loadFullHeroData().then(function(){if(state.detailHero!==hero){return;}
if(hero.sections){showDetail(hero);}}).catch(function(err){if(state.detailHero!==hero){return;}
const loading=state.dom.heroDetail.querySelector(".empty-state");if(loading){loading.textContent="Could not load hero details: "+String(err);}});}
return;}
if(hero.sections&&hero.sections.behavior){const parts=splitBehavior(hero.sections.behavior);if(parts.behavior){html+='<div class="detail-section summary-section skill-overview-section">';html+=tiers.renderPrydwenTierBoxes(tiers.getHeroPrydwenTiers(hero));const behaviorMd=tiers.stripPrydwenTierLine(parts.behavior);const behaviorParts=splitBehaviorHeading(behaviorMd);if(behaviorParts.title){html+="<h2>"+escapeHtml(behaviorParts.title)+"</h2>";}
if(behaviorParts.body){html+='<div class="skill-overview-metrics">';html+=markdown.renderMarkdown(behaviorParts.body,{behaviorSection:true,renderItem:function(text){return renderBehaviorItem(text,{behaviorHero:hero});},});html+="</div>";}
html+="</div>";}
if(hero.sections.statsOverview){html+=renderStatsOverview(hero.sections.statsOverview);}
if(parts.skillOverview||(hero.sections.skillCards&&hero.sections.skillCards.length)){html+='<div class="detail-section summary-section skill-overview-section">';html+="<h2>Skill overview</h2>";if(parts.skillOverview){const metricsHtml=renderSkillOverviewMetrics(parts.skillOverview);html+='<div class="skill-overview-metrics">'+metricsHtml+"</div>";}
if(hero.sections.skillCards&&hero.sections.skillCards.length){html+=skills.renderSkillCards(hero.sections.skillCards,hero);}
html+="</div>";}}
if(hero.sections.summary){html+=renderSummaryCards(hero.sections.summary);}
html+="</div>";html+=renderAlgorithmDisclaimer();const synergyHtml=renderSynergies(hero.sections,hero.name);if(synergyHtml){html+='<div class="detail-panel afkj-box afkj-box-lg">';html+=synergyHtml;html+="</div>";}
const replacementHtml=renderReplacements(hero.sections,hero);if(replacementHtml){html+='<div class="detail-panel afkj-box afkj-box-lg">';html+=replacementHtml;html+="</div>";}
state.dom.heroDetail.innerHTML=html;state.dom.heroDetail.setAttribute("data-faction",utils.factionDataKey(hero.faction)||"");document.title=hero.name+" — AFK Journey Heroes";window.AFKJ.ui.updateHeaderNav(true);window.scrollTo(0,0);}
window.AFKJ.views.detail={renderBeneficiaryScore:renderBeneficiaryScore,renderHeroCompactCard:renderHeroCompactCard,renderHeroRowList:renderHeroRowList,renderDamageTypesOverviewLine:renderDamageTypesOverviewLine,formatMovementChip:formatMovementChip,renderSignatureSkillLine:renderSignatureSkillLine,renderMovementLine:renderMovementLine,renderBehaviorTagsLine:renderBehaviorTagsLine,renderSkillOverviewMetric:renderSkillOverviewMetric,renderSkillOverviewItem:renderSkillOverviewItem,renderBehaviorItem:renderBehaviorItem,splitSynergyReasonDetail:splitSynergyReasonDetail,stripSynergyReasonTargeting:stripSynergyReasonTargeting,parseSynergyReason:parseSynergyReason,synergyReasonKey:synergyReasonKey,chipifySynergyEnableLabel:chipifySynergyEnableLabel,chipifySynergyEnableDetail:chipifySynergyEnableDetail,renderSynergyEnableLine:renderSynergyEnableLine,renderSynergyPartnerExplanation:renderSynergyPartnerExplanation,sortSynergyHeroes:sortSynergyHeroes,renderSynergyHeroCard:renderSynergyHeroCard,renderSynergyHeroGrid:renderSynergyHeroGrid,synergyIntroWithoutCommonBuffers:synergyIntroWithoutCommonBuffers,renderCommonBuffers:renderCommonBuffers,renderSynergyOverflowTooltipGrid:renderSynergyOverflowTooltipGrid,renderSynergyPartnerOverflow:renderSynergyPartnerOverflow,renderSynergies:renderSynergies,joinIntroFragments:joinIntroFragments,renderBuffsProvidedIntro:renderBuffsProvidedIntro,renderBenefitedBySection:renderBenefitedBySection,renderReplacements:renderReplacements,renderRoleCategoryIcon:renderRoleCategoryIcon,renderRoleCategoryBadge:renderRoleCategoryBadge,renderBadges:renderBadges,renderAlgorithmDisclaimer:renderAlgorithmDisclaimer,renderSummaryCards:renderSummaryCards,splitBehavior:splitBehavior,splitBehaviorHeading:splitBehaviorHeading,renderSkillOverviewMetrics:renderSkillOverviewMetrics,renderStatsOverview:renderStatsOverview,highlightSkillCard:highlightSkillCard,showDetail:showDetail,};})();window.AFKJ=window.AFKJ||{};(function(){const utils=window.AFKJ.utils;function renderCurrentView(){const state=window.AFKJ.state;if(state.viewMode==="list"){window.AFKJ.views.list.renderList();}else if(state.viewMode==="map"){window.AFKJ.views.mix.loadMixData().then(function(){window.AFKJ.views.mix.renderMix();}).catch(function(err){const msg=(err&&err.message)||"Failed to load map data. Please try again.";if(window.AFKJ.views.mix.showMixFeedback){window.AFKJ.views.mix.showMixFeedback(msg,true);}
const container=state.dom&&state.dom.mixMapContainer;if(container){container.textContent=msg;}});}else if(state.viewMode==="heroes"){window.AFKJ.views.heroes.renderHeroes();}else{window.AFKJ.views.grid.renderGrid();}}
function showIndexView(){const state=window.AFKJ.state;const dom=state.dom;state.closeSkillCardPopover();state.detailHero=null;dom.heroDetail.removeAttribute("data-faction");dom.detailView.classList.add("hidden");dom.gridView.classList.toggle("hidden",state.viewMode!=="grid");dom.listView.classList.toggle("hidden",state.viewMode!=="list");if(dom.mixView){dom.mixView.classList.toggle("hidden",state.viewMode!=="map");}
if(dom.heroesView){dom.heroesView.classList.toggle("hidden",state.viewMode!=="heroes");}
window.AFKJ.ui.updateHeaderNav(false);renderCurrentView();}
function showGrid(){document.title="AFK Journey Heroes";showIndexView();}
function navigateHome(replace){const state=window.AFKJ.state;state.csvColumnFilters={};state.csvColumnFilterCombine={};state.pendingListFilterMap=null;const home=utils.homeUrl();if(replace){history.replaceState(null,"",home);}else{history.pushState(null,"",home);}
showGrid();}
function navigateTo(url,replace){if(replace){history.replaceState(null,"",url);}else{history.pushState(null,"",url);}
route();}
function route(){const state=window.AFKJ.state;const listFilters=window.AFKJ.listFilters;if(listFilters.isListFilterHash()){const filterMap=listFilters.parseListFilterHash();if(filterMap){state.pendingListFilterMap=filterMap;}
if(state.csvHeaders.length&&state.pendingListFilterMap){listFilters.tryApplyPendingListFilters();showGrid();return;}
if(filterMap){state.viewMode="list";showGrid();return;}}
const slug=utils.slugFromLocation();if(slug){const hero=Object.hasOwn(state.heroBySlug,slug)?state.heroBySlug[slug]:null;if(hero){window.AFKJ.views.detail.showDetail(hero);return;}}
showGrid();}
window.AFKJ.router={renderCurrentView:renderCurrentView,showIndexView:showIndexView,showGrid:showGrid,navigateHome:navigateHome,navigateTo:navigateTo,route:route,};})();window.AFKJ=window.AFKJ||{};(function(){const utils=window.AFKJ.utils;const config=window.AFKJ.config;const state=window.AFKJ.state;const chips=window.AFKJ.chips;const list=window.AFKJ.views.list;const mix=window.AFKJ.views.mix;const grid=window.AFKJ.views.grid;const router=window.AFKJ.router;const escapeHtml=utils.escapeHtml.bind(utils);function readStoredViewMode(){try{const stored=localStorage.getItem(config.VIEW_MODE_KEY);if(stored==="grid"||stored==="list"||stored==="map"||stored==="heroes"){return stored;}
if(stored==="mix"){return"map";}}catch(e){}
return"grid";}
function storeViewMode(mode){try{localStorage.setItem(config.VIEW_MODE_KEY,mode);}catch(e){}}
function syncViewToggleButtons(){const dom=state.dom;if(!dom.viewToggle){return;}
dom.viewToggle.querySelectorAll(".view-btn").forEach(function(b){const active=b.dataset.view===state.viewMode;b.classList.toggle("active",active);b.setAttribute("aria-pressed",active?"true":"false");});}
window.AFKJ.main.syncViewToggleButtons=syncViewToggleButtons;function filterContextClass(filterType,value){if(filterType==="faction"){return"filter-btn-faction-"+utils.factionDataKey(value);}
if(filterType==="class"){return"filter-btn-class-"+value.toLowerCase().replace(/\s+/g,"");}
if(filterType==="role"){return"filter-btn-role-"+value.replace(/_/g,"-");}
return"";}
function renderFilterFactionIcon(faction){const icon=utils.iconPath("factions",faction);if(!icon){return"";}
return('<span class="filter-btn-icon filter-btn-icon-img" aria-hidden="true">'+'<img src="'+
utils.assetUrl(icon)+'" alt="">'+"</span>");}
function renderFilterClassIcon(className){const icon=utils.iconPath("class",className);if(!icon){return"";}
return('<span class="filter-btn-icon filter-btn-icon-img" aria-hidden="true">'+'<img src="'+
utils.assetUrl(icon)+'" alt="">'+"</span>");}
function renderFilterBtn(filterType,value,label){let iconHtml="";if(filterType==="faction"){iconHtml=renderFilterFactionIcon(value);}else if(filterType==="class"){iconHtml=renderFilterClassIcon(value);}else if(filterType==="role"){iconHtml=window.AFKJ.views.detail.renderRoleCategoryIcon(value);if(iconHtml){iconHtml=iconHtml.replace('class="role-category-icon"','class="filter-btn-icon filter-btn-icon-role role-category-icon"');}}
const ctxClass=filterContextClass(filterType,value);return('<button type="button" class="filter-btn '+
ctxClass+'" data-filter="'+
escapeHtml(filterType)+'" data-value="'+
escapeHtml(value)+'">'+
iconHtml+'<span class="filter-btn-label">'+
escapeHtml(label)+"</span></button>");}
function buildFilters(){const dom=state.dom;const factions=[];const classes=[];const seenF={};const seenC={};const seenRoles={};state.heroes.forEach(function(h){if(h.faction&&!seenF[h.faction]){seenF[h.faction]=true;factions.push(h.faction);}
if(h.class&&!seenC[h.class]){seenC[h.class]=true;classes.push(h.class);}
if(h.roleCategory&&!seenRoles[h.roleCategory]){seenRoles[h.roleCategory]=true;}});factions.sort();classes.sort();let html='<div class="filter-row filter-row-faction">'+'<span class="filter-label">Faction</span>';factions.forEach(function(f){html+=renderFilterBtn("faction",f,f);});html+="</div>";html+='<div class="filter-row filter-row-secondary">';html+='<div class="filter-secondary-groups">';html+='<div class="filter-group filter-group-class">';html+='<span class="filter-label">Class</span>';classes.forEach(function(c){html+=renderFilterBtn("class",c,c);});html+="</div>";html+='<div class="filter-group filter-group-role">';html+='<span class="filter-label filter-label-role">Role</span>';config.ROLE_FILTER_ORDER.forEach(function(roleKey){if(!seenRoles[roleKey]){return;}
const meta=config.ROLE_CATEGORY_META[roleKey];html+=renderFilterBtn("role",roleKey,meta.label);});html+="</div></div></div>";dom.filtersEl.innerHTML=html;updateFilterActiveStates();window.AFKJ.ui.updateListStickyOffset();}
function updateFilterActiveStates(){const dom=state.dom;dom.filtersEl.querySelectorAll(".filter-btn").forEach(function(b){const f=b.dataset.filter;if(f==="faction"){b.classList.toggle("active",b.dataset.value===state.activeFaction);}else if(f==="class"){b.classList.toggle("active",b.dataset.value===state.activeClass);}else if(f==="role"){b.classList.toggle("active",b.dataset.value===state.activeRole);}});window.AFKJ.ui.updateFiltersToggleLabel();}
function initCsv(text){const dom=state.dom;const parsed=list.parseCsv(text);if(!parsed.length){state.csvHeaders=[];state.csvRows=[];return;}
state.csvHeaders=parsed[0];state.csvRows=parsed.slice(1);state.csvColumnWidths=[];state.columnWidthsLocked=false;window.AFKJ.tiers.augmentCsvWithTiers();list.buildColumnFilterOptions();if(window.AFKJ.listFilters.tryApplyPendingListFilters()){syncViewToggleButtons();}
if(!dom.detailView.classList.contains("hidden")){return;}
router.renderCurrentView();}
let fullHeroDataPromise=null;function initHeroes(data){state.heroes=data.heroes||[];state.heroesMeta=data.meta||{};state.heroBySlug=Object.create(null);state.heroByName=Object.create(null);state.heroes.forEach(function(h){state.heroBySlug[h.slug]=h;state.heroByName[h.name]=h;});state.heroSectionsLoaded=state.heroes.length>0&&state.heroes.every(function(h){return Boolean(h&&h.sections);});window.AFKJ.tiers.augmentCsvWithTiers();list.buildColumnFilterOptions();buildFilters();router.route();}
function mergeFullHeroSections(data){const fullHeroes=(data&&data.heroes)||[];fullHeroes.forEach(function(fullHero){if(!fullHero||!fullHero.sections){return;}
const existing=(fullHero.slug&&state.heroBySlug[fullHero.slug])||(fullHero.name&&state.heroByName[fullHero.name]);if(existing){existing.sections=fullHero.sections;}else{state.heroes.push(fullHero);if(fullHero.slug){state.heroBySlug[fullHero.slug]=fullHero;}
if(fullHero.name){state.heroByName[fullHero.name]=fullHero;}}});if(data&&data.meta&&!Object.keys(state.heroesMeta).length){state.heroesMeta=data.meta;}
state.heroSectionsLoaded=true;}
function loadFullHeroData(){if(state.heroSectionsLoaded){return Promise.resolve();}
if(location.protocol==="file:"){return Promise.reject(new Error("Cannot load full hero data over file: protocol"));}
if(fullHeroDataPromise){return fullHeroDataPromise;}
fullHeroDataPromise=fetch(utils.assetUrl("data/heroes.json")).then(function(r){if(!r.ok)throw new Error("Failed to load full hero data");return r.json();}).then(function(data){mergeFullHeroSections(data);return data;}).catch(function(err){fullHeroDataPromise=null;throw err;});return fullHeroDataPromise;}
window.AFKJ.main.loadFullHeroData=loadFullHeroData;function localServerHint(){return("<code>python3 -m http.server</code> from the "+"<code>site/</code> directory (after "+"<code>just render-site</code>).");}
function loadHeroData(){const dom=state.dom;if(location.protocol==="file:"){dom.heroGrid.innerHTML='<p class="empty-state">Open this site via a local web server: '+
localServerHint()+"</p>";return;}
fetch(utils.assetUrl("data/heroes-index.json")).then(function(r){if(!r.ok){return fetch(utils.assetUrl("data/heroes.json"));}
return r;}).catch(function(){return fetch(utils.assetUrl("data/heroes.json"));}).then(function(r){if(!r.ok)throw new Error("Failed to load hero data");return r.json();}).then(initHeroes).catch(function(err){dom.heroGrid.innerHTML='<p class="empty-state">Could not load hero data: '+
escapeHtml(String(err))+". Run <code>just render-site</code>.</p>";});}
function initListColumns(columns){const byId=Object.create(null);(columns||[]).forEach(function(col){byId[col.id]=col;});state.listColumnsById=byId;list.syncEffectTypeSetsFromColumns(byId);}
function loadCounterFilterCombos(){if(location.protocol==="file:"){return;}
fetch(utils.assetUrl("data/counter_filter_combos.json")).then(function(r){if(!r.ok){return null;}
return r.json();}).then(function(data){state.counterFilterCombos=Object.assign(Object.create(null),data||{});}).catch(function(){state.counterFilterCombos=Object.create(null);});}
function loadCsvData(){if(location.protocol==="file:"){return;}
const columnsPromise=fetch(utils.assetUrl("data/list-columns.json")).then(function(r){if(!r.ok){return[];}
return r.json();}).catch(function(){return[];});const csvPromise=fetch(utils.assetUrl("data/heroes-overview.csv")).then(function(r){if(!r.ok){throw new Error("Failed to load table data");}
return r.text();});Promise.all([columnsPromise,csvPromise]).then(function(results){initListColumns(results[0]);initCsv(results[1]);}).catch(function(){});}
document.addEventListener("DOMContentLoaded",function(){state.BASE=utils.resolveBase();state.dom={gridView:document.getElementById("grid-view"),listView:document.getElementById("list-view"),mixView:document.getElementById("mix-view"),heroesView:document.getElementById("heroes-view"),heroesConfiguredSection:document.getElementById("heroes-configured-section"),heroesUnconfiguredSection:document.getElementById("heroes-unconfigured-section"),heroesConfiguredGrid:document.getElementById("heroes-configured-grid"),heroesUnconfiguredGrid:document.getElementById("heroes-unconfigured-grid"),heroesConfiguredCount:document.getElementById("heroes-configured-count"),heroesUnconfiguredCount:document.getElementById("heroes-unconfigured-count"),heroesConfiguredEmpty:document.getElementById("heroes-configured-empty"),heroesUnconfiguredEmpty:document.getElementById("heroes-unconfigured-empty"),detailView:document.getElementById("detail-view"),heroGrid:document.getElementById("hero-grid"),mixHeroGrid:document.getElementById("mix-hero-grid"),mixMapContainer:document.getElementById("mix-map-container"),mixMapActionsLeft:document.getElementById("mix-map-actions-left"),mixSimResultPanel:document.getElementById("mix-sim-result-panel"),mixMapPreset:document.getElementById("mix-map-preset"),mixMapFeedback:document.getElementById("mix-map-feedback"),mixArtifactAttack:document.getElementById("mix-artifact-attack"),mixArtifactDefense:document.getElementById("mix-artifact-defense"),mixFactionBonusAttack:document.getElementById("mix-faction-bonus-attack"),mixFactionBonusDefense:document.getElementById("mix-faction-bonus-defense"),mixSideCountAttack:document.getElementById("mix-side-count-attack"),mixSideCountDefense:document.getElementById("mix-side-count-defense"),mixClearSideBtn:document.getElementById("mix-clear-side"),mixClearAllBtn:document.getElementById("mix-clear-all"),mixEmptyState:document.getElementById("mix-empty-state"),heroDetail:document.getElementById("hero-detail"),emptyState:document.getElementById("empty-state"),listEmptyState:document.getElementById("list-empty-state"),heroesTableHead:document.getElementById("heroes-table-head"),heroesTableBody:document.getElementById("heroes-table-body"),heroesTable:document.getElementById("heroes-table"),searchInput:document.getElementById("search"),filtersPanel:document.getElementById("filters-panel"),filtersEl:document.getElementById("filters"),filtersToggle:document.getElementById("filters-toggle"),filtersToggleLabel:document.getElementById("filters-toggle-label"),headerBack:document.getElementById("header-back"),viewToggle:document.querySelector(".view-toggle"),themeToggle:document.getElementById("theme-toggle"),siteHeader:document.querySelector(".site-header"),};const dom=state.dom;state.viewMode=readStoredViewMode();state.activeFaction="";state.activeClass="";state.activeRole="";syncViewToggleButtons();window.AFKJ.ui.initWelcomeWarning();window.AFKJ.ui.initFiltersCollapse();window.AFKJ.ui.initThemeToggle();window.AFKJ.ui.initChipTooltips();window.AFKJ.ui.initSkillCardPopover();window.addEventListener("resize",window.AFKJ.ui.updateListStickyOffset);if(dom.siteHeader&&typeof ResizeObserver!=="undefined"){new ResizeObserver(window.AFKJ.ui.updateListStickyOffset).observe(dom.siteHeader);}
mix.initMixInteractions();window.AFKJ.mixSuggestUi?.init({onBoardChange:mix.onBoardChange,applySuggestedSide:mix.applySuggestedSide,});if(window.AFKJ.views.heroes&&window.AFKJ.views.heroes.initHeroesInteractions){window.AFKJ.views.heroes.initHeroesInteractions();}
dom.filtersEl.addEventListener("click",function(e){const btn=e.target.closest(".filter-btn");if(!btn){return;}
if(btn.dataset.filter==="faction"){const v=btn.dataset.value;state.activeFaction=state.activeFaction===v?"":v;}else if(btn.dataset.filter==="class"){const v=btn.dataset.value;const next=state.activeClass===v?"":v;state.activeClass=next;if(next){state.activeRole="";}}else if(btn.dataset.filter==="role"){const v=btn.dataset.value;const next=state.activeRole===v?"":v;state.activeRole=next;if(next){state.activeClass="";}}
updateFilterActiveStates();router.renderCurrentView();});dom.searchInput.addEventListener("input",router.renderCurrentView);if(dom.viewToggle){dom.viewToggle.addEventListener("click",function(e){const btn=e.target.closest(".view-btn");if(!btn){return;}
state.viewMode=btn.dataset.view;storeViewMode(state.viewMode);syncViewToggleButtons();if(!dom.detailView.classList.contains("hidden")){return;}
router.showIndexView();});}
if(dom.heroesTableHead){dom.heroesTableHead.addEventListener("mousedown",function(e){if(e.target.closest(".col-filter-combine-toggle")){e.stopPropagation();}});dom.heroesTableHead.addEventListener("click",function(e){const clearBtn=e.target.closest(".col-filter-clear");if(clearBtn){e.preventDefault();e.stopPropagation();const col=parseInt(clearBtn.dataset.col,10);state.openColumnFilter=col;delete state.csvColumnFilters[col];list.renderList();return;}
const combineToggle=e.target.closest(".col-filter-combine-toggle");if(combineToggle){e.preventDefault();e.stopPropagation();const col=parseInt(combineToggle.dataset.col,10);list.toggleColumnFilterCombine(col);return;}
if(e.target.closest(".col-filter-panel")){return;}
const filterTrigger=e.target.closest(".col-filter-trigger");if(filterTrigger){const details=filterTrigger.closest("details.col-filter");if(details){state.openColumnFilter=parseInt(details.dataset.col,10);}
return;}
const sortBtn=e.target.closest(".th-sort-btn");if(!sortBtn){return;}
const col=parseInt(sortBtn.dataset.col,10);if(col===state.sortColumn){state.sortDir=-state.sortDir;}else{state.sortColumn=col;state.sortDir=1;}
list.renderList();});dom.heroesTableHead.addEventListener("change",function(e){const input=e.target;if(input.type!=="checkbox"){return;}
const details=input.closest("details.col-filter");if(!details){return;}
const col=parseInt(details.dataset.col,10);const value=input.value;if(!state.csvColumnFilters[col]){state.csvColumnFilters[col]=[];}
const set=new Set(state.csvColumnFilters[col]);if(input.checked){set.add(value);}else{set.delete(value);}
state.csvColumnFilters[col]=Array.from(set);if(state.csvColumnFilters[col].length===0){delete state.csvColumnFilters[col];}
state.openColumnFilter=col;list.renderList();});dom.heroesTableHead.addEventListener("toggle",function(e){const details=e.target;if(!details.matches||!details.matches("details.col-filter")){return;}
if(details.open){state.openColumnFilter=parseInt(details.dataset.col,10);const panelContainer=details.querySelector(".col-filter-panel-placeholder");if(panelContainer){const col=state.openColumnFilter;const title=state.csvHeaders[col];const groups=state.csvColumnFilterOptions[col]||[];panelContainer.innerHTML=list.renderColumnFilterPanel(col,title,groups);}
requestAnimationFrame(list.positionOpenColumnFilter);list.bindColumnFilterPointerTracking();}else{list.clearColumnFilterPanelPosition(details);list.unbindColumnFilterPointerTracking();if(state.openColumnFilter===parseInt(details.dataset.col,10)){state.openColumnFilter=-1;}}},true);const tableScrollEl=list.getTableScrollEl();if(tableScrollEl){tableScrollEl.addEventListener("scroll",list.closeColumnFilterOnScroll,{passive:true,});}
window.addEventListener("scroll",list.closeColumnFilterOnScroll,{passive:true,});window.addEventListener("resize",list.positionOpenColumnFilter);}
document.addEventListener("click",function(e){const home=e.target.closest("[data-nav-home]");if(home){e.preventDefault();router.navigateHome();return;}
const card=e.target.closest(".hero-card, .hero-row-card, .hero-compact-card");if(card&&card.dataset.slug){if(card.closest("#mix-hero-grid")||card.closest("#heroes-view")){return;}
e.preventDefault();router.navigateTo(utils.heroUrl(card.dataset.slug));return;}
const link=e.target.closest("a[data-slug], a.hero-link");if(link&&link.dataset.slug){e.preventDefault();router.navigateTo(utils.heroUrl(link.dataset.slug));return;}
const sigLink=e.target.closest("a.signature-skill-link");if(sigLink&&sigLink.dataset.skillCategory){e.preventDefault();window.AFKJ.views.detail.highlightSkillCard(sigLink.dataset.skillCategory);}});document.addEventListener("keydown",function(e){const mixGridCard=e.target.closest("#mix-hero-grid .hero-card");if(mixGridCard&&state.viewMode==="map"&&(e.key==="Enter"||e.key===" ")){e.preventDefault();const slug=mixGridCard.dataset.slug;if(!mix.tryReplaceHighlightedAlternative(slug)){mix.addHeroToMixZone(slug);}
return;}
const card=e.target.closest(".hero-card, .hero-row-card, .hero-compact-card");if(card&&(e.key==="Enter"||e.key===" ")){if(card.closest("#mix-hero-grid")||card.closest("#heroes-view")){return;}
e.preventDefault();router.navigateTo(utils.heroUrl(card.dataset.slug));}});window.addEventListener("popstate",router.route);window.addEventListener("hashchange",router.route);utils.redirectLegacyHeroPath();loadHeroData();loadCounterFilterCombos();loadCsvData();});})();})();