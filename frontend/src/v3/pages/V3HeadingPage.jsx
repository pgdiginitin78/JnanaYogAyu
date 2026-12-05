export default function V3HeadingPage({ heading }) {
  return (
    <main className="min-h-[calc(100vh-4.5rem)] bg-[#FDFBF7] px-6 py-16 flex items-center justify-center">
      <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#0f3d26] text-center tracking-tight">
        {heading}
      </h1>
    </main>
  );
}
