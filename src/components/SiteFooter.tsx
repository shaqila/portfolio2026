export default function SiteFooter() {
  return (
    <footer className="bg-signal text-on-signal">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 text-sm sm:flex-row sm:justify-between sm:px-6">
        <p>Shaqila Erbeliza, {new Date().getFullYear()}</p>
        <p>Built with Next.js.</p>
      </div>
    </footer>
  );
}
