import { motion } from 'framer-motion';

const links = ["Home", "Technology", "Workflow", "Features", "Dashboard"];

export default function NavLinks() {
  return (
    <div className="hidden lg:flex items-center gap-8">
      {links.map((link) => (
        <a key={link} href={`#${link.toLowerCase()}`} className="relative group text-sm font-medium text-gray-400 hover:text-white transition-colors">
          {link}
          <span className="absolute -bottom-1 left-0 w-0 h-px bg-gradient-to-r from-[#00F5FF] to-[#7B2EFF] transition-all group-hover:w-full" />
        </a>
      ))}
    </div>
  );
}
