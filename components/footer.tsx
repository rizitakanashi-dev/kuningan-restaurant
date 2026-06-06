export function Footer() {
  return (
    <footer className="bg-[#1A1A1A] text-background">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 border-t border-background/10 px-5 py-10 text-center md:flex-row md:justify-between md:px-8 md:text-left">
        <p className="font-heading text-xl font-semibold">Kuninan Restaurant</p>
        <p className="text-sm text-background/60">
          &copy; {new Date().getFullYear()} Kuninan Restaurant. Payakumbuh,
          Sumatera Barat.
        </p>
      </div>
    </footer>
  )
}
