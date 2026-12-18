import { motion } from 'framer-motion';
import { ArrowDown, Download, MapPin } from 'lucide-react';
import { assetUrl, profile, roles, terminal } from '../config/site';
import { useTyping } from '../hooks/useTyping';
import SocialLinks from './SocialLinks';

const container = { hidden: {}, show: { transition: { staggerChildren: 0.09 } } };
const item = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

export default function Hero() {
  const typed = useTyping(roles);

  return (
    <section id="home" aria-labelledby="hero-title" className="hero-backdrop flex min-h-screen items-center pb-16 pt-28">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
        <motion.div variants={container} initial="hidden" animate="show" className="lg:col-span-7">
          <motion.p variants={item} className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-3 py-1 text-sm text-muted">
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            {profile.availability}
          </motion.p>

          <motion.h1
            id="hero-title"
            variants={item}
            className="mt-6 font-display text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-7xl"
          >
            {profile.name}
          </motion.h1>

          <motion.p variants={item} className="mt-5 h-8 font-mono text-lg text-accent sm:text-xl">
            <span className="sr-only">{roles.join(', ')}</span>
            <span aria-hidden="true">
              {'> '}
              {typed}
              <span className="caret ml-0.5 inline-block h-5 w-2 translate-y-1 bg-accent" />
            </span>
          </motion.p>

          <motion.p variants={item} className="mt-4 max-w-xl text-base font-medium text-fg/90 sm:text-lg">
            {profile.headline}
          </motion.p>

          <motion.p variants={item} className="mt-4 max-w-xl text-muted">
            {profile.intro}
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn btn-primary">
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
              View My Projects
            </a>
            <a href={assetUrl(profile.cvPath)} download className="btn btn-ghost">
              <Download className="h-4 w-4" aria-hidden="true" />
              Download CV
            </a>
            <SocialLinks className="sm:ml-2" />
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35, ease: 'easeOut' }}
          className="lg:col-span-5"
        >
          {profile.photo && (
            <img
              src={assetUrl(profile.photo)}
              alt={`Portrait of ${profile.name}`}
              width="640"
              height="640"
              fetchpriority="high"
              className="mb-5 h-36 w-36 rounded-2xl border border-line object-cover shadow-lg shadow-black/20 sm:h-40 sm:w-40"
            />
          )}
          <div className="glass overflow-hidden rounded-2xl shadow-xl shadow-black/10">
            <div className="flex items-center gap-2 border-b border-line px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-line" aria-hidden="true" />
              <span className="h-3 w-3 rounded-full bg-line" aria-hidden="true" />
              <span className="h-3 w-3 rounded-full bg-line" aria-hidden="true" />
              <span className="ml-3 flex items-center gap-1.5 font-mono text-xs text-muted">
                <MapPin className="h-3 w-3" aria-hidden="true" />
                profile.txt
              </span>
            </div>
            <dl className="space-y-3 p-5 font-mono text-sm">
              {terminal.map(({ key, value }) => (
                <div key={key} className="grid grid-cols-[6.5rem_1fr] gap-3">
                  <dt className="text-accent">{key}</dt>
                  <dd className="text-fg/90">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
