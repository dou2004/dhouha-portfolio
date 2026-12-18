import { profile } from '../config/site';
import SocialLinks from './SocialLinks';

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 sm:flex-row sm:px-8">
        <div className="text-center sm:text-left">
          <p className="font-display text-lg font-bold">{profile.name}</p>
          <p className="text-sm text-muted">
            &copy; {new Date().getFullYear()} {profile.name}. Built with React, Vite, Tailwind CSS and Framer Motion.
          </p>
        </div>
        <SocialLinks />
      </div>
    </footer>
  );
}
