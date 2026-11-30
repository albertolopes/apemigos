'use client';
import { NavLink } from './NavLink';
import { useCallback, useEffect, useMemo, useState } from 'react';
import type { LinkProps } from 'next/link';
import { usePathname } from 'next/navigation';

const baseNavbarItems = [
  { ref: '/', label: 'Início' },
  { ref: '/about', label: 'Sobre a Apemigos' },
  { ref: '/news', label: 'Notícias' },
  // { ref: '/projects', label: 'Projetos' },
  { ref: '/alto-custo', label: 'Alto Custo' },
  { ref: '/jornada-em', label: 'Jornada com EM' },
  //   { ref: '/team', label: 'Equipe' },
  // { ref: '/association', label: 'Cartão da pessoa com EM' },
  { ref: '/contact', label: 'Contato' },
  { ref: '/doe', label: 'Doe', highlighted: true },
];

const StyledNavLink = ({
  isActive,
  highlighted,
  className,
  ...linkProps
}: LinkProps & {
  isActive: boolean;
  highlighted?: boolean;
  children: React.ReactNode;
  className?: string;
}) => (
  <NavLink
    className={`${className ?? ''} ${
      highlighted
        ? 'inline-flex items-center rounded-full bg-orange-500 px-4 py-2 font-site text-sm text-white shadow-sm shadow-orange-500/20 ring-1 ring-orange-500/20 transition hover:-translate-y-0.5 hover:bg-orange-600 hover:shadow-md'
        : isActive
        ? 'text-orange-500'
        : 'hover:text-orange-500'
    }`}
    {...linkProps}
  />
);

export function NavBar() {
  const [isMenuShown, setIsMenuShown] = useState(false);
  const [hasPublishedEvents, setHasPublishedEvents] = useState(false);
  const pathname = usePathname();

  const toggleOpen = useCallback(
    () => setIsMenuShown(!isMenuShown),
    [isMenuShown]
  );

  useEffect(() => {
    let isMounted = true;

    fetch('/api/proxy/api/public/eventos?page=0&size=1', {
      headers: { Accept: 'application/json' },
      credentials: 'same-origin',
    })
      .then(async (response) => {
        if (!response.ok) return null;
        return response.json();
      })
      .then((data) => {
        if (!isMounted) return;
        setHasPublishedEvents(Number(data?.totalElements || 0) > 0);
      })
      .catch(() => {
        if (isMounted) setHasPublishedEvents(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const navbarItems = useMemo(() => {
    if (!hasPublishedEvents) return baseNavbarItems;

    const newsIndex = baseNavbarItems.findIndex((item) => item.ref === '/news');
    const nextItems = [...baseNavbarItems];
    nextItems.splice(newsIndex + 1, 0, { ref: '/eventos', label: 'Eventos' });
    return nextItems;
  }, [hasPublishedEvents]);

  return (
    <>
      <button
        className="block md:hidden float-right relative z-50"
        onClick={toggleOpen}
      >
        <div className="space-y-2 absolute top-0 right-0 bg-slate-500 p-3">
          {(isMenuShown
            ? [
                'rotate-45 translate-y-[13px]',
                'opacity-0 h-0',
                '-rotate-45 translate-y-[-13px]',
              ]
            : ['', '', '']
          ).map((className, index) => (
            <span
              key={index}
              className={
                'block h-[3px] w-6 bg-white transform transition duration-500 ease-in-out ' +
                className
              }
            ></span>
          ))}
        </div>
      </button>
      <nav
        className={`${
          isMenuShown
            ? 'max-md:w-full max-md:opacity-100'
            : 'max-md:w-0 max-md:opacity-0'
        } transition-all duration-500 ease-in-out md:block overflow-hidden max-md:absolute max-md:animate-sideways-once max-md:h-screen max-md:bg-white max-md:pt-24 z-40 top-0 right-0`}
      >
        <ul className="flex flex-col items-center md:flex-row gap-10 md:gap-4 min-[900px]:gap-5 lg:gap-12 justify-end text-sm md:text-[15px] leading-[22px]">
          {navbarItems.map(({ ref, label, highlighted }) => (
            <li key={ref} className="text-slate-700 relative">
              <StyledNavLink
                isActive={pathname === ref}
                highlighted={highlighted}
                href={ref}
                onClick={() => {
                  setIsMenuShown(false);
                }}
              >
                {label}
              </StyledNavLink>
              <span className="absolute -bottom-5 md:hidden border-b-2 w-48 left-[calc(50%_-_theme(space.24))]" />
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
