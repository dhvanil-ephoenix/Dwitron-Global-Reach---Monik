import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

interface Props {
  title: string;
  description: string;
  to: string;
  icon: string;
  iconImage?: string;
}

const ProductCategoryCard = ({ title, description, to, icon, iconImage }: Props) => (
  <Link to={to} className="group block bg-card rounded-lg border p-6 card-hover industrial-shadow">
    {iconImage ? (
      <img src={iconImage} alt={title} className="w-16 h-16 object-contain mb-4 rounded" />
    ) : (
      <div className="text-4xl mb-4">{icon}</div>
    )}
    <h3 className="font-display font-semibold text-lg text-foreground mb-2">{title}</h3>
    <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{description}</p>
    <span className="inline-flex items-center gap-1 text-sm font-medium text-accent group-hover:gap-2 transition-all">
      View Details <ArrowRight className="w-4 h-4" />
    </span>
  </Link>
);

export default ProductCategoryCard;
