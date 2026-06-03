import React from 'react';
import './table.scss';

interface TableProps {
  data: any[];
  headers: any[];
}

const Table = ({ data, headers }: TableProps) => {
  return (
    <div className="table-container">
      <table className="table" border={1}>
        <thead>
          <tr>
            {headers.map((header) => (
              <th key={header.key}>{header.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((item) => (
            <tr key={item.id}>
              {headers.map((header) => {
                const { key } = header;
                const value = Array.isArray(item[key])
                  ? item[key].join(', ')
                  : item[key];
                return <td key={header.key}>{value}</td>;
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
