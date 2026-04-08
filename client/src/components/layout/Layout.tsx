export const Layout = ({ children }: { children: React.ReactNode }) => (
  <div className="flex h-screen bg-slate-950 text-white antialiased selection:bg-blue-500/30 overflow-hidden">
    {children}
  </div>
);
