export default function ErrorFallback() {
  return (
    <div className="p-[24px] bg-red-50 border border-red-200 rounded-[12px]">
      <h2 className="font-bold text-red-700 mb-[8px]">Something went wrong.</h2>
      <p className="text-[14px] leading-[20px] text-red-600">Please try again or contact support.</p>
    </div>
  );
}
