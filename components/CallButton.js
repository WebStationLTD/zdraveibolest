'use client'

import { PhoneIcon } from '@heroicons/react/24/solid';

export default function CallButton() {
  const phoneNumber = '+359885900109';
  const displayNumber = '+359 885 900 109';

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <a
        href={`tel:${phoneNumber}`}
        className="flex cursor-pointer items-center justify-center rounded-full bg-[#04737d] p-3 text-white shadow-lg transition-colors hover:bg-[#035057] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#04737d]"
        aria-label={`Обадете се на ${displayNumber}`}
        title={`Обадете се на ${displayNumber}`}
      >
        <PhoneIcon className="h-6 w-6" />
      </a>
    </div>
  );
} 