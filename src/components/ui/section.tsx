export default function Section({
  id,
  children,
  className = "",
}: {
  id: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={`relative mx-auto w-full max-w-6xl scroll-mt-24 overflow-x-clip px-4 py-14 sm:py-20 md:py-28 ${className}`}
    >
      {children}
    </section>
  );
}
