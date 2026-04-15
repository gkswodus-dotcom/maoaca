import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SkipForward } from 'lucide-react';

interface IntroProps {
  onComplete: () => void;
  onTriggerBgm: () => void;
}

const script = [
  { bg: '01.png', text: "루메리아 아카데미의 화려한 교정 뒤편, 인적 드문 숲길을 걷는 발걸음은 납덩이를 매단 듯 무거웠다." },
  { bg: '01.png', text: "시골 마을에서는 '천재가 나타났다'며 온 동네가 잔치를 벌였고, 부모님은 평생 일궈온 전답까지 정리하며 아카데미 입학금을 마련해 주셨다." },
  { bg: '01.png', text: "하지만 그 기대를 한 몸에 받고 입성한 이곳은 괴물 같은 재능을 가진 천재들의 소굴이었다." },
  { bg: '01.png', text: "아무리 잠을 줄여가며 훈련해도 타고난 마력의 한계는 명확했다. 랭킹은 언제나 바닥을 전전했고, 성적표를 받아들 때마다 고향에 계신 부모님의 거친 손마디가 떠올라 가슴이 미어졌다." },
  { bg: '01.png', speaker: "나", text: "하아... 다음 학기 등록금이 정말 문제네. 최소한 랭킹 10위권 안에는 들어야 장학금을 받아서 학비 걱정이 없을 텐데. 이 실력으로 그게 가당키나 한 소린가." },
  { bg: '01.png', text: "한숨 섞인 독백을 내뱉으며 정처 없이 숲 깊숙한 곳으로 들어가던 중, 눈에 기묘한 입구가 들어왔다. 덩굴과 이끼가 잔뜩 뒤덮여 있어 관리가 전혀 되지 않은 듯한, 방치된 하급 던전의 입구였다." },
  { bg: '02.png', choice: "들어간다" },
  { bg: '02.png', text: "아카데미 구역 내에 이런 곳이 있었나 싶었지만, 뭐라도 실마리를 잡고 싶은 절박함에 홀린 듯 던전 안으로 발을 들였다." },
  { bg: '02.png', text: "던전 안은 서늘하고 습한 공기가 가득했으나, 예상과 달리 위협적인 마물은커녕 쥐새끼 한 마리 보이지 않았다. 그저 낡은 석재 조각들과 먼지 섞인 정적만이 감돌 뿐이었다." },
  { bg: '02.png', text: "실망감을 안고 발길을 돌리려던 찰나, 구석진 제단 아래 굴러다니는 물체 하나가 시선을 붙잡았다." },
  { bg: '02.png', text: "그것은 낡다 못해 기괴한 가죽으로 감싸진 책이었다. 특이하게도 육중한 쇠사슬이 여러 겹으로 책을 칭칭 동여매고 있었고, 그 쇠사슬 사이로 희미하지만 분명한 마력이 실핏줄처럼 흐르고 있었다." },
  { bg: '03.png', speaker: "나", text: "이건... 평범한 책이 아니야. 누군가 일부러 여기에 버려둔 건가, 아니면..." },
  { bg: '03.png', choice: "책을 집는다" },
  { bg: '03.png', text: "무언가에 홀린 듯 바닥에 떨어진 사슬 뭉치를 집어 들었다. 차가운 금속의 감촉과 함께 심장을 울리는 기묘한 진동이 손끝을 타고 전해졌다.", triggerBgm: true },
  { bg: '03.png', text: "이것이 자신의 운명을 송두리째 뒤바꿔놓을 마왕의 고서라는 사실을, 이때만 해도 전혀 알지 못했다." },
  { bg: '03.png', showLogo: true }
];

export default function Intro({ onComplete, onTriggerBgm }: IntroProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const currentLine = script[currentIndex];

  useEffect(() => {
    if (currentLine?.triggerBgm) {
      onTriggerBgm();
    }

    if (currentLine?.showLogo) {
      const timer = setTimeout(() => {
        onComplete();
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [currentIndex, currentLine, onTriggerBgm, onComplete]);

  const handleNext = () => {
    if (currentLine?.choice || currentLine?.showLogo) return;
    if (currentIndex < script.length - 1) {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const handleChoice = () => {
    setCurrentIndex(prev => prev + 1);
  };

  const handleSkip = (e: React.MouseEvent) => {
    e.stopPropagation();
    onTriggerBgm();
    onComplete();
  };

  return (
    <div 
      className="relative w-full h-screen bg-black overflow-hidden font-sans text-white select-none"
      onClick={handleNext}
    >
      {/* Top Controls */}
      <div className="absolute top-6 right-20 z-50 flex gap-4">
        <button 
          onClick={handleSkip}
          className="flex items-center gap-2 px-5 py-3 bg-white/10 hover:bg-white/20 rounded-full backdrop-blur-md transition-all border border-white/10 text-sm font-bold tracking-widest uppercase"
        >
          <span>Skip</span>
          <SkipForward size={16} />
        </button>
      </div>

      <AnimatePresence mode="wait">
        {!currentLine?.showLogo ? (
          <motion.div 
            key={currentLine.bg}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0 bg-cover bg-center grayscale opacity-60"
            style={{ backgroundImage: `url(https://d7a.uk/34/${currentLine.bg})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
          </motion.div>
        ) : null}
      </AnimatePresence>

      <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-16 z-10">
        <AnimatePresence mode="wait">
          {currentLine?.choice ? (
            <motion.div 
              key={`choice-${currentIndex}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex justify-center mb-32"
            >
              <button 
                onClick={(e) => { e.stopPropagation(); handleChoice(); }}
                className="px-10 py-4 bg-white text-black font-bold text-lg rounded-full shadow-[0_0_30px_rgba(255,255,255,0.3)] hover:scale-105 transition-transform"
              >
                [ {currentLine.choice} ]
              </button>
            </motion.div>
          ) : currentLine?.showLogo ? (
            <motion.div 
              key="logo"
              initial={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              transition={{ duration: 2, ease: "easeOut" }}
              className="absolute inset-0 flex items-center justify-center bg-black"
            >
              <img src="https://d7a.uk/16/로고.png" alt="Logo" className="w-[300px] md:w-[500px] object-contain grayscale" />
            </motion.div>
          ) : (
            <motion.div 
              key={`text-${currentIndex}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="max-w-4xl mx-auto w-full"
            >
              {currentLine?.speaker && (
                <div className="text-white/50 font-bold mb-2 text-lg tracking-widest">
                  {currentLine.speaker}
                </div>
              )}
              <div className="text-xl md:text-2xl leading-relaxed font-light text-white/90 drop-shadow-lg">
                {currentLine?.text}
              </div>
              <div className="mt-8 text-white/30 text-sm flex items-center gap-2 animate-pulse">
                <span>Click to continue</span>
                <div className="w-4 h-[1px] bg-white/30" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
