import { NavBar } from '@app/components/Layout/NavBar/NavBar';
import { Logo } from '@app/components/Logo/Logo';
import testIds from '@app/utils/test-ids';
import Link from 'next/link';

const Header = () => (
  <>
    <header
      className="my-4 w-full px-4 sm:px-8"
      data-testid={testIds.LAYOUT.HEADER}
    >
      <div className="flex h-header items-center sm:px-14">
        <h2 className="flex-1">
          <Link
            href="/"
            className="flex flex-col sm:flex-row items-center gap-2 sm:gap-6"
          >
            <Logo />
          </Link>
        </h2>
        <div>
          <NavBar />
        </div>
      </div>
    </header>
  </>
);

export default Header;
