import type { MouseEvent, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { smoothScrollToId } from '../utils/smoothScroll';

type Variant = 'primary' | 'accent' | 'default' | 'ghost';

interface CommonProps {
  variant?: Variant;
  size?: 'md' | 'sm';
  className?: string;
  children: ReactNode;
}

type ButtonAsLink = CommonProps & {
  to: string;
  href?: never;
  onClick?: never;
  download?: never;
};

type ButtonAsAnchor = CommonProps & {
  href: string;
  download?: string;
  target?: string;
  rel?: string;
  to?: never;
  onClick?: never;
};

type ButtonAsButton = CommonProps & {
  onClick: () => void;
  type?: 'button' | 'submit';
  to?: never;
  href?: never;
  download?: never;
};

export type ActionButtonProps = ButtonAsLink | ButtonAsAnchor | ButtonAsButton;

/**
 * Interactive button system inspired by Resume-Nextjs:
 * subtle upward lift, gentle scale, sliding fill, and icon nudge on hover.
 */
export function ActionButton(props: ActionButtonProps) {
  const variantClass =
    props.variant === 'primary'
      ? 'ui-btn--primary'
      : props.variant === 'accent'
        ? 'ui-btn--accent'
        : props.variant === 'ghost'
          ? 'ui-btn--ghost'
          : '';
  const sizeClass = props.size === 'sm' ? 'ui-btn--sm' : '';
  const classes = `ui-btn ${variantClass} ${sizeClass} ${props.className ?? ''}`.trim();

  if ('to' in props && props.to !== undefined) {
    return (
      <Link to={props.to} className={classes}>
        {props.children}
      </Link>
    );
  }

  if ('href' in props && props.href !== undefined) {
    const isHashLink = props.href.startsWith('#') && props.href.length > 1;
    const handleHashClick = isHashLink
      ? (event: MouseEvent<HTMLAnchorElement>) => {
          event.preventDefault();
          smoothScrollToId(props.href.slice(1));
        }
      : undefined;

    return (
      <a
        href={props.href}
        download={props.download}
        target={props.target}
        rel={props.rel}
        onClick={handleHashClick}
        className={classes}
      >
        {props.children}
      </a>
    );
  }

  return (
    <button type={props.type ?? 'button'} onClick={props.onClick} className={classes}>
      {props.children}
    </button>
  );
}

