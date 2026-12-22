(()=>{
 const scene=document.querySelector('.website-scene, .app-scene, .game-scene, .system-scene, .automation-scene');
 if(!scene)return;
 if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>scene.classList.toggle('is-away',!entry.isIntersecting)));
  observer.observe(scene);
 }
 const visibility=()=>document.documentElement.classList.toggle('website-sleep',document.hidden);
 document.addEventListener('visibilitychange',visibility);visibility();
})();
