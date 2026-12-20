const root=document.querySelector('#detail'), story=document.querySelector('#story');
const get=(s,p=document)=>p.querySelector(s);
const all=(s,p=document)=>[...p.querySelectorAll(s)];
const projects=all('.project');
const links={
 offres:'observatoire-competences-data',
 ventes:'exploration-adventureworks-powerbi',
 iris:'Identification-individus-iris'
};
function github(key){
 return '<a class="repo" href="https://github.com/holy-heart/'+links[key]+'" target="_blank" rel="noopener noreferrer"><svg aria-hidden="true"><use href="#git"/></svg>Voir le code sur GitHub</a>';
}
function choose(btn){
 all('button',btn.parentElement).forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
}
for(const btn of all('.filters button'))btn.addEventListener('click',()=>{
 choose(btn);
 for(const project of projects)project.hidden=btn.dataset.filter!=='all'&&!project.dataset.domain.split(' ').includes(btn.dataset.filter);
});
function bars(data){
 return '<div class="plot">'+data.map(([label,ratio,val])=>'<div class="bar"><span>'+label+'</span><span class="track" aria-hidden="true"><i style="width:'+(ratio*100)+'%"></i></span><strong>'+val+'</strong></div>').join('')+'</div>';
}
function demo(title,items){
 return '<section class="demo"><h3>'+title+'</h3><div class="switch" role="group" aria-label="'+title+'">'+items.map(([label],i)=>'<button data-opt="'+i+'" aria-pressed="'+(i===0)+'">'+label+'</button>').join('')+'</div><div class="result" aria-live="polite">'+items[0][1]+'</div></section>';
}
const compare=[
 ['Compétences',bars([['Mots-clés',.94,'0,94'],['Haiku 4.5',.92,'0,92'],['Sonnet 4.6',.82,'0,82']])+'<p class="note">Score F1 sur les compétences du dictionnaire, de 0 à 1. Sur ces 30 extraits, la recherche par mots-clés obtient le meilleur équilibre entre précision et rappel.</p>'],
 ['Expérience',bars([['Haiku 4.5',28/30,'28 / 30'],['Sonnet 4.6',29/30,'29 / 30']])+'<p class="note">Nombre d’extraits dont le niveau d’expérience a été correctement identifié. Une seule annonce sépare les deux modèles sur cet échantillon.</p>']
];
const pipeline=[
 ['Collecte','<p>Apache Airflow, exécuté dans un conteneur Docker, orchestre la collecte quotidienne via l’API Adzuna. Le chargement incrémental vers Snowflake conserve le titre et un extrait de chaque annonce.</p>'],
 ['Transformation','<p>dbt prépare les tables d’analyse et conserve les versions successives des titres, salaires et extraits au lieu de les écraser. Les contrats de données et 35 tests dbt contrôlent les transformations.</p>'],
 ['Extraction','<p>Snowflake Cortex extrait les compétences, l’expérience et les modalités de télétravail sous forme de JSON. Un tableau de bord Streamlit permet ensuite d’explorer les résultats par métier.</p>'],
 ['Déploiement','<p>GitHub Actions teste chaque modification dans un schéma Snowflake temporaire. Les modèles dbt hors IA sont ensuite déployés et la documentation est publiée automatiquement.</p>']
];
function screenshot(page,label){
 return '<div class="report"><a href="art/rapport-'+page+'.png" target="_blank" rel="noopener"><img src="art/rapport-'+page+'.png" alt="'+label+'"><span>Agrandir la page du rapport Power BI</span></a></div>';
}
const sales=[
 ['Produits en ligne',bars([['Accessoires',36092/60398,'36 092 · 59,8 %'],['Vélos',15205/60398,'15 205 · 25,2 %'],['Vêtements',9101/60398,'9 101 · 15,1 %']])+'<p class="note">Sur les 60 398 lignes de vente en ligne, les accessoires arrivent en tête. Dans le graphique du chiffre d’affaires ci-dessous, les vélos les dépassent largement.</p>'+screenshot(1,'Rapport Power BI des ventes en ligne. Les vélos génèrent le plus de chiffre d’affaires.')],
 ['Canaux de vente',bars([['En ligne',60398/121253,'60 398 · 49,8 %'],['Revendeurs',60855/121253,'60 855 · 50,2 %']])+'<p class="note">Les deux canaux comptent presque autant de lignes de vente, à 457 lignes près. Leur chiffre d’affaires cumulé atteint 109,81 millions d’euros.</p>'+screenshot(4,'Rapport Power BI comparant le canal internet et les revendeurs. Total cumulé de 109,81 millions d’euros.')]
];
function metrics(ok,rejected){
 return '<div class="metrics"><div><strong>'+ok+'</strong>Identifications correctes</div><div><strong>0</strong>Fausses identifications</div><div><strong>'+rejected+'</strong>'+ (rejected?'Rejet':'Rejets')+'</div></div><p class="note">'+(ok>128?'Chaque prise de vue est testée à tour de rôle. Les images à identifier ne figurent jamais parmi leurs propres références.':'128 images à identifier, une par œil. Les 256 images des deux autres prises de vue servent de références.')+'</p>';
}
const shots=[['Ensemble',metrics(383,1)],['Prise 1',metrics(127,1)],['Prise 2',metrics(128,0)],['Prise 3',metrics(128,0)]];
const pages={
 offres:{
  domain:'Data Engineering et IA · Projet personnel, 2026',
  title:'Pipeline ELT et IA pour analyser 1 090 offres d’emploi data',
  content:'<p class="highlight">Un modèle de langage fait-il mieux qu’une recherche par mots-clés pour repérer les compétences dans une offre d’emploi ? J’ai comparé les deux approches sur 30 extraits annotés, parmi les 1 090 annonces collectées en France.</p>'+
  demo('Comparaison sur 30 extraits annotés',compare)+
  '<h3>De l’annonce au tableau de bord</h3><p>J’ai automatisé la collecte, la transformation et le contrôle des données. Chaque étape du traitement répond à un besoin différent.</p>'+
  demo('Fonctionnement du pipeline',pipeline)+
  '<h3>Ce que les données permettent de dire</h3><p>L’API Adzuna renvoie des extraits de 500 caractères au maximum. Une compétence absente de l’extrait peut figurer dans l’annonce complète. Le tableau de bord mesure donc les mentions visibles dans cet échantillon.</p>',
  demos:[compare,pipeline]
 },
 ventes:{
  domain:'Analyse et BI · Projet personnel, 2026',
  title:'Analyse des ventes de vélos et d’accessoires avec Power BI',
  content:'<p class="highlight">Les accessoires représentent près de 60 % des lignes de vente en ligne. Pourtant, les vélos génèrent le plus de chiffre d’affaires. J’ai étudié cet écart dans Power BI à partir des données de démonstration AdventureWorks.</p>'+
  demo('Répartition des lignes de vente',sales)+
  '<h3>Comment j’ai construit le rapport</h3><p>J’ai relié Power BI aux deux tables de ventes SQL Server, l’une pour Internet, l’autre pour les revendeurs. Mes mesures DAX comparent les ventes et les coûts par canal, produit et territoire sur cinq pages.</p>'+
  '<h3>Pourquoi distinguer volume et revenu ?</h3><p>Une ligne de vente peut correspondre à plusieurs unités d’un produit. Les 121 253 lignes du rapport représentent 214 378 unités vendues. Un classement par fréquence d’achat ne suffit donc pas pour évaluer la contribution d’un produit au chiffre d’affaires.</p>',
  demos:[sales]
 },
 iris:{
  domain:'Vision par ordinateur · Projet universitaire en équipe, 2024',
  title:'Identification de personnes par l’iris avec OpenCV',
  content:'<p class="highlight">Nous avons développé une application Django qui compare une image d’iris aux images de référence. Si trop peu de points concordent, elle rejette la demande au lieu de proposer une identité incertaine.</p>'+
  demo('Résultats sur 384 images de 64 personnes',shots)+
  '<h3>Comment l’application compare deux iris</h3><p>Après conversion en niveaux de gris et égalisation de l’histogramme, OpenCV détecte des points caractéristiques avec SIFT. Un filtre conserve ceux de la zone de l’iris.</p>'+
  '<p>Pour chaque point, BFMatcher recherche ses deux voisins les plus proches. Le premier est retenu uniquement si sa distance est inférieure à 76 % de celle du second. Il faut ensuite plus de 100 correspondances pour accepter le meilleur résultat.</p>'+
  '<h3>Que signifie le taux de 99,7 % ?</h3><p>Une nouvelle évaluation sur le corpus du projet donne 383 identifications correctes sur 384 essais. Chaque personne était déjà représentée dans la base. Cette mesure ne permet pas de prédire la fiabilité du système face à des personnes inconnues.</p>',
  demos:[shots]
 }
};
let fromCard=null;
function render(){
 const key=location.hash.slice(1);
 if(!Object.prototype.hasOwnProperty.call(pages,key)){
  if(root.open)root.close();
  fromCard=null;return;
 }
 const current=pages[key];
 get('#domain').textContent=current.domain;
 story.innerHTML='<h2 id="case-name">'+current.title+'</h2>'+current.content+github(key);
 all('.demo',story).forEach((el,i)=>{
  all('button',el).forEach(btn=>btn.addEventListener('click',()=>{
   choose(btn);get('.result',el).innerHTML=current.demos[i][+btn.dataset.opt][1];
  }));
 });
 if(!root.open)root.showModal();
 root.scrollTop=0;
}
function closeDetail(){
 if(fromCard){history.back();}
 else {history.replaceState(null,'','#projets');render();get('#projets').scrollIntoView({behavior:'instant'});}
}
projects.forEach(card=>card.addEventListener('click',e=>{
 if(e.ctrlKey||e.shiftKey||e.altKey||e.metaKey||e.button!==0)return;
 e.preventDefault();fromCard=card;
 history.pushState({detail:true},'',card.hash);render();
}));
get('#close').addEventListener('click',closeDetail);
root.addEventListener('cancel',e=>{ e.preventDefault();closeDetail(); });
root.addEventListener('click',e=>{
 if(e.target!==root)return;
 const rect=root.getBoundingClientRect();
 if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)closeDetail();
});
window.addEventListener('popstate',()=>{if(history.state?.detail)fromCard=projects.find(a=>a.hash===location.hash);render()});
window.addEventListener('hashchange',()=>{if(!root.open)render()});
render();
