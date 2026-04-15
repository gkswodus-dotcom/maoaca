import { motion } from 'motion/react';

export default function World() {
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <section className="relative">
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp} className="mb-20">
        <h2 className="text-4xl md:text-6xl font-serif font-bold mb-6 tracking-tight">WORLDVIEW</h2>
        <div className="w-20 h-[1px] bg-white/30" />
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
          <h3 className="text-2xl font-bold mb-6 flex items-center gap-4">
            <span className="text-white/40 font-serif text-sm tracking-widest">01</span>
            에테르니아
          </h3>
          <p className="text-white/70 leading-relaxed font-light mb-6">
            마도공학과 이종족, 마법이 존재하는 중세 판타지 세계. 120년 전 마왕이 봉인되었으나, 10년 전 다른 마왕이 부활한 상태. 현재 마왕은 마계에서 별다른 활동을 보이지 않고 있다.
          </p>
          <div className="flex flex-wrap gap-3">
            {['성왕국 루아스', '철혈제국 바르칸', '마법국 헬레네', '마계 폰타스'].map(nation => (
              <span key={nation} className="px-4 py-2 border border-white/10 rounded-full text-xs text-white/60">{nation}</span>
            ))}
          </div>
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
          <h3 className="text-2xl font-bold mb-6 flex items-center gap-4">
            <span className="text-white/40 font-serif text-sm tracking-widest">02</span>
            루메리아 아카데미
          </h3>
          <p className="text-white/70 leading-relaxed font-light mb-6">
            신분제 사회에서 오직 실력만으로 대우받을 수 있는 아카데미. 4학년제로 학년당 100명, 총 400명의 엘리트가 모여있다.
          </p>
          <div className="space-y-4">
            <div className="border-l border-white/20 pl-4">
              <h4 className="font-bold text-sm mb-1">워리어</h4>
              <p className="text-xs text-white/50">전사, 체술</p>
            </div>
            <div className="border-l border-white/20 pl-4">
              <h4 className="font-bold text-sm mb-1">메이지</h4>
              <p className="text-xs text-white/50">원소마법, 소환, 연금술</p>
            </div>
            <div className="border-l border-white/20 pl-4">
              <h4 className="font-bold text-sm mb-1">성직자</h4>
              <p className="text-xs text-white/50">성기사, 신성마법, 전략전술, 정보전</p>
            </div>
          </div>
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="md:col-span-2 bg-white/5 border border-white/10 p-8 md:p-12 rounded-2xl">
          <h3 className="text-2xl font-bold mb-6 flex items-center gap-4">
            <span className="text-white/40 font-serif text-sm tracking-widest">03</span>
            마기 (Magi) 시스템
          </h3>
          <p className="text-white/70 leading-relaxed font-light mb-8 max-w-3xl">
            리리스의 힘이자 마력과 비슷한 성질. 타인은 이를 마력으로 착각한다. 마기가 <span className="text-white font-bold">1000</span>이 넘어가면 스스로 컨트롤하지 못하는 '마인'이 되어버린다. 이를 진정시키려면 생명력의 쌍방 교환이 필수적이다.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div>
              <h4 className="text-sm font-bold tracking-widest uppercase text-white/50 mb-4 border-b border-white/10 pb-2">상승 요인</h4>
              <ul className="space-y-3">
                <li className="flex justify-between text-sm"><span className="text-white/70">하급 마법</span> <span>+30</span></li>
                <li className="flex justify-between text-sm"><span className="text-white/70">중급 마법</span> <span>+100</span></li>
                <li className="flex justify-between text-sm"><span className="text-white/70">대마법 / 비기</span> <span>+300</span></li>
                <li className="flex justify-between text-sm"><span className="text-white/70">마왕의 권능</span> <span>+500</span></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-bold tracking-widest uppercase text-white/50 mb-4 border-b border-white/10 pb-2">감소 요인</h4>
              <ul className="space-y-3">
                <li className="flex justify-between text-sm"><span className="text-white/70">스킨십</span> <span>-10 ~ 30</span></li>
                <li className="flex justify-between text-sm"><span className="text-white/70">키스</span> <span>-50 ~ 100</span></li>
                <li className="flex justify-between text-sm"><span className="text-white/70">섹스</span> <span>-100 ~ 120</span></li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
