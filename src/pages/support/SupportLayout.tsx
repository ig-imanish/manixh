import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import {
  HiArrowLeft,
  HiArrowRight,
  HiCheck,
  HiChevronDown,
  HiClipboardCopy,
  HiLink,
  HiQrcode,
} from 'react-icons/hi';
import { Link } from 'react-router-dom';
import { QRCodeCanvas } from 'qrcode.react';
import Footer from '../../components/footer/Footer';
import SectionTitle from '../../components/sectionTitle/SectionTitle';
import {
  cryptoOptions,
  quickSupportLinks,
  upiIcon,
  upiId,
  type CryptoNetworkAddress,
} from '../../data/support';
import './SupportLayout.css';

async function copyToClipboard(text: string): Promise<boolean> {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // fall through to the legacy fallback
    }
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

function useCopy(timeout = 2000) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    },
    [],
  );

  const copy = useCallback(
    async (text: string) => {
      const ok = await copyToClipboard(text);
      if (!ok) return false;
      setCopied(true);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), timeout);
      return true;
    },
    [timeout],
  );

  return { copied, copy };
}

interface SelectOption<T extends string> {
  value: T;
  label: string;
  icon?: ReactNode;
}

interface SelectProps<T extends string> {
  id: string;
  label: string;
  value: T;
  options: SelectOption<T>[];
  onChange: (value: T) => void;
}

