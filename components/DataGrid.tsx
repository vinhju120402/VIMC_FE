import React from 'react';

interface Column<T> {
  header: string;
  accessor: keyof T | ((item: T) => React.ReactNode);
  className?: string;
}

interface DataGridProps<T> {
  data: T[];
  columns: Column<T>[];
  isLoading: boolean;
  title?: string;
}

function DataGrid<T extends { [key: string]: any }>({ data, columns, isLoading, title }: DataGridProps<T>) {
  if (isLoading && data.length === 0) {
    return (
      <div className="w-full h-64 flex items-center justify-center bg-white rounded-lg border border-gray-200">
        <div className="flex flex-col items-center gap-3">
            <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-gray-500 text-sm">Fetching data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      {title && (
          <div className="px-6 py-4 border-b border-gray-100 bg-gray-50">
              <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
          </div>
      )}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-gray-600">
          <thead className="bg-gray-50 text-gray-700 font-semibold uppercase text-xs">
            <tr>
              {columns.map((col, index) => (
                <th key={index} className={`px-6 py-3 border-b border-gray-100 whitespace-nowrap ${col.className || ''}`}>
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {data.length > 0 ? (
              data.map((item, rowIndex) => (
                <tr key={rowIndex} className="hover:bg-blue-50/50 transition-colors">
                  {columns.map((col, colIndex) => {
                    const content = typeof col.accessor === 'function' 
                      ? col.accessor(item) 
                      : item[col.accessor];
                    return (
                      <td key={colIndex} className={`px-6 py-3 whitespace-nowrap ${col.className || ''}`}>
                        {content !== undefined && content !== null ? content : '-'}
                      </td>
                    );
                  })}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={columns.length} className="px-6 py-12 text-center text-gray-400">
                  No data available. Please refine your search filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="px-6 py-3 border-t border-gray-100 bg-gray-50 text-xs text-gray-500 flex justify-between items-center">
        <span>Showing {data.length} records</span>
        <div className="flex gap-2">
            <button className="px-2 py-1 border rounded bg-white hover:bg-gray-100 disabled:opacity-50" disabled>Prev</button>
            <button className="px-2 py-1 border rounded bg-white hover:bg-gray-100 disabled:opacity-50" disabled>Next</button>
        </div>
      </div>
    </div>
  );
}

export default DataGrid;