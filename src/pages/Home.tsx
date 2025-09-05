export default function Home() {
  return (
    <section className="max-w-[960px] mx-auto py-[24px] sm:py-[32px]">
      <h1 className="font-serif text-[24px] sm:text-[30px] tracking-[-0.4px]">Home Page</h1>
      <p className="text-[16px] leading-[24px] mt-[12px]">Welcome to the Wild Fern Planner home page.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-[16px] mt-[24px]">
        <div className="bg-stone-50 p-[16px] rounded-[8px]">Grid item 1</div>
        <div className="bg-stone-50 p-[16px] rounded-[8px]">Grid item 2</div>
      </div>
    </section>
  );
}
