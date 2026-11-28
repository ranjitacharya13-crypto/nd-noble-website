import { motion } from 'framer-motion';
import { Reveal, RevealText, SectionLabel } from './ui/index.jsx';

const programmes = [
  { number: '01', title: 'Life Skill Training', text: 'Focus on personal development, confidence, communication, interpersonal relationships and essential everyday life capabilities.' },
  { number: '02', title: 'English Communication Training', text: 'Focus on spoken English, professional communication, vocabulary, fluency, presentation and confidence.' },
  { number: '03', title: 'Corporate Life Skills', text: 'Focus on workplace behaviour, professional communication, teamwork, leadership, time management and organizational effectiveness.' },
  { number: '04', title: 'Outbound and Adventure Training', text: 'Focus on experiential learning, teamwork, collaboration, leadership, trust and practical problem-solving through outdoor activities.' },
  { number: '05', title: 'Career Counselling', text: 'Focus on career awareness, individual strengths, career pathways, professional goals and informed career decisions.' },
  { number: '06', title: 'Employability and Placement Training', text: 'Focus on interview preparation, resume development, workplace readiness, communication and employment skills.' },
  { number: '07', title: 'HR and Recruitment Assignment', text: 'Focus on recruitment processes, candidate evaluation, interviewing, HR coordination and related professional assignments.' },
  { number: '08', title: 'Faculty Development Training', text: 'Focus on teaching effectiveness, professional development, communication, instructional practices and continuous learning.' },
];

export default function Programmes() {
  return (
    <section className="relative bg-[#F1ECE1] py-20 text-ink sm:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-[1560px] px-6 sm:px-8 lg:px-12 xl:px-20">
        <SectionLabel index="03" label="Our Expertise" />
        <RevealText
          lines={['Programs Designed', 'for Meaningful Growth.']}
          className="font-display font-light leading-[0.94] tracking-[-0.025em] mt-10 max-w-4xl text-[clamp(2.2rem,4.8vw,4.8rem)]"
          stagger={0.035}
        />
        <div className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {programmes.map((item, index) => (
            <motion.article
              key={item.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: index * 0.03, ease: [0.22, 1, 0.36, 1] }}
              className="border-t border-ink/12 pt-6"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] sm:text-xs text-champagne-dark">{item.number}</span>
              <h3 className="mt-4 font-display text-2xl leading-tight text-ink sm:text-[1.7rem]">{item.title}</h3>
              <Reveal as="p" className="mt-4 text-base font-light leading-[1.85] text-ink/70" delay={0.04} y={14} duration={0.6}>
                {item.text}
              </Reveal>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
