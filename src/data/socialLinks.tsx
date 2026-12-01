import type { ReactNode } from 'react';
import {
  FaEnvelope,
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaMedium,
  FaTwitter,
} from 'react-icons/fa';
import { HiDocumentDownload } from 'react-icons/hi';

interface SocialLink {
  name: string;
  url: string;
  icon: ReactNode;
  color: string;
}

export const socialLinks: SocialLink[] = [
  {
    name: 'Twitter',
    url: 'https://x.com/Manixh02',
    icon: <FaTwitter />,
    color: '#1DA1F2',
  },
  {
    name: 'LinkedIn',
    url: 'https://linkedin.com/in/imanish02',
    icon: <FaLinkedin />,
    color: '#0077B5',
  },
  {
    name: 'GitHub',
    url: 'https://github.com/ig-imanish',
    icon: <FaGithub />,
    color: '#333',
  },
  {
    name: 'Instagram',
    url: 'https://instagram.com/manixh.dev',
    icon: <FaInstagram />,
    color: '#E4405F',
  },
  {
    name: 'Medium',
    url: 'https://medium.com/@manixh02',
    icon: <FaMedium />,
    color: '#000000',
  },
  {
    name: 'Email',
    url: 'mailto:work.manishh02@gmail.com',
    icon: <FaEnvelope />,
    color: '#EA4335',
  },
  {
    name: 'Resume',
    url: 'https://drive.google.com/file/d/1zBwD9nwcVyMwwhu_FEQzQzrmD5Ky1V9x/view?usp=drivesdk',
    icon: <HiDocumentDownload />,
    color: '#FF6B6B',
  },
];
