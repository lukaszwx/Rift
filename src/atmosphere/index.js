import { gsap } from 'gsap';
import { transitionProfile } from '../animations/motion.js';
import { getWorldScene, worldSceneMarkup, responsiveSceneSource, adjacentScenes } from '../data/worldScenes.js';
import { createSceneRequests } from './requests.js';

export function createAtmosphere(getMotion) {
  let host, observer, displayed, desired, adjacentTimer;
  let loops=[];
  const compact = matchMedia('(max-width: 800px)');
  const constrained = () => compact.matches || navigator.connection?.saveData || (navigator.hardwareConcurrency && navigator.hardwareConcurrency<=4);
  const images = new Map();
  const stopLoops=()=>{loops.forEach(tween=>tween.kill());loops=[];};
  const targets=()=>host ? [...host.children,...host.querySelectorAll('.scene-picture')] : [];

  function load(id) {
    const scene=getWorldScene(id);
    if (!scene) return Promise.reject(new Error('Cenário não cadastrado'));
    const src=responsiveSceneSource(scene,innerWidth * (devicePixelRatio || 1));
    if (!images.has(src)) {
      const promise=new Promise((resolve,reject)=>{
        const image=new Image(); image.decoding='async';
        image.onload=()=>image.decode().then(()=>resolve(image)).catch(reject);
        image.onerror=()=>reject(new Error('Falha ao carregar cenário'));
        image.src=src;
      }).catch(error=>{images.delete(src);throw error;});
      images.set(src,promise);
    }
    return images.get(src);
  }

  function preloadAdjacent() {
    clearTimeout(adjacentTimer);
    if (navigator.connection?.saveData) return;
    adjacentTimer=setTimeout(()=>{
      if (!host || document.hidden) return;
      adjacentScenes(desired).forEach(id=>{load(id).catch(()=>{});});
    },350);
  }

  function ambient() {
    stopLoops();
    if (!host) return;
    host.dataset.quality=getMotion();
    host.dataset.effects='0';
    host.dataset.limited=String(Boolean(constrained()));
    const state=host.lastElementChild;
    if (!state) return;
    gsap.set(state.querySelectorAll('.scene-mist,.scene-light,.scene-environment i'),{clearProps:'transform,opacity'});
    if (getMotion()!=='full' || document.hidden || host.dataset.visible==='false') return;
    const scene=getWorldScene(displayed);
    const small=constrained();
    const count=small ? scene.environment.mobile : scene.environment.desktop;
    host.dataset.effects=String(count);
    loops.push(gsap.to(state.querySelector('.scene-mist'),{xPercent:small ? 2 : 4,duration:scene.animation.ambient,yoyo:true,repeat:-1,ease:'sine.inOut'}));
    if (!small) loops.push(gsap.to(state.querySelector('.scene-picture'), { scale:1.04, xPercent:-.35, duration:scene.animation.ambient, repeat:-1, yoyo:true, ease:'sine.inOut' }));
    const effect=scene.environment.effect;
    loops.push(gsap.to(state.querySelector('.scene-light'),{opacity:effect==='rain' ? .065 : .085,duration:effect==='rhythm' ? 6 : 13,yoyo:true,repeat:-1,ease:'sine.inOut'}));
    state.querySelectorAll('.scene-environment i').forEach((particle,i)=>{
      if (i>=count) return;
      const down=['snow','rain','petals','spray'].includes(effect);
      loops.push(gsap.to(particle,{y:down ? (effect==='rain'?110:28+i*2) : -20-i*2,x:effect==='petals'?18:3,duration:effect==='rain'?3+i*.1:9+i,repeat:-1,yoyo:effect!=='rain',ease:'sine.inOut'}));
    });
  }

  function settle() {
    if (!host) return;
    gsap.killTweensOf(targets());
    while(host.children.length>1)host.firstElementChild.remove();
    if (host.lastElementChild) {
      gsap.set(host.lastElementChild,{opacity:1});
      if (getMotion()!=='full') gsap.set(host.lastElementChild.querySelector('.scene-picture'),{clearProps:'transform'});
      displayed=host.lastElementChild.dataset.scene;
    }
    ambient();
  }

  function commit(id) {
    if (!host) return;
    if (id===displayed && host.children.length===1) {ambient();preloadAdjacent();return;}
    stopLoops();gsap.killTweensOf(targets());
    host.insertAdjacentHTML('beforeend',worldSceneMarkup(id));
    delete host.dataset.sceneError;
    const incoming=host.lastElementChild;
    // A base opaca permanece até o último crossfade terminar.
    // Mantém a base opaca e descarta apenas os estados intermediários mais antigos.
    while(host.children.length>3)host.children[1].remove();
    if (getMotion()==='minimal') {settle();preloadAdjacent();return;}
    const config=getWorldScene(id).animation;
    const profile=transitionProfile(id,getMotion());
    const picture=incoming.querySelector('.scene-picture');
    gsap.fromTo(incoming,{opacity:0},{opacity:1,duration:profile.duration,ease:profile.ease,onComplete:()=>{settle();preloadAdjacent();}});
    gsap.fromTo(picture,{scale:profile.pictureStart,xPercent:getMotion()==='full'?config.shift:0},{scale:profile.pictureEnd,xPercent:0,duration:profile.duration,ease:'power3.out'});
  }
  const requests=createSceneRequests(load,commit,(id)=>{if(host)host.dataset.sceneError=id;});
  function clear(){requests.cancel();clearTimeout(adjacentTimer);stopLoops();observer?.disconnect();if(host)gsap.killTweensOf(targets());host=undefined;displayed=undefined;desired=undefined;}
  compact.addEventListener('change',()=>{settle();});
  return {
    clear,
    prepare(id) { return host ? load(id) : Promise.resolve(); },
    mount(hero,id){
      clear();if(!hero?.classList.contains('living-home'))return;
      host=hero.querySelector('.living-atmosphere');desired=id;displayed=id;
      observer=new IntersectionObserver(([entry])=>{if(host){host.dataset.visible=String(entry.isIntersecting);ambient();}});
      observer.observe(hero);ambient();
      requests.select(id);
    },
    select(id){if(!host || id===desired)return;desired=id;requests.select(id);},
    refresh:settle,
  };
}
