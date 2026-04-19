'use client';

import Link from 'next/link';
import Image from 'next/image';

const Breadcrumbs = ({ items = [] }) => {
  return (
    <nav className="flex items-center gap-2" aria-label="Breadcrumb">
      {items.map((item, index) => (
        <div key={index} className="flex items-center gap-2">
          {index > 0 && (
            <Image
              src="/small-right-arrow.svg"
              alt=">"
              width={12}
              height={12}
            />
          )}
          {item.href ? (
            <Link
              href={item.href}
              className="text-sm md:text-base font-medium text-black/60 "
            >
              {item.label}
            </Link>
          ) : (
            <span className="text-sm md:text-base font-medium text-black ">
              {item.label}
            </span>
          )}
        </div>
      ))}
    </nav>
  );
};

export default Breadcrumbs;
