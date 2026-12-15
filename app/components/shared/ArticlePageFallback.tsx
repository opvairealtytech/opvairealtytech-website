export default function ArticlePageFallback() {
  return (
    <main className="min-h-screen bg-white text-[#263C50]">
      <section className="border-b border-[#E5E9E3] bg-[#F8F6F0] px-6 py-16 sm:px-10 lg:py-24">
        <div className="mx-auto max-w-4xl animate-pulse space-y-5">
          <div className="h-4 w-48 rounded-full bg-[#E5E9E3]" />
          <div className="h-10 w-3/4 rounded-xl bg-[#E5E9E3]" />
          <div className="h-5 w-2/3 rounded-lg bg-[#E5E9E3]" />
        </div>
      </section>
    </main>
  );
}
