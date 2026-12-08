export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-stone-50 text-stone-900">
      <header className="w-full border-b border-stone-200/80 bg-white">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between gap-8">
          <span className="text-lg font-semibold tracking-tight text-stone-900 whitespace-nowrap shrink-0">
            qap
          </span>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-6 py-20">
        <div className="max-w-xl w-full space-y-6">
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-stone-900 leading-tight [text-wrap:balance]">
            qap is ready to build
          </h1>
          <p className="text-base text-stone-600 leading-relaxed max-w-prose">
            Your workspace previously contained only a README file, so a clean React, TypeScript,
            and Vite starter application has been configured to run on port 3000.
          </p>
          <div className="pt-4 border-t border-stone-200 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-stone-500">
            <span>React 19</span>
            <span aria-hidden="true">·</span>
            <span>Vite 6</span>
            <span aria-hidden="true">·</span>
            <span>TypeScript</span>
            <span aria-hidden="true">·</span>
            <span>Tailwind CSS</span>
          </div>
        </div>
      </main>
    </div>
  );
}
