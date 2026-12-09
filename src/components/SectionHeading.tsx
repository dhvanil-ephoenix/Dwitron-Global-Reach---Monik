interface Props {
  title: string;
  subtitle?: string;
  centered?: boolean;
}

const SectionHeading = ({ title, subtitle, centered = true }: Props) => (
  <div className={`mb-10 ${centered ? "text-center" : ""}`}>
    <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">{title}</h2>
    {subtitle && <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">{subtitle}</p>}
    <div className={`w-16 h-1 accent-gradient rounded-full mt-4 ${centered ? "mx-auto" : ""}`} />
  </div>
);

export default SectionHeading;
