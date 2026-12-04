import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './style.css';
import './hero.css';
import Grainient from './Grainient';
import './background.css';

gsap.registerPlugin(ScrollTrigger);

const backgroundColors = ['#000000', '#000000', '#02091d', '#062568', '#000000'];

const projects = [
  { no: '01', title: '龙行大运新春活动', en: 'A FORTUNE IN MOTION', type: '品牌活动 / 插画 / 创意统筹', desc: '围绕国泰君安期货龙年新春活动，构建“龙行大运”主题视觉体系。通过原创 IP 形象、红包、贺卡、灯笼、礼盒、微信互动和头像 DIY 等多渠道设计，将传统节庆元素转化为统一且有传播力的品牌体验。', art: 'dragon', mark: '龍', year: '2024', cover: '/projects/dragon/cover.jpg', href: '#project-dragon' },
  { no: '02', title: '小君虚拟IP设计', en: 'XIAO JUN', type: 'IP形象 / 视觉设计 / 应用延展', desc: '国泰君安期货APP虚拟IP“小君”，以科技感与亲和力呈现品牌形象，涵盖角色设定、三视图、表情及应用延展。', art: 'xiaojun', year: '2022', cover: '/projects/xiaojun/cover.jpg', href: '#project-xiaojun' },
  { no: '03', title: '国泰君安期货2026年度策略会', en: '2026 ANNUAL STRATEGY CONFERENCE', type: '年度策略会 / 活动视觉', desc: '国泰君安期货2026年度策略会视觉设计与活动展示。', art: 'strategy', year: '2026', cover: '/projects/strategy-2026/cover.webp', href: '#project-strategy-2026' },
  { no: '04', title: '国泰君安期货2026年度策略会', en: 'SELECTED PROJECT', type: '活动视觉 / 设计展示', desc: '国泰君安期货活动视觉设计与展示。', art: 'competition', year: 'SELECTED WORK', cover: '/projects/competition-20/cover.jpg', href: '#project-competition-20' },
  { no: '05', title: 'IP插画设计', en: 'IP ILLUSTRATION', type: 'IP形象 / 插画设计', desc: '围绕着品牌IP，结合不同的节气、习俗等的人文因素，设计出不同的画面，来表达品牌独一无二的人文积淀。', art: 'illustration', year: 'SELECTED WORK', cover: '/projects/illustration/cover.jpg', href: '#project-illustration' },
  { no: '06', title: '717期货节', en: '717 FUTURES FESTIVAL', type: '营销活动 / 视觉设计', desc: '717期货节是国君在同业里发起的王牌项目，今年的期货节宗旨为乡村振兴，金融强国。目的是想做期货品种的科普进而达到区域帮扶的目标，因而主题为717期货节，带你识货。从城市到乡村地头', art: 'futures-717', year: '2024', cover: '/projects/futures-717/cover.jpg', href: '#project-futures-717' },
];
const dragonDetailImages = Array.from({ length: 15 }, (_, index) => `/projects/dragon/${String(index + 1).padStart(2, '0')}.jpg`);
function SectionLabel({number, children}) { return <div className="section-label"><span>({number})</span><span>{children}</span><span className="label-line"/></div> }
function useMediaQuery(query) {
 const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
 useEffect(() => {
  const media = window.matchMedia(query);
  const update = () => setMatches(media.matches);
  update();
  media.addEventListener('change', update);
  return () => media.removeEventListener('change', update);
 }, [query]);
 return matches;
}
function HeroVideo() {
 const videoRef = useRef(null);
 const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
 const mobile = useMediaQuery('(max-width: 600px)');
 useEffect(() => {
  const video = videoRef.current;
  if (!video || reducedMotion) return undefined;
  let inView = true;
  const sync = () => {
   if (inView && !document.hidden) video.play().catch(() => {});
   else video.pause();
  };
  const observer = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; sync(); });
  observer.observe(video);
  document.addEventListener('visibilitychange', sync);
  window.addEventListener('touchstart', sync, { passive: true });
  return () => { observer.disconnect(); document.removeEventListener('visibilitychange', sync); window.removeEventListener('touchstart', sync); video.pause(); };
 }, [reducedMotion, mobile]);
 return <video key={mobile ? 'mobile' : 'desktop'} ref={videoRef} className="hero-video" autoPlay muted loop playsInline preload={reducedMotion ? 'none' : 'auto'} poster="/hero-poster.jpg" aria-hidden="true">{!reducedMotion && <source src={mobile ? '/hero-mobile.mp4' : '/hero-optimized.mp4'} type="video/mp4"/>}</video>;
}
function ProjectCard({ project: p }) {
 const Tag = p.href ? 'a' : 'article';
 return <Tag className={'project' + (p.href ? ' project-link' : '')} href={p.href} aria-label={p.href ? `查看项目：${p.title}` : undefined}><div className={'project-art '+p.art}>{p.cover ? <img className="project-cover" src={p.cover} alt="" loading="lazy" decoding="async"/> : null}<div className="art-top">{/^\d{4}$/.test(p.year) && <span>{p.year}</span>}</div></div><div className="project-info"><h3>{p.title}</h3><div className="project-type">{p.type}</div><p>{p.desc}</p><span className="project-arrow" aria-hidden="true">↗</span></div></Tag>;
}
function ProjectRow({ items, reverse }) {
 return <div className={'project-row' + (reverse ? ' project-row-reverse' : '')}><div className="project-track">{[0, 1].map(copy => <div className="project-group" key={copy} aria-hidden={copy === 1 ? 'true' : undefined}>{items.map(p => <ProjectCard project={p} key={p.no}/>)}</div>)}</div></div>;
}
function ProjectDetail({ isXiaojun = false, isStrategy = false, isCompetition = false, isIllustration = false, isFutures = false }) {
 useEffect(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
  const ctx = gsap.context(() => {
   gsap.from('.detail-hero > *', { y: 45, opacity: 0, stagger: .12, duration: 1.05, ease: 'power4.out' });
   gsap.utils.toArray('.detail-image-wrap').forEach((item, index) => {
    gsap.from(item, {
     y: 90,
     opacity: 0,
     clipPath: 'inset(0 0 100% 0)',
     duration: 1.15,
     delay: index % 2 ? .08 : 0,
     ease: 'power4.out',
     scrollTrigger: { trigger: item, start: 'top 88%', once: true }
    });
    const image = item.querySelector('img');
    if (image && !isXiaojun && !isStrategy && !isCompetition && !isIllustration && !isFutures) gsap.to(image, { yPercent: -3, ease: 'none', scrollTrigger: { trigger: item, start: 'top bottom', end: 'bottom top', scrub: true } });
   });
  });
  return () => ctx.revert();
 }, [isXiaojun, isStrategy, isCompetition, isIllustration, isFutures]);
 if (isFutures) return <div className="detail-page"><header className="detail-nav wrap"><a className="logo" href="#top" aria-label="返回首页">XP<span>®</span></a><a className="detail-back" href="#work">返回精选项目 <span>↗</span></a></header><main className="detail-main wrap"><div className="detail-hero"><p className="detail-kicker">SELECTED PROJECT / 06</p><h1>717<em>期货节</em></h1><div className="detail-meta"><span>营销活动 / 视觉设计</span><span>2024</span></div></div><div className="detail-gallery xiaojun-gallery" aria-label="717期货节项目详情">{Array.from({length: 5}, (_, index) => <figure className="detail-image-wrap" key={index}><img className="detail-image" src={`/projects/futures-717/${index + 1}.jpg`} alt={`717期货节项目详情 ${index + 1}`} loading={index < 2 ? 'eager' : 'lazy'} decoding="async"/></figure>)}</div><a className="detail-end" href="#work">返回精选项目 <span>↗</span></a></main></div>;
 if (isIllustration) return <div className="detail-page"><header className="detail-nav wrap"><a className="logo" href="#top" aria-label="返回首页">XP<span>®</span></a><a className="detail-back" href="#work">返回精选项目 <span>↗</span></a></header><main className="detail-main wrap"><div className="detail-hero"><p className="detail-kicker">SELECTED PROJECT / 05</p><h1>IP<em>插画设计</em></h1><div className="detail-meta"><span>IP形象 / 插画设计</span></div><p className="detail-intro">IP形象与插画设计作品展示。</p></div><div className="detail-gallery xiaojun-gallery" aria-label="IP插画设计项目详情">{Array.from({length: 17}, (_, index) => <figure className="detail-image-wrap" key={index}><img className="detail-image" src={`/projects/illustration/${index + 1}.${index === 2 ? 'png' : 'jpg'}`} alt={`IP插画设计项目详情 ${index + 1}`} loading={index < 2 ? 'eager' : 'lazy'} decoding="async"/></figure>)}</div><a className="detail-end" href="#work">返回精选项目 <span>↗</span></a></main></div>;
 if (isCompetition) return <div className="detail-page"><header className="detail-nav wrap"><a className="logo" href="#top" aria-label="返回首页">XP<span>®</span></a><a className="detail-back" href="#work">返回精选项目 <span>↗</span></a></header><main className="detail-main wrap"><div className="detail-hero strategy-hero"><p className="detail-kicker">SELECTED PROJECT / 04</p><h1>国泰君安期货<em>2026年度策略会</em></h1><div className="detail-meta"><span>活动视觉 / 设计展示</span></div><p className="detail-intro">国泰君安期货活动视觉设计与展示。</p></div><div className="detail-gallery xiaojun-gallery" aria-label="国泰君安期货2026年度策略会项目详情">{Array.from({length: 10}, (_, index) => <figure className="detail-image-wrap" key={index}><img className="detail-image" src={`/projects/competition-20/${index + 1}.jpg`} alt={`项目详情 ${index + 1}`} loading={index < 2 ? 'eager' : 'lazy'} decoding="async"/></figure>)}</div><a className="detail-end" href="#work">返回精选项目 <span>↗</span></a></main></div>;
 if (isStrategy) return <div className="detail-page"><header className="detail-nav wrap"><a className="logo" href="#top" aria-label="返回首页">XP<span>®</span></a><a className="detail-back" href="#work">返回精选项目 <span>↗</span></a></header><main className="detail-main wrap"><div className="detail-hero strategy-hero"><p className="detail-kicker">SELECTED PROJECT / 03</p><h1>国泰君安期货<em>2026年度策略会</em></h1><div className="detail-meta"><span>年度策略会 / 活动视觉</span><span>2026</span></div><p className="detail-intro">国泰君安期货2026年度策略会视觉设计与活动展示。</p></div><div className="detail-gallery xiaojun-gallery" aria-label="国泰君安期货2026年度策略会项目详情">{Array.from({length: 13}, (_, index) => <React.Fragment key={index}><figure className="detail-image-wrap"><img className="detail-image" src={`/projects/strategy-2026/${index + 1}.webp`} width="2880" height="1620" alt={`国泰君安期货2026年度策略会项目详情 ${index + 1}`} loading={index < 2 ? 'eager' : 'lazy'} decoding="async"/></figure>{index === 6 && <figure className="detail-image-wrap"><video className="detail-video" controls playsInline preload="none" aria-label="国泰君安一站式平台视频"><source src="/projects/strategy-2026/platform.mp4" type="video/mp4"/></video></figure>}</React.Fragment>)}</div><a className="detail-end" href="#work">返回精选项目 <span>↗</span></a></main></div>;
 if (isXiaojun) return <div className="detail-page"><header className="detail-nav wrap"><a className="logo" href="#top" aria-label="返回首页">XP<span>®</span></a><a className="detail-back" href="#work">返回精选项目 <span>↗</span></a></header><main className="detail-main wrap"><div className="detail-hero"><p className="detail-kicker">SELECTED PROJECT / 02</p><h1>小君<em>虚拟IP设计</em></h1><div className="detail-meta"><span>IP形象 / 视觉设计 / 应用延展</span><span>2022</span></div><p className="detail-intro">国泰君安期货APP虚拟IP“小君”，以科技感与亲和力呈现品牌形象，涵盖角色设定、设计思路、三视图、表情及应用延展。</p></div><div className="detail-gallery xiaojun-gallery" aria-label="小君虚拟IP项目详情">{Array.from({length: 11}, (_, index) => <figure className="detail-image-wrap" key={index}><img className="detail-image" src={`/projects/xiaojun/${index + 1}.jpg`} alt={`小君虚拟IP设计详情 ${index + 1}`} loading={index < 2 ? 'eager' : 'lazy'} decoding="async"/></figure>)}</div><a className="detail-end" href="#work">返回精选项目 <span>↗</span></a></main></div>;
 return <div className="detail-page"><header className="detail-nav wrap"><a className="logo" href="#top" aria-label="返回首页">XP<span>®</span></a><a className="detail-back" href="#work">返回精选项目 <span>↗</span></a></header><main className="detail-main wrap"><div className="detail-hero"><p className="detail-kicker">SELECTED PROJECT / 01</p><h1>龙行大运<em>新春活动</em></h1><div className="detail-meta"><span>品牌活动 / 插画 / 创意统筹</span><span>2024</span></div><p className="detail-intro">围绕国泰君安期货龙年新春活动，构建“龙行大运”主题视觉体系。通过原创 IP 形象、节庆物料与线上互动体验，让传统祝福在品牌触点中变得更有温度、更有传播力。</p></div><div className="detail-gallery" aria-label="龙行大运项目详情">{dragonDetailImages.map((src, index) => <figure className="detail-image-wrap" key={src}><img className="detail-image" src={src} alt={`龙行大运新春活动详情 ${index + 1}`} loading={index < 2 ? 'eager' : 'lazy'} decoding="async"/><figcaption><span>{String(index + 1).padStart(2, '0')}</span><span>DRAGON IN MOTION</span></figcaption></figure>)}</div><a className="detail-end" href="#work">返回精选项目 <span>↗</span></a></main></div>;
}
function HomePage(){
 const [navFloating, setNavFloating] = useState(false);
 const [activeSection, setActiveSection] = useState('top');
 useEffect(() => {
  let scrollFrame = 0;
  const updateNavigation = () => {
   scrollFrame = 0;
   const hero = document.getElementById('top');
   if (hero) setNavFloating(hero.getBoundingClientRect().bottom <= 0);
   const sections = ['top', 'about', 'work', 'contact'];
   const current = sections.filter(id => {
    const section = document.getElementById(id);
    return section && section.getBoundingClientRect().top <= window.innerHeight * .4;
   }).pop();
   setActiveSection(current || 'top');
  };
  const scheduleNavigation = () => { if (!scrollFrame) scrollFrame = requestAnimationFrame(updateNavigation); };
  updateNavigation();
  window.addEventListener('scroll', scheduleNavigation, { passive: true });
  window.addEventListener('resize', scheduleNavigation);
  return () => {
   window.removeEventListener('scroll', scheduleNavigation);
   window.removeEventListener('resize', scheduleNavigation);
   cancelAnimationFrame(scrollFrame);
  };
 }, []);
 useEffect(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
  const ctx = gsap.context(() => {
   const opening = gsap.timeline({ defaults: { ease: 'power4.out' } });
   opening
    .from('.nav', { y: -28, opacity: 0, duration: 1.05 })
    .from('.hero-title-row', { clipPath: 'inset(0 0 100% 0)', duration: 1.35 }, '-=.7')
    .from('.hero h1', { yPercent: 28, scaleX: .88, opacity: 0, duration: 1.55, ease: 'expo.out' }, '-=1.05')
    .from('.hero-visual', { scale: .82, rotate: -9, opacity: 0, duration: 1.8, ease: 'expo.out' }, '-=1.05')
    .from('.hero-bottom > *', { y: 44, opacity: 0, stagger: .13, duration: .8 }, '-=1.25')
    .from('.hero-actions', { clipPath: 'inset(0 100% 0 0)', opacity: 0, duration: .95 }, '-=.55')
    .from('.hero-footnote', { y: 18, opacity: 0, duration: .6 }, '-=.45');

   gsap.utils.toArray('.section').forEach(section => {
    const label = section.querySelector('.section-label');
    const title = section.querySelector('.about h2, .work-wordmark');
    const intro = section.querySelector('.section-heading .eyebrow, .about-copy > .eyebrow');
    const visual = section.querySelector('.portrait');
    const cards = section.matches('.work') ? section.querySelectorAll('.project-row') : section.querySelectorAll('.cap');
    const timeline = gsap.timeline({
     scrollTrigger: { trigger: section, start: 'top 72%', once: true }
    });
    if (label) timeline.from(label, { x: -46, opacity: 0, duration: .8, ease: 'power3.out' });
    if (intro) timeline.from(intro, { y: 22, opacity: 0, duration: .55 }, '-=.45');
    if (title) timeline.from(title, { yPercent: 72, scaleX: .9, clipPath: 'inset(0 0 100% 0)', opacity: 0, duration: 1.15, ease: 'expo.out' }, '-=.35');
    if (visual) timeline.from(visual, { clipPath: 'inset(0 0 100% 0)', y: 42, duration: 1.1, ease: 'power4.out' }, '-=.7');
    if (cards.length) timeline.from(cards, { y: 68, opacity: 0, stagger: .16, duration: .85, ease: 'power3.out' }, '-=.52');
   });
   const contact = document.querySelector('.contact');
   if (contact) {
    const contactTimeline = gsap.timeline({ scrollTrigger: { trigger: contact, start: 'top 75%', once: true } });
    contactTimeline
     .from(contact.querySelector('.section-label'), { x: -46, opacity: 0, duration: .8, ease: 'power3.out' })
     .from(contact.querySelector('.contact-main'), { clipPath: 'inset(0 0 100% 0)', y: 42, opacity: 0, duration: 1.2, ease: 'expo.out' }, '-=.42')
     .from(contact.querySelector('.footer-bottom'), { y: 26, opacity: 0, duration: .7 }, '-=.45');
   }
  });
  return () => ctx.revert();
 }, []);
 return <>
 <header className={`nav wrap${navFloating ? ' nav-floating' : ''}`}><a className="logo" href="#top" aria-label="返回首页">XP<span>®</span></a><nav aria-label="主导航">{[['top', '首页'], ['about', '关于我'], ['work', '精选项目'], ['contact', '取得联系']].map(([id, label]) => <a key={id} href={`#${id}`} className={activeSection === id ? 'is-active' : undefined} aria-current={activeSection === id ? 'location' : undefined}>{label}</a>)}</nav></header>
 <main><section id="top" className="hero"><HeroVideo/><div className="hero-noise"/><div className="hero-visual" aria-hidden="true"><div className="visual-ring ring-outer"/><div className="visual-ring ring-inner"/><div className="visual-core"/><span className="visual-index">XP / 01</span></div><div className="hero-inner wrap"><div className="hero-title-row"><h1>XUE PAN<span>.</span></h1><img className="hero-wordmark" src="/portfolio-wordmark.png" alt="Portfolio"/></div><div className="hero-bottom"><div className="hero-identity"><p className="hero-name"><span>薛&nbsp; 盼</span><b>Jackson</b></p><img className="hero-specialties" src="/hero-specialties.png" alt="品牌视觉、AI工作流、团队管理"/></div></div><div className="hero-actions"><a className="hero-cta" href="#contact">开启一次合作 <span>↗</span></a><a className="scroll-link" href="#work"><span>探索精选项目</span><b>↓</b></a></div><div className="hero-footnote"><span>VISUAL DESIGNER / AI DESIGNER / BRAND DESIGNER</span><span>PORTFOLIO — 01 / 04</span></div></div></section>
 <section id="about" className="about section wrap"><SectionLabel number="01">ABOUT / 关于我</SectionLabel><div className="about-grid"><div className="portrait"><img className="portrait-photo" src="/profile-photo.webp" alt="薛盼个人照片" loading="lazy" decoding="async"/><div className="portrait-grain"/><span className="portrait-cross">✳</span><div className="portrait-caption"><span>CREATIVE<br/>BY NATURE.</span><span>VISUAL<br/>EXPLORATION / 01</span></div></div><div className="about-copy"><div className="eyebrow">A LITTLE ABOUT ME <span>↗</span></div><h2 className="about-name">薛盼 <span>JACKSON</span></h2><p>本科·上海大学美术学院视觉传达设计<br/>硕士·东华大学服装与艺术设计学院视觉传达设计<br/>品牌策略·视觉设计 团队管理·AI设计流 创意落地·物料管理</p><div className="about-career"><small>EXPERIENCE / 工作经历</small><p><strong className="career-heading"><span>2022.03-至今</span><span>国泰君安期货</span><span>品牌视觉负责人</span></strong>品牌视觉策略与管控：<br/>统筹国泰君安期货品牌视觉体系建设，主导品牌形象整体创意策划与视觉呈现策略，完善并落地品牌视觉风格与规范；统筹管控各层级活动视觉物料、自媒体短视频内容的创作质量，坚守品牌视觉标准，输出统一、专业且具备识别度的品牌视觉内容。<br/>团队管理与能力建设：<br/>带领6人设计、视频团队，搭建标准化交付工作流；持续引入AI设计、视频生成新技术，沉淀方法论赋能团队，提升设计与后期制作效率与出品质量。</p><p><strong className="career-heading"><span>2021.03-2022.3</span><span>上海汽车集团</span></strong>‏在乘用车公司荣威新能源品牌主要负责华北地区市场活动视觉设计及物料制作落地｡根据全年热点活动及北区各地⻋展活动制作线上及线下相关物料,并对接线下物料制作供应商,把控制作⼯艺及成本。<br/>华北地区⻔店视觉标准管理,其中包括终端陈列标准、常规设计物料制作、特别营销活动物料制作等。</p><p><strong className="career-heading"><span>2019.07-2021.3</span><span>森马服饰</span><span>视觉设计师(品牌系统视觉创意组)</span></strong>主要对接品牌节⽇、⼤事件等营销活动视觉包装设计以及线下全国⻔店相应营销活动物料设计及门店陈列标准把控。</p></div><div className="stats"><div><strong>6<span>+</span></strong><small>年设计经验</small></div><div><strong>3<span>+</span></strong><small>年团队管理经验</small></div><div><strong>6</strong><small>人设计&amp;视频团队</small></div></div></div></div></section>
 <section id="work" className="work section wrap"><SectionLabel number="02">SELECTED WORK / 精选项目</SectionLabel><div className="section-heading"><div className="work-wordmark-area"><img className="work-wordmark" src="/portfolio-wordmark.png" alt="Portfolio"/></div><p>以不同的视角与媒介，<br/>为每个想法找到独特的表达方式。</p></div><div className="projects"><ProjectRow items={projects.slice(0, 3)}/><ProjectRow items={projects.slice(3, 6)} reverse/></div></section>
