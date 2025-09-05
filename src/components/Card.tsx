export function DemoButton() {
  return (
    <>
      <button className="h-[44px] px-[16px] rounded-[10px] bg-brand text-white hover:bg-brand-600 transition-colors">
        Save
      </button>
      <div className="text-fern-600 mt-4">
        Sample text using text-fern-600
      </div>
      <div className="bg-stone-50 p-4 mt-2">
        Sample background using bg-stone-50
      </div>
    </>
  );
}

export function DemoTypography() {
  return (
    <div>
      <h1 className="font-serif text-[24px] leading-[32px] sm:text-[30px] sm:leading-[36px] tracking-[-0.4px]">
        Title
      </h1>
      <p className="font-sans text-[16px] leading-[24px] text-slate-800 mt-2">
        Body text using Inter font with local fallback.
      </p>
    </div>
  );
}

export function TailwindClassShuffleTest() {
  return (
    <div className="px-[16px] sm:px-[24px] py-[12px] bg-brand text-white rounded-[8px] shadow-md hover:bg-brand-600">
      Tailwind class shuffle test
    </div>
  );
}