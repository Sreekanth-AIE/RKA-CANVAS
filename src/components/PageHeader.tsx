interface PageHeaderProps {
  heading: string;
  intro: string[];
}

const PageHeader = ({ heading, intro }: PageHeaderProps) => (
  <header className="mb-16">
    <h1 className="text-4xl md:text-5xl font-light text-arch-dark tracking-tight mb-4">{heading}</h1>
    {intro.map(paragraph => (
      <p key={paragraph} className="text-arch-medium text-lg font-light max-w-2xl leading-relaxed">
        {paragraph}
      </p>
    ))}
  </header>
);

export default PageHeader;
