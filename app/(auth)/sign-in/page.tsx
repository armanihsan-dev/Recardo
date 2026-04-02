'use client';
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { authClient } from '@/lib/auth-client';

const Page = () => {
  const handleSignIn = async () => {
    return await authClient.signIn.social({
      provider: 'google',
    });
  };
  return (
    <main className="sign-in">
      <aside className="testimonial">
        <Link href="/">
          <Image
            src="/assets/icons/logo.svg"
            alt={'logo'}
            width={32}
            height={32}
          />
          <h1>Recardo</h1>
        </Link>
        <div className="description">
          <section>
            <figure>
              {Array.from({ length: 5 }).map((_, index) => {
                return (
                  <Image
                    key={index}
                    src={`/assets/icons/star.svg`}
                    alt={'star'}
                    width={20}
                    height={20}
                  />
                );
              })}
            </figure>
            <p>
              SnapCast makes screen recording easy. From quick walkthroughs to
              full presentations, it&apos;s fast, smooth, and shareable in
              seconds
            </p>
            <article>
              <Image
                src={'/assets/images/Munnu.jpg'}
                alt={'jason'}
                width={64}
                height={64}
                className="rounded-full aspect-square"
              />
            </article>
            <div>
              <h2>Sabaoon Munnu</h2>
              <p>Software enginner - upwork</p>
            </div>
          </section>
        </div>
        <p>© Recardo {new Date().getFullYear()}</p>
      </aside>

      <aside className="google-sign-in">
        <section>
          <Link href="/">
            <Image
              src="/assets/icons/logo.svg"
              alt={'logo'}
              width={40}
              height={40}
            />
            <h1>Recardo</h1>
          </Link>
          <p>
            Create & Share your very first <span>Recardo video</span> in no
            time!{' '}
          </p>
          <button onClick={handleSignIn}>
            <Image
              src="/assets/icons/google.svg"
              alt={'google'}
              width={24}
              height={24}
            />
            Sign in with Google
          </button>
        </section>
      </aside>
      <div className="overlay" />
    </main>
  );
};
export default Page;
