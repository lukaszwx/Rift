import { gsap } from 'gsap';
import { transitionProfile } from './motion.js';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

export function createAnimations(getMotion) {
  let sceneTimeline;
  let pageContext;
  let fieldTween;
  let routeTimeline;
  function resetRoute(){routeTimeline?.kill();document.querySelectorAll('.page-ghost').forEach(node=>node.remove());gsap.set('main',{clearProps:'opacity,transform'});}

  function resetScene() {
    sceneTimeline?.kill();
    document.querySelectorAll('.scene-ghost').forEach(node => node.remove());
    gsap.set('#scene .hero-copy, #scene .product-wrap', { clearProps: 'opacity,transform,clipPath' });
  }

  return {
    clear() {
      resetRoute();
      resetScene();
      fieldTween?.kill();
      pageContext?.revert();
    },
    route(update) {
      resetRoute();
      if(getMotion()==='minimal'){update();return;}
      const previous=document.querySelector('main');
      const snapshot=previous?.cloneNode(true);
      const offset=previous?.getBoundingClientRect().top ?? 0;
      snapshot?.querySelectorAll('[id]').forEach(node=>node.removeAttribute('id'));
      snapshot?.removeAttribute('id');
      update();
      const incoming=document.querySelector('main');
      if(!snapshot || !incoming)return;
      const ghost=document.createElement('div');ghost.className='page-ghost';
      ghost.setAttribute('aria-hidden','true');ghost.setAttribute('inert','');
      snapshot.style.transform='none';snapshot.style.position='absolute';snapshot.style.top=`${offset}px`;snapshot.style.width='100%';
      ghost.append(snapshot);document.body.append(ghost);
      const full=getMotion()==='full';
      routeTimeline=gsap.timeline({onComplete:()=>ghost.remove()})
        .to(ghost,{opacity:0,y:full?-6:0,duration:full?.55:.3,ease:'power2.inOut'},0)
        .fromTo(incoming,{opacity:.8,y:full?10:0},{opacity:1,y:0,duration:full?.7:.35,ease:'power3.out',clearProps:'opacity,transform'},0);
    },
    page() {
      if (getMotion() === 'minimal') return;
      pageContext = gsap.context(() => {
        const opening=document.querySelector('#hero.living-home.theme-original .product-stage');
        if(opening && matchMedia('(min-width:801px)').matches) {
          gsap.fromTo(opening.closest('#hero'),{'--home-product-scale':.84},{'--home-product-scale':1,ease:'none',scrollTrigger:{trigger:'#hero',start:'top top',end:'bottom 25%',scrub:.8}});
        }
        if (document.querySelector('.hero:not(.entry-product)')) {
        gsap.fromTo('.hero:not(.entry-product) .hero-copy', { opacity: .5, y: 12 }, { opacity: 1, y: 0, duration: 1.05, clearProps: 'opacity,transform', ease: 'power3.out' });
        gsap.fromTo('.hero:not(.entry-product) .product-wrap', { opacity: .35, y: 18, scale: .99 }, { opacity: 1, y: 0, scale: 1, duration: 1.1, delay:.08, clearProps: 'opacity,transform', ease: 'power3.out' });
        }
        if (document.querySelector('[data-page-enter]')) gsap.fromTo('[data-page-enter]', { opacity: .3, y: 18 }, { opacity: 1, y: 0, duration: .65, clearProps: 'opacity,transform', ease: 'power2.out' });
        // Une les sections sans imposer de défilement artificiel.
        gsap.utils.toArray('.editorial-art').forEach(element => {
          gsap.fromTo(element.querySelector('img, .product-art'), {y:18}, {y:-18,ease:'none',scrollTrigger:{trigger:element,start:'top bottom',end:'bottom top',scrub:.7}});
        });
        gsap.utils.toArray('.next-world .scene-picture').forEach(element => {
          gsap.fromTo(element,{scale:1.08,yPercent:-3},{scale:1,yPercent:3,ease:'none',scrollTrigger:{trigger:element.closest('.next-world'),start:'top bottom',end:'bottom top',scrub:.8}});
        });
        gsap.utils.toArray('[data-reveal]').forEach(element => {
          gsap.fromTo(element, { opacity: .3, y: 24 }, { opacity: 1, y: 0, duration: .7, clearProps: 'opacity,transform', scrollTrigger: { trigger: element, start: 'top 92%', once: true } });
        });
      });
    },
    switchScene(scene, update, flavor) {
      sceneTimeline?.kill();
      if (getMotion() === 'minimal') { resetScene(); update(); return; }
      // Congela exatamente a composição atual antes da troca de tema.
      const ghost = scene.cloneNode(true);
      ghost.removeAttribute('id');
      ghost.querySelectorAll('[id]').forEach(node => node.removeAttribute('id'));
      ghost.className = 'scene scene-ghost';
      ghost.style.gridTemplateColumns = getComputedStyle(scene).gridTemplateColumns;
      for (const variable of ['--accent','--ink','--muted','--paper','--border']) {
        ghost.style.setProperty(variable, getComputedStyle(scene).getPropertyValue(variable));
      }
      for (const selector of ['.product-photo','.product-caption','.hero-copy h1']) {
        const source = scene.querySelector(selector);
        const target = ghost.querySelector(selector);
        if (!source || !target) continue;
        const style = getComputedStyle(source);
        target.style.animation = 'none';
        target.style.transform = style.transform;
        target.style.color = style.color;
        if (selector === '.hero-copy h1') { target.style.font = style.font; target.style.letterSpacing = style.letterSpacing; }
      }
      ghost.setAttribute('aria-hidden', 'true');
      ghost.setAttribute('inert', '');
      scene.parentNode.append(ghost);
      // As saídas já em andamento conservam sua opacidade nas interrupções.
      const outgoing = [...scene.parentNode.querySelectorAll('.scene-ghost')];
      while (outgoing.length > 2) outgoing.shift().remove();
      update();
      const profile = transitionProfile(flavor.id, getMotion());
      sceneTimeline = gsap.timeline({ onComplete: () => outgoing.forEach(node=>node.remove()) });
      sceneTimeline.to(outgoing, { opacity: 0, duration: profile.duration * .9, ease: 'power2.out' }, 0);
      sceneTimeline.fromTo(scene.querySelector('.hero-copy'),
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: profile.duration * .9, clearProps: 'opacity,transform', ease: 'power3.out' }, .12);
      sceneTimeline.fromTo(scene.querySelector('.product-wrap'),
        { opacity: 0, x: profile.productX, y: profile.productY, scale: profile.productScale },
        { opacity: 1, x: 0, y: 0, scale: 1, duration: profile.duration, clearProps: 'opacity,transform,clipPath', ease: 'power3.out' }, .04);
    },
    field(event, stage) {
      if (getMotion() !== 'full' || event.pointerType !== 'mouse') return;
      const rect = stage.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      fieldTween?.kill();
      const light = stage.querySelector('.world-scene:last-child .scene-light') ?? stage.querySelector('.energy-field');
      fieldTween = gsap.to(light, { x: x * 10, y: y * 7, duration: 1.1, ease: 'power2.out', overwrite: 'auto' });
    },
    resetField(stage) {
      fieldTween?.kill();
      const field = stage?.querySelector('.world-scene:last-child .scene-light') ?? stage?.querySelector('.energy-field');
      if (field) gsap.set(field, { clearProps: 'transform' });
    },
  };
}