<footer id="contact" className="contact"><div className="wrap contact-inner"><SectionLabel number="03">CONTACT / 联系方式</SectionLabel><div className="contact-main"><div className="contact-lead"><p className="contact-kicker">LET’S CONNECT.</p><h2>好的创意，<br/><span>始于一次对话。</span></h2><p className="contact-note">期待与你一起创造有意义的作品。</p></div><div className="contact-details"><p className="contact-kicker">GET IN TOUCH</p><a href="mailto:jackson_xue@foxmail.com">✉　jackson_xue@foxmail.com</a><a href="tel:13162352008">⌕　131 6235 2008</a><span>⌖　上海 · 静安</span><a href="https://portfolio-website-b1x.pages.dev/" target="_blank" rel="noreferrer">◎　portfolio-website-b1x.pages.dev</a></div><div className="contact-qr"><div className="qr-frame"><img src="/wechat-qr-new.png" alt="微信二维码"/></div><p className="qr-note">期待加您微信～</p></div></div><div className="footer-bottom"><div><strong>薛盼 / JACKSON</strong><span>VISUAL · AI · BRAND DESIGNER</span></div><span>© XUE PAN. ALL RIGHTS RESERVED.</span><a href="#top">BACK TO TOP ↑</a></div></div></footer></main>
 </>};
function App(){
 const [hash, setHash] = useState(() => window.location.hash);
 const mobile = useMediaQuery('(max-width: 900px)');
 useEffect(() => {
  const onHashChange = () => setHash(window.location.hash);
  window.addEventListener('hashchange', onHashChange);
  return () => window.removeEventListener('hashchange', onHashChange);
 }, []);
 return <>
  <div className="site-background" aria-hidden="true">{!mobile && <Grainient colors={backgroundColors} angle={157} flow={0.12} silk={0.38} grainAmount={0.08} scale={3} speed={0.55} grainSize={0.5} saturation={1.08} stir={0.42} dpr={1.25}/>}</div>
  {['#project-dragon', '#project-xiaojun', '#project-strategy-2026', '#project-competition-20', '#project-illustration', '#project-futures-717'].includes(hash) ? <ProjectDetail key={hash} isXiaojun={hash === '#project-xiaojun'} isStrategy={hash === '#project-strategy-2026'} isCompetition={hash === '#project-competition-20'} isIllustration={hash === '#project-illustration'} isFutures={hash === '#project-futures-717'}/> : <HomePage/>}
 </>;
}
createRoot(document.getElementById('root')).render(<App/>);
