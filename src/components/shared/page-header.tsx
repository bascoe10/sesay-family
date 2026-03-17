interface PageHeaderProps {
  title: string;
  description?: string;
  accent?: string;
}

export function PageHeader({ title, description, accent }: PageHeaderProps) {
  return (
    <div className="text-center mb-12">
      {accent && (
        <p className="text-primary text-sm font-medium uppercase tracking-widest mb-3">
          {accent}
        </p>
      )}
      <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-text-primary mb-4">
        {title}
      </h1>
      {description && (
        <p className="text-text-secondary text-lg max-w-2xl mx-auto">
          {description}
        </p>
      )}
    </div>
  );
}
