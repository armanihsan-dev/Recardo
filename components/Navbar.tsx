'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { authClient } from '@/lib/auth-client';

const Navbar = () => {
  const router = useRouter();
  const { data: session } = authClient.useSession();
  console.log(session);

  const user = session?.user;
  return (
    <header className="navbar">
      <nav>
        <Link href="/">
          <Image
            src="/assets/icons/logo.svg"
            alt={'logo'}
            width={32}
            height={32}
          />
          <h1>Recardo</h1>
        </Link>

        {user && (
          <figure>
            <button onClick={() => router.push(`/profile/${user?.id}`)}>
              <Image
                src={user?.image || ''}
                alt={'user'}
                width={24}
                height={24}
                className={'rounded-full aspect-square'}
              />
            </button>
            <button>
              <Image
                src="/assets/icons/logout.svg"
                alt={'menu'}
                width={24}
                height={24}
                className="cursor-pointer rotate-180"
              />
            </button>
          </figure>
        )}
      </nav>
    </header>
  );
};
export default Navbar;
