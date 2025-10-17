import React, { useState } from 'react';

const initialData = [
  { name: 'Alice', department: 'Engineering', salary: 70000 },
  { name: 'Bob', department: 'Marketing', salary: 50000 },
  { name: 'Charlie', department: 'HR', salary: 60000 },
  { name: 'Diana', department: 'Engineering', salary: 75000 },
];

const SortableEmployeeTable = () => {
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  const sortedData = [...initialData].sort((a, b) => {
    if (!sortConfig.key) return 0;
    const aVal = a[sortConfig.key];
    const bVal = b[sortConfig.key];

    if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
    if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
    return 0;
  });

  const handleSort = (key) => {
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc',
    }));
  };

  return (
    <table style={styles.table}>
      <thead>
        <tr>
          <th style={styles.header} onClick={() => handleSort('name')}>Name</th>
          <th style={styles.header} onClick={() => handleSort('department')}>Department</th>
          <th style={styles.header} onClick={() => handleSort('salary')}>Salary</th>
        </tr>
      </thead>
      <tbody>
        {sortedData.map((emp, index) => (
          <tr
            key={index}
            style={{
              ...styles.row,
              backgroundColor: index % 2 === 0 ? '#f9f9f9' : '#ffffff',
            }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#e0f7fa'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = index % 2 === 0 ? '#f9f9f9' : '#ffffff'}
          >
            <td style={styles.cell}>{emp.name}</td>
            <td style={styles.cell}>{emp.department}</td>
            <td style={styles.cell}>{emp.salary}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

const styles = {
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    marginTop: '20px',
  },
  header: {
    border: '1px solid #ccc',
    padding: '10px',
    cursor: 'pointer',
    backgroundColor: '#eaeaea',
  },
  row: {
    transition: 'background-color 0.3s',
  },
  cell: {
    border: '1px solid #ccc',
    padding: '10px',
  },
};

export default SortableEmployeeTable;