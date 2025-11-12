import React from 'react';

const Table = ({ 
  children, 
  className = '' 
}) => {
  return (
    <div className="overflow-x-auto">
      <table className={`min-w-full divide-y divide-neutral-200 ${className}`}>
        {children}
      </table>
    </div>
  );
};

const TableHeader = ({ 
  children, 
  className = '' 
}) => {
  return (
    <thead className={`bg-neutral-50 ${className}`}>
      {children}
    </thead>
  );
};

const TableBody = ({ 
  children, 
  className = '' 
}) => {
  return (
    <tbody className={`bg-white divide-y divide-neutral-200 ${className}`}>
      {children}
    </tbody>
  );
};

const TableRow = ({ 
  children, 
  className = '',
  onClick,
  hover = false
}) => {
  const hoverClass = hover ? 'hover:bg-neutral-50 cursor-pointer' : '';
  
  return (
    <tr 
      className={`${hoverClass} ${className}`}
      onClick={onClick}
    >
      {children}
    </tr>
  );
};

const TableCell = ({ 
  children, 
  className = '',
  align = 'left'
}) => {
  const alignClasses = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right'
  };

  return (
    <td className={`px-6 py-4 whitespace-nowrap text-sm text-neutral-900 ${alignClasses[align]} ${className}`}>
      {children}
    </td>
  );
};

const TableHeaderCell = ({ 
  children, 
  className = '',
  align = 'left',
  sortable = false,
  onSort
}) => {
  const alignClasses = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right'
  };

  return (
    <th className={`px-6 py-3 text-xs font-medium text-neutral-500 uppercase tracking-wider ${alignClasses[align]} ${className}`}>
      {sortable ? (
        <button
          onClick={onSort}
          className="flex items-center space-x-1 hover:text-neutral-700"
        >
          <span>{children}</span>
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
          </svg>
        </button>
      ) : (
        children
      )}
    </th>
  );
};

Table.Header = TableHeader;
Table.Body = TableBody;
Table.Row = TableRow;
Table.Cell = TableCell;
Table.HeaderCell = TableHeaderCell;

export default Table;
