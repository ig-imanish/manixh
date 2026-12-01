import type { ReactNode } from 'react';
import { FaGithub, FaMugHot, FaPaypal } from 'react-icons/fa';
import { HiCurrencyRupee } from 'react-icons/hi';
import { IoLogoUsd } from 'react-icons/io';
import {
  SiBitcoin,
  SiLitecoin,
  SiSolana,
  SiTether,
} from 'react-icons/si';

export interface QuickSupportLink {
  label: string;
  url: string;
  icon: ReactNode;
  subtext: string;
}

export const quickSupportLinks: QuickSupportLink[] = [
  {
    label: 'PayPal',
    url: 'https://paypal.me/manixh02',
    icon: <FaPaypal />,
    subtext: 'One-time gift via PayPal',
  },
  {
    label: 'Buy Me a Coffee',
    url: 'https://buymeacoffee.com/manixh',
    icon: <FaMugHot />,
    subtext: 'Fuel my late-night builds',
  },
  {
    label: 'GitHub Sponsors',
    url: 'https://github.com/sponsors/ig-imanish',
    icon: <FaGithub />,
    subtext: 'Recurring support on GitHub',
  },
];

export const upiId = 'hey.manish@fam';
export const upiIcon = <HiCurrencyRupee />;

export interface CryptoNetworkAddress {
  badge: string;
  address: string;
}

export interface CoinOption {
  key: 'USDT' | 'USDC' | 'SOL' | 'LTC' | 'BTC';
  label: string;
  icon: ReactNode;
  networks?: string[];
  addresses?: Record<string, CryptoNetworkAddress>;
  badge?: string;
  address?: string;
}

export const cryptoOptions: CoinOption[] = [
  {
    key: 'USDT',
    label: 'USDT',
    icon: <SiTether />,
    networks: ['AVAX C-Chain', 'Polygon', 'TRC20', 'SOL', 'BEP20'],
    addresses: {
      'AVAX C-Chain': {
        badge: 'AVAX C-Chain',
        address: '0xf4934684d9C5f3D6ec634B5089b000694E6FaB93',
      },
      Polygon: {
        badge: 'Polygon',
        address: '0xf4934684d9C5f3D6ec634B5089b000694E6FaB93',
      },
      TRC20: {
        badge: 'TRC-20',
        address: 'TYGQJk85Qhm818RGZtJV8CpMvqeK2JT8Vt',
      },
      SOL: {
        badge: 'SOL',
        address: '6u1N5igxZexWJFx2GcrGuJhmhPC1uftq5cPFd1asuEH6',
      },
      BEP20: {
        badge: 'BEP-20',
        address: '0xf4934684d9C5f3D6ec634B5089b000694E6FaB93',
      },
    },
  },
  {
    key: 'USDC',
    label: 'USDC',
    icon: <IoLogoUsd />,
    networks: ['BEP20', 'SOL', 'AVAX C-Chain', 'Polygon'],
    addresses: {
      BEP20: {
        badge: 'BEP-20',
        address: '0xf4934684d9C5f3D6ec634B5089b000694E6FaB93',
      },
      SOL: {
        badge: 'SOL',
        address: '6u1N5igxZexWJFx2GcrGuJhmhPC1uftq5cPFd1asuEH6',
      },
      'AVAX C-Chain': {
        badge: 'AVAX C-Chain',
        address: '0xf4934684d9C5f3D6ec634B5089b000694E6FaB93',
      },
      Polygon: {
        badge: 'Polygon',
        address: '0xf4934684d9C5f3D6ec634B5089b000694E6FaB93',
      },
    },
  },
  {
    key: 'SOL',
    label: 'SOL',
    icon: <SiSolana />,
    badge: 'SOL',
    address: '6u1N5igxZexWJFx2GcrGuJhmhPC1uftq5cPFd1asuEH6',
  },
  {
    key: 'LTC',
    label: 'LTC',
    icon: <SiLitecoin />,
    badge: 'LTC',
    address: 'ltc1qlvtnllrvcczzuwhng0nhdpuu8hktnu6t8pf093',
  },
  {
    key: 'BTC',
    label: 'BTC',
    icon: <SiBitcoin />,
    badge: 'BTC',
    address: 'bc1qlvtnllrvcczzuwhng0nhdpuu8hktnu6trantap',
  },
];
