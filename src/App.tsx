import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  ArrowRight, 
  Layout, 
  Code, 
  Palette, 
  Briefcase, 
  MessageCircle, 
  ChevronDown, 
  Instagram, 
  Youtube, 
  CheckCircle2, 
  Star,
  Menu,
  X,
  Send,
  Compass,
  Zap,
  Cpu,
  Image,
  Layers,
  Wand2
} from 'lucide-react';
import { cn } from './lib/utils';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: '소개', href: '#about' },
    { name: '강의목록', href: '#courses' },
    { name: '커리큘럼', href: '#curriculum' },
    { name: '후기', href: '#reviews' },
    { name: 'FAQ', href: '#faq' },
    { name: '문의', href: '#contact' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
      isScrolled ? "glass border-b border-white/10" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-blue to-brand-purple flex items-center justify-center">
            <Sparkles className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-display font-bold tracking-tighter">클래스브릿지</span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-base font-medium text-gray-400 hover:text-white transition-colors"
            >
              {link.name}
            </a>
          ))}
          <button 
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-6 py-3 rounded-full bg-white/10 hover:bg-brand-blue/20 hover:text-white border border-white/10 hover:border-brand-blue/50 text-white text-base font-semibold transition-all duration-300"
          >
            강의 신청하기
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 glass border-b border-white/10 p-6 md:hidden"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-lg font-medium text-gray-300"
                >
                  {link.name}
                </a>
              ))}
              <button 
                onClick={() => {
                  setMobileMenuOpen(false);
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full btn-primary py-3"
              >강의 신청하기</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="about" className="relative pt-48 pb-32 px-6 overflow-hidden min-h-screen flex items-center">
      {/* Background blobs */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-brand-blue/20 blur-[120px] rounded-full" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-brand-purple/20 blur-[120px] rounded-full" />
      
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-brand-blue/10 text-brand-blue text-xs font-bold uppercase tracking-widest mb-6">
            Future of Design Education
          </span>
          <h1 className="text-4xl md:text-5xl font-bold leading-[1.1] mb-8 tracking-tight">
            당신의 크리에이티브를 <br />
            <span className="text-gradient">AI로 브릿지 하세요</span>
          </h1>
          <p className="text-xl text-gray-400 mb-12 max-w-xl leading-relaxed">
            클래스브릿지는 수강생과 강사를 연결하고, AI 디자인 역량을 성장시켜주는 혁신적인 교육 플랫폼입니다. 미래를 앞서가는 디자인 스킬을 지금 바로 습득하세요.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <button 
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary flex items-center gap-2 group"
            >
              강의 신청하기
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button 
              onClick={() => document.querySelector('#curriculum')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 rounded-full border border-white/20 hover:bg-white hover:text-black hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] transition-all duration-300 text-white font-semibold"
            >
              커리큘럼 보기
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="relative z-10 rounded-[2.5rem] bg-gradient-to-br from-brand-blue/40 to-brand-purple/40 p-1">
             <div className="rounded-[2.4rem] overflow-hidden bg-dark-surface aspect-square flex items-center justify-center p-8">
                <div className="grid grid-cols-2 gap-4 w-full h-full">
                  {[1, 2, 3, 4].map((i) => (
                    <motion.div 
                      key={i}
                      animate={{ 
                        opacity: [0.5, 1, 0.5],
                        scale: [0.95, 1.05, 0.95]
                      }}
                      transition={{ 
                        duration: 3 + i, 
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                      className={cn(
                        "rounded-2xl flex items-center justify-center",
                        i === 1 && "bg-brand-blue/20",
                        i === 2 && "bg-brand-purple/20",
                        i === 3 && "bg-brand-mint/20",
                        i === 4 && "bg-white/5"
                      )}
                    >
                      {i === 1 && <Palette className="w-12 h-12 text-brand-blue" />}
                      {i === 2 && <Sparkles className="w-12 h-12 text-brand-purple" />}
                      {i === 3 && <Code className="w-12 h-12 text-brand-mint" />}
                      {i === 4 && <Layout className="w-12 h-12 text-white/50" />}
                    </motion.div>
                  ))}
                </div>
             </div>
          </div>
          {/* Floating cards */}
          <motion.div 
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-10 -right-10 glass p-6 rounded-2xl shadow-xl hidden lg:block"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-brand-mint/20 flex items-center justify-center">
                <CheckCircle2 className="text-brand-mint w-6 h-6" />
              </div>
              <div>
                <div className="text-sm font-bold">1,200+ Students</div>
                <div className="text-xs text-gray-500">Currently Learning</div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

const CourseSection = () => {
  const courses = [
    {
      id: 1,
      title: "AI 디자인 입문",
      desc: "디자이너를 위한 생성형 AI의 기초부터 실무 활용법까지 마스터합니다.",
      tag: "Beginner",
      icon: <Sparkles className="text-brand-blue" />,
      color: "from-brand-blue/10 to-brand-blue/5"
    },
    {
      id: 2,
      title: "실무형 프롬프트 디자인",
      desc: "정교한 결과물을 위한 고급 프롬프트 엔지니어링 기술을 배웁니다.",
      tag: "Advanced",
      icon: <Code className="text-brand-purple" />,
      color: "from-brand-purple/10 to-brand-purple/5"
    },
    {
      id: 3,
      title: "브랜드 콘텐츠 제작",
      desc: "AI를 활용하여 일관된 브랜드 아이덴티티와 마케팅 에셋을 구축합니다.",
      tag: "Business",
      icon: <Palette className="text-brand-mint" />,
      color: "from-brand-mint/10 to-brand-mint/5"
    },
    {
      id: 4,
      title: "비즈니스 자동화",
      desc: "AI 툴을 결합하여 워크플로우를 혁신하고 단시간에 결과물을 도출합니다.",
      tag: "Automation",
      icon: <Briefcase className="text-white" />,
      color: "from-white/10 to-white/5"
    }
  ];

  return (
    <section id="courses" className="py-40 px-6 bg-dark-bg/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">시대를 앞서가는 <span className="text-gradient">혁신적인 강의</span></h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">지금 바로 실무에 적용 가능한 AI 디자인 강의를 만나보세요.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {courses.map((course, idx) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={cn(
                "glass p-8 rounded-3xl card-hover flex flex-col h-full",
                course.color
              )}
            >
              <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-6">
                {course.icon}
              </div>
              <span className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-3 inline-block">{course.tag}</span>
              <h3 className="text-2xl font-bold mb-4">{course.title}</h3>
              <p className="text-gray-400 mb-8 flex-grow leading-relaxed">{course.desc}</p>
              <a 
                href="#curriculum"
                className="flex items-center gap-2 text-sm font-bold border border-white/20 px-5 py-2.5 rounded-full w-fit transition-all duration-300 hover:bg-white hover:text-black hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] group mt-auto"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#curriculum')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                자세히 보기 <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CurriculumSection = () => {
  const [activeTab, setActiveTab] = useState(0);
  
  const curriculumData = [
    {
      course: "AI 디자인 입문",
      modules: [
        { 
          title: <>Module 01.<br />생성형 AI의 이해</>, 
          items: ["AI 디자인 트렌드와 미래", "주요 디자인 AI 서비스 탐색 (Midjourney, Stable Diffusion)", "디자이너를 위한 AI 마인드셋"],
          icon: <Compass className="w-6 h-6" />,
          bgIcon: <Compass className="w-24 h-24" />
        },
        { 
          title: <>Module 02.<br />비주얼 에셋 생성기 기초</>, 
          items: ["프롬프트 기본 구조 이해", "라이팅, 구도, 스타일 제어법", "이미지 생성 및 업스케일링 실습"],
          icon: <Image className="w-6 h-6" />,
          bgIcon: <Image className="w-24 h-24" />
        },
        { 
          title: <>Module 03.<br />디자인 워크플로우 결합</>, 
          items: ["Canva / Figma AI 플러그인 활용", "AI로 배경 제거 및 리터칭 가속화", "실무 예제를 통한 이미지 합성 기초"],
          icon: <Zap className="w-6 h-6" />,
          bgIcon: <Zap className="w-24 h-24" />
        }
      ]
    },
    {
      course: "실무형 프롬프트 디자인",
      modules: [
        { 
          title: <>Module 01.<br />하이엔드 프롬프트 엔지니어링</>, 
          items: ["파라미터 심층 제어 기법", "사진학적 지식을 활용한 리얼리즘 구현", "반복 가능한 디자인 시스템 구축"],
          icon: <Cpu className="w-6 h-6" />,
          bgIcon: <Cpu className="w-24 h-24" />
        },
        { 
          title: <>Module 02.<br />일관된 캐릭터 및 스타일 유지</>, 
          items: ["멀티 이미지 프롬프팅 기법", "캐릭터 시트 제작 및 일관성 확보", "브랜드 전용 스타일 가이드 AI 학습"],
          icon: <Layers className="w-6 h-6" />,
          bgIcon: <Layers className="w-24 h-24" />
        },
        { 
          title: <>Module 03.<br />비주얼 스토리텔링</>, 
          items: ["AI 일러스트레이션 기획", "광고용 키비주활 제작 프로세스", "프롬프트 최적화를 통한 작업 시간 단축"],
          icon: <Wand2 className="w-6 h-6" />,
          bgIcon: <Wand2 className="w-24 h-24" />
        }
      ]
    }
  ];

  return (
    <section id="curriculum" className="py-40 px-6 bg-dark-bg">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-24">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 text-gradient tracking-tight">커리큘럼 상세</h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">당신의 성장을 위한 단계별 학습 로드맵을 확인하세요.</p>
        </div>

        <div className="flex justify-center gap-4 mb-16 flex-wrap">
          {curriculumData.map((data, idx) => (
            <button
              key={idx}
              onClick={() => setActiveTab(idx)}
              className={cn(
                "px-8 py-3.5 rounded-full text-sm font-bold transition-all duration-300 relative overflow-hidden",
                activeTab === idx 
                  ? "bg-brand-blue text-white shadow-xl shadow-brand-blue/30 scale-105" 
                  : "bg-white/5 text-gray-400 hover:bg-white/10 hover:text-gray-200"
              )}
            >
              {data.course}
              {activeTab === idx && (
                <motion.div 
                  layoutId="activeTab"
                  className="absolute inset-0 bg-gradient-to-r from-brand-blue to-brand-purple -z-10"
                />
              )}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div 
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="space-y-8"
          >
            {curriculumData[activeTab].modules.map((module, mIdx) => (
              <motion.div
                key={mIdx}
                whileHover={{ y: -8, backgroundColor: "rgba(255, 255, 255, 0.08)" }}
                className="glass p-12 md:p-14 rounded-[2.5rem] relative overflow-hidden group transition-all duration-500 border-white/5 hover:border-brand-purple/30"
              >
                <div className="absolute -top-10 -right-10 p-4 opacity-5 group-hover:opacity-20 group-hover:scale-110 transition-all duration-700 text-brand-purple rotate-12">
                  {module.bgIcon}
                </div>
                
                <div className="grid lg:grid-cols-[1fr_1.5fr] gap-12 lg:gap-20 relative z-10">
                  <div className="flex items-center gap-6 shrink-0 lg:pt-2">
                    <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-purple/20 to-brand-blue/20 flex items-center justify-center text-brand-purple group-hover:scale-110 transition-transform duration-500">
                      {module.icon}
                    </div>
                    <h3 className="text-2xl font-bold leading-tight">{module.title}</h3>
                  </div>

                  <ul className="grid grid-cols-1 gap-6">
                    {module.items.map((item, iIdx) => (
                      <motion.li 
                        key={iIdx}
                        initial={{ opacity: 0, x: 10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 * iIdx }}
                        className="flex items-center gap-4 text-gray-300 leading-relaxed group/item text-lg"
                      >
                        <div className="w-2 h-2 rounded-full bg-brand-mint group-hover/item:scale-150 transition-transform shrink-0" />
                        <span className="group-hover/item:text-white transition-colors">{item}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
        
        <div className="mt-16 text-center">
            <p className="text-gray-500 mb-6 italic text-sm">※ 강의 구성은 최신 트렌드와 기술 변화에 따라 일부 업데이트될 수 있습니다.</p>
            <button 
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary"
            >
              해당 강의 신청하기
            </button>
        </div>
      </div>
    </section>
  );
};

const Instructor = () => {
  return (
    <section id="instructor" className="py-40 px-6">
      <div className="max-w-7xl mx-auto bg-dark-surface p-12 md:p-20 rounded-[4rem] border border-white/5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-blue/10 blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2" />
        
        <div className="grid lg:grid-cols-2 gap-20 items-center relative z-10">
          <div>
            <div className="w-72 h-72 rounded-3xl bg-gray-800 mb-8 overflow-hidden relative group shadow-2xl shadow-brand-blue/20">
              <img 
                src="https://postfiles.pstatic.net/MjAyNjA1MTNfMjAw/MDAxNzc4NjE0NTkwMjA3.i-5WM512cHXOhlc06KQR8lZrHL99cIR7MTwvMIBmA18g.j8G9Ikqxk2SP-VrRG5l2gmksed6gdhiSHr88QsuK-gQg.PNG/4%EA%B0%95.png?type=w3840" 
                alt="Kanghee Lee" 
                className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/80 via-transparent to-transparent opacity-60" />
            </div>
            <h2 className="text-3xl font-bold mb-2">Kanghee Lee</h2>
            <p className="text-brand-blue font-bold mb-6 text-lg">AI Design Director & Lead Instructor</p>
            <p className="text-gray-400 mb-10 text-base leading-relaxed">
              글로벌 디자인 에이전시의 크리에이티브 디렉터 출신으로, 지난 10년간 디자인 업계의 변화를 이끌어 왔습니다. 현재는 AI 기술을 디자인 워크플로우에 결합하여 창의성의 한계를 넓히는 교육에 집중하고 있습니다.
            </p>
            <div className="flex items-center gap-4">
              <div className="glass glass-hover p-3 rounded-full cursor-pointer">
                <Instagram className="w-5 h-5" />
              </div>
              <div className="glass glass-hover p-3 rounded-full cursor-pointer">
                <Youtube className="w-5 h-5" />
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-2xl font-bold mb-8">교육 철학</h3>
            {[
              { title: "실무 중심의 교육", desc: "단순한 툴 배우기를 넘어 현업에서 바로 쓰이는 시나리오 기반의 강의를 제공합니다." },
              { title: "개별 맞춤 코칭", desc: "각 수강생의 배경에 맞춰 최적의 AI 디자인 워크플로우를 제안합니다." },
              { title: "지속적인 성장 커뮤니티", desc: "강의 종료 후에도 수강생들이 서로 소통하며 성장하는 커뮤니티를 운영합니다." }
            ].map((philosophy, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.2 }}
                className="flex gap-4"
              >
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-brand-purple/20 flex items-center justify-center text-brand-purple font-bold">
                  {idx + 1}
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-2">{philosophy.title}</h4>
                  <p className="text-gray-500 leading-relaxed">{philosophy.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Reviews = () => {
  const reviews = [
    {
      name: "이지훈",
      role: "IT 기업 디자이너",
      content: "AI 툴을 어떻게 업무에 적용할지 막막했는데, 이번 강의를 통해 업무 속도가 3배는 빨라졌어요. 진짜 혁명입니다.",
      img: "JH"
    },
    {
      name: "박서연",
      role: "쇼핑몰 창업자",
      content: "혼자서 다자인하느라 고생했는데, 클래스브릿지 덕분에 적은 비용으로도 브랜드 퀄리티를 유지할 수 있게 되었습니다.",
      img: "SY"
    },
    {
      name: "최민수",
      role: "자기계발에 진심인 직장인",
      content: "비전공자임에도 불구하고 커리큘럼이 너무 친절해서 AI 디자인에 자신감이 생겼습니다. 무조건 추천해요!",
      img: "MS"
    },
    {
      name: "김하늘",
      role: "프리랜서 일러스트레이터",
      content: "생성형 AI를 활용한 일러스트 작업이 이렇게 정교할 수 있는지 몰랐어요. 새로운 가능성을 봤습니다.",
      img: "HN"
    }
  ];

  const duplicatedReviews = [...reviews, ...reviews];

  return (
    <section id="reviews" className="py-40 bg-dark-bg overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-24 text-center">
        <span className="text-brand-mint font-bold uppercase tracking-widest text-sm mb-4 inline-block">Success Stories</span>
        <h2 className="text-4xl md:text-5xl font-bold mt-4 tracking-tight">수강생 리얼 후기</h2>
        <p className="text-xl text-gray-400 mt-6 max-w-2xl mx-auto leading-relaxed">클래스브릿지와 함께 성장한 분들의 생생한 목소리를 들어보세요.</p>
      </div>

      <div className="relative group">
        <motion.div 
          className="flex gap-8 w-fit px-6"
          animate={{ x: [0, -1200] }}
          transition={{ 
            duration: 40, 
            repeat: Infinity, 
            ease: "linear" 
          }}
        >
          {duplicatedReviews.map((review, idx) => (
            <div
              key={idx}
              className="glass p-12 rounded-[2.5rem] w-[450px] flex-shrink-0 relative overflow-hidden flex flex-col justify-between border-white/5"
            >
              <div className="absolute top-8 left-8 text-7xl text-white/5 font-serif pointer-events-none">“</div>
              <div className="relative z-10 flex-grow">
                <p className="text-xl text-gray-200 leading-[1.8] mb-10 italic">
                  {review.content}
                </p>
              </div>
              <div className="flex items-center gap-4 relative z-10 pt-8 border-t border-white/5">
                <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-brand-blue/20 to-brand-purple/20 flex items-center justify-center font-bold text-base border border-white/10 shrink-0 text-white">
                  {review.img}
                </div>
                <div className="flex flex-col justify-center">
                  <div className="font-bold text-white text-lg tracking-tight leading-none">{review.name}</div>
                  <div className="text-sm text-gray-500 mt-1.5">{review.role}</div>
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Gradient overlays for smooth fading edges */}
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-dark-bg to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-dark-bg to-transparent z-10 pointer-events-none" />
      </div>
    </section>
  );
};

const FAQ = () => {
  const faqs = [
    { q: "디자인 경험이 전혀 없는데 수강할 수 있나요?", a: "네, 비전공자나 초보자분들을 위한 'AI 디자인 입문' 과정이 준비되어 있습니다. 툴 사용법부터 기초 디자인 이론까지 차근차근 알려드립니다." },
    { q: "강의는 온라인으로 진행되나요?", a: "기본적으로 실시간 온라인 클래스와 VOD 녹화 강의가 혼합된 형태로 제공되어, 언제 어디서든 편하게 학습하실 수 있습니다." },
    { q: "AI 디자인 툴 유료 결제가 필요한가요?", a: "강의 내에서는 가급적 무료 버전을 활용하는 법도 함께 다루지만, 실무형 기술 교육을 위해 일부 유료 툴 사용을 권해드릴 수 있습니다." }
  ];

  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="py-40 px-6">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center text-gradient tracking-tight">자주 묻는 질문</h2>
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="glass rounded-2xl overflow-hidden">
              <button 
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                className="w-full p-6 flex items-center justify-between text-left hover:bg-white/10 transition-all duration-300"
              >
                <span className="font-bold text-lg">{faq.q}</span>
                <ChevronDown className={cn("w-5 h-5 transition-transform", openIdx === idx ? "rotate-180" : "")} />
              </button>
              <AnimatePresence>
                {openIdx === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="px-8 pb-8 pt-6 text-gray-300 border-t border-white/5 leading-relaxed text-lg">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    course: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('문의가 제출되었습니다. 빠른 시일 내에 연락드리겠습니다.');
  };

  return (
    <section id="contact" className="py-40 px-6 bg-dark-surface/50">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-24 items-center">
        <div>
          <h2 className="text-4xl md:text-5xl font-bold mb-8 tracking-tight">궁금한 점이 <br />있으신가요?</h2>
          <p className="text-xl text-gray-400 mb-16 leading-relaxed">
            강의 신청 및 협업 문의 등 궁금하신 내용을 작성해 주세요. 클래스브릿지 팀이 정성껏 도와드리겠습니다.
          </p>
          
                <div className="flex gap-4 items-center group cursor-pointer">
                  <div className="w-12 h-12 rounded-2xl glass group-hover:bg-brand-blue group-hover:text-white transition-all duration-300 flex items-center justify-center text-brand-blue">
                    <MessageCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Kakao Talk</div>
                    <div className="font-bold group-hover:text-brand-blue transition-colors">@classbridge_official</div>
                  </div>
                </div>
                <div className="flex gap-4 items-center group cursor-pointer">
                  <div className="w-12 h-12 rounded-2xl glass group-hover:bg-brand-purple group-hover:text-white transition-all duration-300 flex items-center justify-center text-brand-purple">
                    <Send className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Email</div>
                    <div className="font-bold group-hover:text-brand-purple transition-colors">contact@classbridge.com</div>
                  </div>
                </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="glass p-10 rounded-[3rem]"
        >
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500">이름</label>
                <input 
                  type="text" 
                  required
                  placeholder="홍길동"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-blue transition-colors"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500">연락처</label>
                <input 
                  type="text" 
                  required
                  placeholder="010-0000-0000"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-blue transition-colors"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-gray-500">관심 강의</label>
              <select 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-blue transition-colors appearance-none"
                value={formData.course}
                onChange={(e) => setFormData({...formData, course: e.target.value})}
              >
                <option value="" disabled className="bg-dark-bg">강의를 선택해주세요</option>
                <option value="basic" className="bg-dark-bg">AI 디자인 입문</option>
                <option value="prompt" className="bg-dark-bg">실무형 프롬프트 디자인</option>
                <option value="brand" className="bg-dark-bg">브랜드 콘텐츠 제작</option>
                <option value="automation" className="bg-dark-bg">비즈니스 자동화</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-gray-500">문의 내용</label>
              <textarea 
                rows={4}
                required
                placeholder="문의 내용을 입력하세요"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-blue transition-colors resize-none"
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
              ></textarea>
            </div>
            <button type="submit" className="w-full btn-primary py-4">문의 제출하기</button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-20 px-6 border-t border-white/5 bg-dark-bg">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-blue to-brand-purple flex items-center justify-center">
            <Sparkles className="text-white w-5 h-5" />
          </div>
          <span className="text-2xl font-display font-bold tracking-tighter">클래스브릿지</span>
        </div>
        <div className="text-base text-gray-500">
          © 2026 Class Bridge. All rights reserved.
        </div>
        <div className="flex gap-10">
          <a href="#" className="text-sm text-gray-500 hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="text-sm text-gray-500 hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

const KakaoFloat = () => {
  return (
    <motion.a
      href="https://kakao.com" // Placeholder for Kakao
      target="_blank"
      rel="noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      className="fixed bottom-8 right-8 w-16 h-16 bg-[#FEE500] text-[#3c1e1e] rounded-full shadow-2xl flex items-center justify-center z-50 cursor-pointer"
    >
      <MessageCircle fill="currentColor" />
    </motion.a>
  );
};

// --- App ---

export default function App() {
  return (
    <div className="min-h-screen text-gray-100 selection:bg-brand-purple selection:text-white">
      <Navbar />
      <Hero />
      <CourseSection />
      <CurriculumSection />
      <Instructor />
      <Reviews />
      <FAQ />
      <ContactForm />
      <Footer />
      <KakaoFloat />
    </div>
  );
}

