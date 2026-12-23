'use client';

export function CookieSettingsButton() {
  return (
    <button
      type="button"
      onClick={() => {
        if (typeof window !== 'undefined') {
          window.dispatchEvent(new Event('kgf:open-cookies'));
        }
      }}
      className="hover:text-[#D8A63B] cursor-pointer"
    >
      Cookie Settings
    </button>
  );
}
