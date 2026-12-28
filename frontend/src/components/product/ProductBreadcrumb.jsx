import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

const ProductBreadcrumb = ({ categoryName, productName }) => {
  return (
    <div className="bg-[#1b1719] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-3 flex flex-wrap items-center gap-1.5 text-xs">
        <Link to="/" className="text-[#f07b29] hover:underline font-medium">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-[#a89f91]" />
        <span className="text-[#f07b29] capitalize">{categoryName}</span>
        <ChevronRight className="w-3.5 h-3.5 text-[#a89f91]" />
        <span className="text-[#c8bfb0] truncate max-w-xs">{productName}</span>
      </div>
    </div>
  );
};

export default ProductBreadcrumb;
