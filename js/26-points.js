/* ===== 0.30.1 : les technologies acquises avant le doublement des prix ne sont plus recomptées ===== */
if(!s.v301){
 if(points()<0)s.pts=(s.pts||0)+Object.keys(s.tal).reduce((t,i)=>t+(i!=='brassage'&&s.tal[i]!=='offert'&&TAL[i]?TAL[i][1]/2:0),0);
 s.v301=1;save();hud()}
