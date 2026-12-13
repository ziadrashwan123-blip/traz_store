export default function AnnouncementBar() {
  return (
    <div className="bg-ink text-white">
      <div className="mx-auto flex h-9 max-w-[1440px] items-center justify-center gap-3 px-4 text-[12px] font-light">
        <span>شحن مجاني للطلبات فوق 1500 جنيه مصري</span>
        <span className="hidden h-3 w-px bg-white/30 sm:block" aria-hidden />
        <span className="label hidden text-white/70 sm:block">Free shipping over EGP 1,500</span>
      </div>
    </div>
  );
}
