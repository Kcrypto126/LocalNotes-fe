interface GridProps {
  children: React.ReactNode;
  columns?: 1 | 2 | 3 | 4;
  gap?: number;
  viewMode?: "grid" | "list";
}

const CardGrid: React.FC<GridProps> = ({ 
  children, 
  columns = 3, 
  gap = 4, 
  viewMode 
}) => {
  // Grid classes for different view modes
  const getGridClasses = () => {
    if (viewMode === "list") {
      return "grid-cols-1"; // Always single column for list view
    }
    
    // Grid view with responsive columns
    const gridCols = {
      1: 'grid-cols-1',
      2: 'grid-cols-1 md:grid-cols-2',
      3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
      4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
    };
    
    return gridCols[columns];
  };

  const gapClass = `gap-${gap}`;
  const gridClasses = getGridClasses();

  return (
    <div className={`grid ${gridClasses} ${gapClass}`}>
      {children}
    </div>
  );
};

export default CardGrid;