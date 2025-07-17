// 'use client';

// import { useState, useEffect } from 'react';
// import { Pagination, TextField, MenuItem, Box } from '@mui/material';

// const PaginationComponent = ({
//   totalItems,
//   totalPages,
//   currentPage,
//   pageSize,
//   onPageChange,
//   onPageSizeChange,
//   pageSizeOptions = [10, 15, 20], // Default page size options
//   storageKey = 'pageSize', // Key for localStorage
// }) => {
//   // Initialize pageSize from localStorage or use the prop value
//   const [rowsPerPage, setRowsPerPage] = useState(
//     parseInt(localStorage.getItem(storageKey)) || pageSize
//   );

//   // Update localStorage and parent component when pageSize changes
//   const handlePageSizeChange = (event) => {
//     const newSize = parseInt(event.target.value);
//     setRowsPerPage(newSize);
//     localStorage.setItem(storageKey, newSize);
//     onPageSizeChange(newSize);
//   };

//   // Sync localStorage with prop changes
//   useEffect(() => {
//     const storedPageSize = parseInt(localStorage.getItem(storageKey));
//     if (storedPageSize && storedPageSize !== pageSize) {
//       setRowsPerPage(storedPageSize);
//       onPageSizeChange(storedPageSize);
//     } else if (pageSize !== rowsPerPage) {
//       setRowsPerPage(pageSize);
//     }
//   }, [pageSize, storageKey, onPageSizeChange]);

//   return (
//     <Box
//       sx={{
//         display: 'flex',
//         justifyContent: 'space-between',
//         alignItems: 'center',
//         padding: '16px 24px',
//         flexWrap: 'wrap',
//         gap: '16px',
//       }}
//     >
//       <Box sx={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
//         <span style={{ fontSize: '14px', fontWeight: 'medium' }}>Rows per page:</span>
//         <TextField
//           select
//           size="small"
//           value={rowsPerPage}
//           onChange={handlePageSizeChange}
//           sx={{ minWidth: '70px' }}
//         >
//           {pageSizeOptions.map((size) => (
//             <MenuItem key={size} value={size}>
//               {size}
//             </MenuItem>
//           ))}
//         </TextField>
//       </Box>

//       <Pagination
//         color="primary"
//         count={totalPages}
//         page={currentPage}
//         onChange={onPageChange}
//       />
//     </Box>
//   );
// };

// export default PaginationComponent;
'use client';

import { useState, useEffect } from 'react';
import { Pagination, TextField, MenuItem, Box } from '@mui/material';

const PaginationComponent = ({
  totalItems,
  totalPages,
  currentPage,
  pageSize,
  onPageChange,
  onPageSizeChange,
  pageSizeOptions = [10, 15, 20],
  storageKey = 'pageSize',
}) => {
  const [rowsPerPage, setRowsPerPage] = useState(pageSize);

  // Safely read from localStorage only on client side
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedPageSize = parseInt(localStorage.getItem(storageKey));
      if (storedPageSize && storedPageSize !== pageSize) {
        setRowsPerPage(storedPageSize);
        onPageSizeChange(storedPageSize);
      }
    }
  }, []);

  const handlePageSizeChange = (event) => {
    const newSize = parseInt(event.target.value);
    setRowsPerPage(newSize);
    if (typeof window !== 'undefined') {
      localStorage.setItem(storageKey, newSize);
    }
    onPageSizeChange(newSize);
  };

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '16px 24px',
        flexWrap: 'wrap',
        gap: '16px',
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <span style={{ fontSize: '14px', fontWeight: 'medium' }}>Rows per page:</span>
        <TextField
          select
          size="small"
          value={rowsPerPage}
          onChange={handlePageSizeChange}
          sx={{ minWidth: '70px' }}
        >
          {pageSizeOptions.map((size) => (
            <MenuItem key={size} value={size}>
              {size}
            </MenuItem>
          ))}
        </TextField>
      </Box>

      <Pagination
        color="primary"
        count={totalPages}
        page={currentPage}
        onChange={onPageChange}
      />
    </Box>
  );
};

export default PaginationComponent;