function Select<T extends string>({
  id,
  label,
  value,
  options,
  onChange,
}: SelectProps<T>) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(() =>
    Math.max(
      0,
      options.findIndex((option) => option.value === value),
    ),
  );
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listboxRef = useRef<HTMLUListElement>(null);
  const typeaheadRef = useRef('');
  const typeaheadTimerRef = useRef<number | null>(null);

  const selected = options.find((option) => option.value === value) ?? null;

  useEffect(() => {
    const index = options.findIndex((option) => option.value === value);
    setActiveIndex(index < 0 ? 0 : index);
  }, [options, value]);

  const clearTypeahead = useCallback(() => {
    typeaheadRef.current = '';
    if (typeaheadTimerRef.current !== null) {
      window.clearTimeout(typeaheadTimerRef.current);
      typeaheadTimerRef.current = null;
    }
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    clearTypeahead();
  }, [clearTypeahead]);

  useEffect(() => {
    if (open) listboxRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const activeEl = listboxRef.current?.querySelector<HTMLElement>(
      `[role="option"][data-index="${activeIndex}"]`,
    );
    activeEl?.scrollIntoView({ block: 'nearest' });
  }, [open, activeIndex]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) close();
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open, close]);

  const selectOption = (next: T) => {
    onChange(next);
    close();
    triggerRef.current?.focus();
  };

  const openSelect = (index: number) => {
    setActiveIndex(index);
    setOpen(true);
  };

  const handleTriggerKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    switch (event.key) {
      case 'Enter':
      case ' ':
      case 'ArrowDown':
        event.preventDefault();
        if (!open) {
          openSelect(
            Math.max(
              0,
              options.findIndex((option) => option.value === value),
            ),
          );
        }
        break;
      case 'ArrowUp':
        event.preventDefault();
        if (!open) openSelect(options.length - 1);
        break;
      case 'Escape':
        if (open) close();
        break;
    }
  };

  const handleTypeahead = (key: string) => {
    const search = (typeaheadRef.current + key).toLowerCase();
    typeaheadRef.current = search;
    if (typeaheadTimerRef.current !== null) {
      window.clearTimeout(typeaheadTimerRef.current);
    }
    typeaheadTimerRef.current = window.setTimeout(clearTypeahead, 500);
    const index = options.findIndex((option) =>
      option.label.toLowerCase().startsWith(search),
    );
    if (index !== -1) setActiveIndex(index);
  };

  const handleListboxKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
    const count = options.length;
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        setActiveIndex((index) => (index + 1) % count);
        break;
      case 'ArrowUp':
        event.preventDefault();
        setActiveIndex((index) => (index - 1 + count) % count);
        break;
      case 'Home':
        event.preventDefault();
        setActiveIndex(0);
        break;
      case 'End':
        event.preventDefault();
        setActiveIndex(count - 1);
        break;
      case 'Enter':
      case ' ':
        event.preventDefault();
        if (count > 0) selectOption(options[activeIndex].value);
        break;
      case 'Escape':
        event.preventDefault();
        close();
        triggerRef.current?.focus();
        break;
      case 'Tab':
        close();
        break;
      default:
        if (event.key.length === 1 && /^[\p{L}\p{N}]$/u.test(event.key)) {
          handleTypeahead(event.key);
        }
    }
  };

  const labelId = `${id}-label`;
  const listboxId = `${id}-listbox`;

  return (
    <div className="support-select" ref={containerRef}>
      <span id={labelId} className="support-select-label">
        {label}
      </span>
      <button
        ref={triggerRef}
        type="button"
        className="support-select-trigger"
        aria-labelledby={labelId}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        onClick={() => {
          if (open) {
            close();
            triggerRef.current?.focus();
          } else {
            openSelect(activeIndex);
          }
        }}
        onKeyDown={handleTriggerKeyDown}
      >
        {selected?.icon && (
          <span className="support-select-trigger-icon" aria-hidden="true">
            {selected.icon}
          </span>
        )}
        <span>{selected?.label}</span>
        <HiChevronDown className="support-select-chevron" aria-hidden="true" />
      </button>
      {open && (
        <ul
          ref={listboxRef}
          id={listboxId}
          className="support-select-listbox"
          role="listbox"
          tabIndex={-1}
          aria-labelledby={labelId}
          aria-activedescendant={`${id}-option-${activeIndex}`}
          onKeyDown={handleListboxKeyDown}
        >
          {options.map((option, index) => (
            <li
              key={option.value}
              id={`${id}-option-${index}`}
              role="option"
              data-index={index}
              aria-selected={option.value === value}
              className={`support-select-option${
                index === activeIndex ? ' support-select-option-active' : ''
              }${option.value === value ? ' support-select-option-selected' : ''}`}
              onClick={() => selectOption(option.value)}
            >
              {option.icon && (
                <span className="support-select-option-icon" aria-hidden="true">
                  {option.icon}
                </span>
              )}
              <span>{option.label}</span>
              {option.value === value && (
                <HiCheck className="support-select-check" aria-hidden="true" />
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function CopyButton({
  label,
  copied,
  onCopy,
}: {
  label: string;
  copied: boolean;
  onCopy: () => void;
}) {
  return (
    <>
      <button
        type="button"
        className={`support-copy-btn${
          copied ? ' support-copy-btn-copied' : ''
        }`}
        onClick={onCopy}
        aria-label={copied ? `${label} copied` : `Copy ${label}`}
      >
        {copied ? (
          <HiCheck aria-hidden="true" />
        ) : (
          <HiClipboardCopy aria-hidden="true" />
        )}
      </button>
      <span className="support-copy-status" role="status">
        {copied ? 'Copied' : ''}
      </span>
    </>
  );
}

function CopyLinkButton({ url, label }: { url: string; label: string }) {
  const { copied, copy } = useCopy();
  return (
    <button
      type="button"
      className={`support-quick-copy${
        copied ? ' support-quick-copy-copied' : ''
      }`}
      onClick={() => copy(url)}
      aria-label={copied ? `${label} link copied` : `Copy ${label} link`}
      title={copied ? 'Link copied' : 'Copy link'}
    >
      {copied ? <HiCheck aria-hidden="true" /> : <HiLink aria-hidden="true" />}
    </button>
  );
}

type CoinKey = (typeof cryptoOptions)[number]['key'];

function CryptoSection() {
  const [coinKey, setCoinKey] = useState<CoinKey>('USDT');
  const [network, setNetwork] = useState<string>(
    cryptoOptions[0].networks?.[0] ?? '',
  );
  const [showQr, setShowQr] = useState(false);
  const { copied, copy } = useCopy();

  const coin = cryptoOptions.find((option) => option.key === coinKey) ?? null;

  const handleCoinChange = (key: CoinKey) => {
    setCoinKey(key);
    const next = cryptoOptions.find((option) => option.key === key);
    if (next?.networks) setNetwork(next.networks[0]);
  };

  const addressInfo: CryptoNetworkAddress | undefined = coin
    ? coin.networks
      ? coin.addresses?.[network]
      : { badge: coin.badge ?? coin.label, address: coin.address ?? '' }
    : undefined;

  const resolvedAddress = addressInfo?.address ?? '';
  const badge = addressInfo?.badge ?? '';

  const coinOptions: SelectOption<CoinKey>[] = cryptoOptions.map((option) => ({
    value: option.key,
    label: option.label,
    icon: option.icon,
  }));

  const networkOptions: SelectOption<string>[] = coin?.networks
    ? coin.networks.map((net) => ({
        value: net,
        label: coin.addresses?.[net]?.badge ?? net,
      }))
    : [];

  return (
    <div>
      <div
        className={`support-select-row${
          coin?.networks ? ' support-select-row-networks' : ''
        }`}
      >
        <Select
          id="support-coin"
          label="Coin"
          value={coinKey}
          options={coinOptions}
          onChange={handleCoinChange}
        />
        {coin?.networks && (
          <Select
            id="support-network"
            label="Network"
            value={network}
            options={networkOptions}
            onChange={setNetwork}
          />
        )}
      </div>

      <div className="support-address-box">
        <div className="support-address-row">
          <span className="support-badge">{badge}</span>
          <span className="support-address" title={resolvedAddress}>
            {resolvedAddress}
          </span>
          <CopyButton
            label="wallet address"
            copied={copied}
            onCopy={() => copy(resolvedAddress)}
          />
        </div>
        <div className="support-address-actions">
          <button
            type="button"
            className="support-text-btn"
            onClick={() => setShowQr((current) => !current)}
          >
            <HiQrcode aria-hidden="true" />
            <span>{showQr ? 'Hide QR' : 'Show QR'}</span>
          </button>
        </div>
        {showQr && resolvedAddress && (
          <div
            className="support-qr"
            role="img"
            aria-label={`QR code for ${coin?.label ?? 'crypto'} wallet address${
              coin?.networks ? ` on ${badge}` : ''
            }`}
          >
            <QRCodeCanvas
              value={resolvedAddress}
              size={168}
              level="M"
              marginSize={4}
              fgColor="#0b0d0e"
              bgColor="#ffffff"
              aria-hidden="true"
            />
          </div>
        )}
      </div>

      <p className="support-crypto-note">
        Double-check the network before sending — sending on the wrong network
        may result in loss of funds.
      </p>
    </div>
  );
}

export default function SupportLayout() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const { copied: upiCopied, copy: copyUpi } = useCopy();

  return (
    <div className="support-layout">
      <div className="support-container standard-container">
        <SectionTitle>/support</SectionTitle>
        <p className="support-description">
          If my work has helped you, here's how to support it.
        </p>

        <section className="support-section">
          <h3 className="support-section-title">Quick Support</h3>
          <p className="support-section-desc">
            Three fast platforms for one-time support.
          </p>
          <div className="support-quick-grid">
            {quickSupportLinks.map((link) => (
              <div key={link.label} className="support-quick-card-wrap">
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="support-quick-card"
                >
                  <span className="support-quick-icon" aria-hidden="true">
                    {link.icon}
                  </span>
                  <span className="support-quick-label">{link.label}</span>
                  <span className="support-quick-subtext">{link.subtext}</span>
                </a>
                <CopyLinkButton url={link.url} label={link.label} />
              </div>
            ))}
          </div>
        </section>

        <section className="support-section">
          <h3 className="support-section-title">UPI (India)</h3>
          <p className="support-section-desc">
            Instant transfers for supporters in India.
          </p>
          <div className="support-upi-row">
            <span className="support-upi-icon" aria-hidden="true">
              {upiIcon}
            </span>
            <span className="support-upi-id" title={upiId}>
              {upiId}
            </span>
            <CopyButton
              label="UPI ID"
              copied={upiCopied}
              onCopy={() => copyUpi(upiId)}
            />
          </div>
        </section>

        <section className="support-section">
          <h3 className="support-section-title">Crypto</h3>
          <p className="support-section-desc">
            Direct wallet transfers — pick a coin, then its network.
          </p>
          <CryptoSection />
        </section>

        <div className="view-all-projects">
          <Link to="/" className="view-all-btn" aria-label="back to home">
            <HiArrowLeft className="arrow-icon" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/projects"
            className="view-all-btn"
            aria-label="View Projects"
          >
            <span>View Projects</span>
            <HiArrowRight className="arrow-icon" />
          </Link>
        </div>
      </div>
      <Footer />
    </div>
  );
}
