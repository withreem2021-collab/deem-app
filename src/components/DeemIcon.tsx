import {
  BarChart3,
  Building2,
  Compass,
  Droplets,
  Home,
  Layers,
  Leaf,
  Recycle,
  ShoppingBasket,
  Sprout,
  Store,
  Target,
  Users,
  Utensils,
} from 'lucide-react';
import { IconKey } from '../data/deemData';

interface DeemIconProps {
  name: IconKey;
  size?: number;
  className?: string;
  strokeWidth?: number;
}

export function DeemIcon({
  name,
  size = 20,
  className = '',
  strokeWidth = 1.85,
}: DeemIconProps) {
  const props = { size, className, strokeWidth, 'aria-hidden': true as const };

  switch (name) {
    case 'home':
      return <Home {...props} />;
    case 'leaf':
      return <Leaf {...props} />;
    case 'basket':
      return <ShoppingBasket {...props} />;
    case 'recycle':
      return <Recycle {...props} />;
    case 'users':
      return <Users {...props} />;
    case 'chart':
      return <BarChart3 {...props} />;
    case 'water':
      return <Droplets {...props} />;
    case 'target':
      return <Target {...props} />;
    case 'store':
      return <Store {...props} />;
    case 'building':
      return <Building2 {...props} />;
    case 'utensils':
      return <Utensils {...props} />;
    case 'compass':
      return <Compass {...props} />;
    case 'sprout':
      return <Sprout {...props} />;
    case 'layers':
      return <Layers {...props} />;
  }
}
