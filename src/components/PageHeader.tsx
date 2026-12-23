interface PageHeaderProps {
  kicker: string;
  heading: string;
  intro: string[];
}

const PageHeader = ({ kicker, heading, intro }: PageHeaderProps) => (
  <header className="mb-16">
    <span className="text-xs uppercase tracking-widest text-arch-medium block mb-2 font-mono">{kicker}</span>
    <h1 className="text-4xl md:text-5xl font-light text-arch-dark tracking-tight mb-4">{heading}</h1>
    {intro.map(paragraph => (
      <p key={paragraph} className="text-arch-medium text-lg font-light max-w-2xl leading-relaxed">
        {paragraph}
      </p>
    ))}
  </header>
);

export default PageHeader;
