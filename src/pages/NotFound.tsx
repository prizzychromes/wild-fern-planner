export default function NotFound() {
  return (
    <section className="max-w-[960px] mx-auto py-[24px] sm:py-[32px]">
      <h1 className="font-serif text-[24px] sm:text-[30px] tracking-[-0.4px]">404 - Not Found</h1>
      <p className="text-[16px] leading-[24px] mt-[12px]">Sorry, the page you requested does not exist.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-[16px] mt-[24px]">
        <div className="bg-stone-50 p-[16px] rounded-[8px]">Placeholder 1</div>
        <div className="bg-stone-50 p-[16px] rounded-[8px]">Placeholder 2</div>
      </div>
    </section>
  );
}
