export default function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-4 py-8 text-sm text-muted sm:flex-row sm:justify-between sm:px-6">
        <p>Shaqila Erbeliza, {new Date().getFullYear()}</p>
        <p>Built with Next.js.</p>
      </div>
    </footer>
  );
}
