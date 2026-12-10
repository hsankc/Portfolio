type PageHeaderProps = {
  title: string;
  lead?: string;
};

export function PageHeader({ title, lead }: PageHeaderProps) {
  return (
    <section className="mx-auto w-full max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
      <h1 className="max-w-4xl text-4xl font-black leading-[1.02] text-slate-950 sm:text-6xl dark:text-white">{title}</h1>
      {lead ? <p className="mt-5 max-w-3xl text-base leading-8 text-slate-600 sm:text-lg dark:text-slate-300">{lead}</p> : null}
    </section>
  );
}
