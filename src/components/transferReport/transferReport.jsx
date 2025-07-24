// 'use client'

// import { useEffect, useMemo, useState } from 'react'
// import { useRouter } from 'next/navigation'
// import {
//   Card,
//   CardHeader,
//   Button,
//   Chip,
//   TextField,
//   Divider,
//   CircularProgress,
//   Pagination,
//   MenuItem,
//   Typography
// } from '@mui/material'
// import { toast, ToastContainer } from 'react-toastify'
// import 'react-toastify/dist/ReactToastify.css'
// import axiosInstance from '@/utils/axiosinstance'
// import AgGridWrapper from '../agGrid/AgGridWrapper'
// import ExcelJS from 'exceljs'
// import { saveAs } from 'file-saver'

// const DebouncedInput = ({ value: initialValue, onChange, debounce = 500, ...props }) => {
//   const [value, setValue] = useState(initialValue)

//   useEffect(() => setValue(initialValue), [initialValue])
//   useEffect(() => {
//     const timeout = setTimeout(() => onChange(value), debounce)
//     return () => clearTimeout(timeout)
//   }, [value, debounce, onChange])

//   return <TextField {...props} value={value} onChange={e => setValue(e.target.value)} size='small' />
// }

// const TransferReportListTable = () => {
//   const router = useRouter()
//   const defaultPageSize = parseInt(localStorage.getItem('categoryPageSize')) || 10
//   const [data, setData] = useState([])
//   const [filteredData, setFilteredData] = useState([])
//   const [globalFilter, setGlobalFilter] = useState('')
//   const [loading, setLoading] = useState(false)
//   const [pagination, setPagination] = useState({
//     totalItems: 0,
//     totalPages: 1,
//     currentPage: 1,
//     pageSize: defaultPageSize
//   })
//   const [gridRef, setGridRef] = useState(null)

//   const getStatusColor = status => {
//     const s = status?.toLowerCase()
//     if (s.includes('pending')) return 'warning'
//     if (s.includes('approved')) return 'success'
//     if (s.includes('rejected')) return 'error'
//     if (s.includes('done')) return 'success'
//     if (s.includes('active')) return 'info'
//     return 'default'
//   }

//   const fetchData = async (page = 1, pageSize = pagination.pageSize) => {
//     try {
//       setLoading(true)
//       const response = await axiosInstance.get('transfer/all', {
//         params: { page, pageSize }
//       })

//       if (response.data?.status === 200 && Array.isArray(response.data?.data)) {
//         const mappedData = response.data.data.slice(0, pageSize).map(item => {
//           const created = new Date(item.created_date)
//           return {
//             id: item._id?.toString() || `temp-${Math.random()}`,
//             assetCode: item.asset?.map(asset => asset.asset_code).join(', ') || 'None',
//             assetName: item.asset?.map(asset => asset.asset_name).join(', ') || 'None',
//             oldLocation: item.asset?.map(asset => asset.location?.location).join(', ') || 'None',
//             newLocation: item.new_location?.location || 'None',
//             remarks: item.remark || item.transfer_remark || 'None',
//             status: item.transfer_status?.status?.toLowerCase() || 'pending',
//             createdBy: item.created_by?.user_name || 'N/A',
//             createdDate: created.toLocaleDateString(),
//             createdTime: created.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
//           }
//         })

//         setData(mappedData)
//         setFilteredData(mappedData)

//         if (response.data.pagination) {
//           setPagination(prev => ({
//             ...prev,
//             totalItems: response.data.pagination.totalItems || mappedData.length,
//             totalPages: Math.ceil((response.data.pagination.totalItems || mappedData.length) / pageSize) || 1,
//             currentPage: page,
//             pageSize
//           }))
//         }
//       } else {
//         toast.error(response.data.message || 'Failed to fetch transfer data.')
//         setData([])
//         setFilteredData([])
//       }
//     } catch (error) {
//       toast.error(error.response?.data?.message || 'Error fetching transfer data.')
//       setData([])
//       setFilteredData([])
//     } finally {
//       setLoading(false)
//     }
//   }

//   useEffect(() => {
//     fetchData(pagination.currentPage, pagination.pageSize)
//   }, [pagination.currentPage, pagination.pageSize])

//   useEffect(() => {
//     const shouldReload = localStorage.getItem('reloadTransferList')
//     if (shouldReload) {
//       localStorage.removeItem('reloadTransferList')
//       fetchData(pagination.currentPage, pagination.pageSize)
//     }
//   }, [])

//   const columnDefs = useMemo(() => [
//     { headerName: 'Asset Code', field: 'assetCode', width: 200, cellStyle: { display: 'flex', alignItems: 'center', padding: '0 10px', fontSize: '0.875rem', color: '#000000' } },
//     { headerName: 'Asset Name', field: 'assetName', width: 250 , cellStyle: { display: 'flex', alignItems: 'center', padding: '0 10px', fontSize: '0.875rem', color: '#000000' } },
//     { headerName: 'Old Location', field: 'oldLocation', width: 250,cellStyle: { display: 'flex', alignItems: 'center', padding: '0 10px', fontSize: '0.875rem', color: '#000000' } },
//     { headerName: 'New Location', field: 'newLocation', width: 250,cellStyle: { display: 'flex', alignItems: 'center', padding: '0 10px', fontSize: '0.875rem', color: '#000000' } },
//     { headerName: 'Remarks', field: 'remarks', width: 250,cellStyle: { display: 'flex', alignItems: 'center', padding: '0 10px', fontSize: '0.875rem', color: '#000000' } },
//     {
//       headerName: 'Status',
//       field: 'status',
//       width: 200,
//       cellStyle: { display: 'flex', alignItems: 'center', padding: '0 10px', fontSize: '0.875rem', color: '#000000' },
//       cellRenderer: params => (
//         <Chip
//           label={params.data.status || 'Pending'}
//           variant='tonal'
//           color={getStatusColor(params.data.status)}
//           size='small'
//         />
//       )
//     },
//     { headerName: 'Created By', field: 'createdBy', width: 150,cellStyle: { display: 'flex', alignItems: 'center', padding: '0 10px', fontSize: '0.875rem', color: '#000000' } },
//     { headerName: 'Created Date', field: 'createdDate', width: 150,cellStyle: { display: 'flex', alignItems: 'center', padding: '0 10px', fontSize: '0.875rem', color: '#000000' } },
//     { headerName: 'Created Time', field: 'createdTime', width: 150,cellStyle: { display: 'flex', alignItems: 'center', padding: '0 10px', fontSize: '0.875rem', color: '#000000' } }
//   ], [])

//   const handleExport = async () => {
//     const workbook = new ExcelJS.Workbook()
//     const worksheet = workbook.addWorksheet('Transfer Report')

//     worksheet.columns = [
//       { header: 'Asset Code', key: 'assetCode', width: 20 },
//       { header: 'Asset Name', key: 'assetName', width: 25 },
//       { header: 'Old Location', key: 'oldLocation', width: 25 },
//       { header: 'New Location', key: 'newLocation', width: 25 },
//       { header: 'Remarks', key: 'remarks', width: 25 },
//       { header: 'Status', key: 'status', width: 15 },
//       { header: 'Created By', key: 'createdBy', width: 20 },
//       { header: 'Created Date', key: 'createdDate', width: 18 },
//       { header: 'Created Time', key: 'createdTime', width: 18 }
//     ]

//     filteredData.forEach(row => {
//       worksheet.addRow(row)
//     })

//     const buffer = await workbook.xlsx.writeBuffer()
//     const blob = new Blob([buffer], {
//       type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
//     })
//     saveAs(blob, 'TransferReport.xlsx')
//   }

//   const handlePageChange = (event, newPage) => {
//     setPagination(prev => ({ ...prev, currentPage: newPage }))
//   }

//   const handleFilterChange = value => {
//     setGlobalFilter(value)
//     if (value) {
//       const filtered = data.filter(
//         item =>
//           item.assetName?.toLowerCase().includes(value.toLowerCase()) ||
//           item.oldLocation?.toLowerCase().includes(value.toLowerCase()) ||
//           item.newLocation?.toLowerCase().includes(value.toLowerCase()) ||
//           item.remarks?.toLowerCase().includes(value.toLowerCase()) ||
//           item.createdDate?.toLowerCase().includes(value.toLowerCase()) ||
//           item.createdTime?.toLowerCase().includes(value.toLowerCase())
//       )
//       setFilteredData(filtered)
//     } else {
//       setFilteredData(data)
//     }
//   }

//   if (loading) {
//     return (
//       <div className='flex justify-center items-center h-64'>
//         <CircularProgress />
//       </div>
//     )
//   }

//   return (
//     <>
//       <ToastContainer />
//       <Card className='flex flex-col'>
//         <CardHeader title='Transfer Approval' />
//         <Divider />
//         <div className='flex justify-between flex-col sm:flex-row p-5 gap-y-4'>
//           <DebouncedInput
//             value={globalFilter}
//             onChange={handleFilterChange}
//             placeholder='Search Transfer Approval'
//           />
//           <Button variant='outlined' startIcon={<i className='ri-upload-2-line' />} onClick={handleExport}>
//             Export
//           </Button>
//         </div>
//         <div className='px-6'>
//           {filteredData.length === 0 ? (
//             <Typography variant='body1' align='center' sx={{ padding: '20px' }}>
//               No rows to show. Please check the data source or try again.
//             </Typography>
//           ) : (
//             <AgGridWrapper
//               gridRef={gridRef}
//               rowData={filteredData}
//               columnDefs={columnDefs}
//               pageSize={pagination.pageSize}
//             />
//           )}
//         </div>
//         <div className='flex justify-between items-center px-6 py-4 flex-wrap gap-4'>
//           <div className='flex items-center gap-2'>
//             <span className='text-sm font-medium'>Rows per page:</span>
//             <TextField
//               select
//               size='small'
//               value={pagination.pageSize}
//               onChange={e => {
//                 const newSize = parseInt(e.target.value)
//                 localStorage.setItem('categoryPageSize', newSize)
//                 setPagination(prev => ({
//                   ...prev,
//                   pageSize: newSize,
//                   currentPage: 1,
//                   totalPages: Math.ceil(prev.totalItems / newSize)
//                 }))
//               }}
//             >
//               {[10, 15, 20].map(size => (
//                 <MenuItem key={size} value={size}>
//                   {size}
//                 </MenuItem>
//               ))}
//             </TextField>
//           </div>
//           <Pagination
//             color='primary'
//             count={pagination.totalPages}
//             page={pagination.currentPage}
//             onChange={handlePageChange}
//           />
//         </div>
//       </Card>
//     </>
//   )
// }

// export default TransferReportListTable

'use client'

import { useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  Card,
  CardHeader,
  Button,
  Chip,
  TextField,
  Divider,
  CircularProgress,
  Pagination,
  MenuItem,
  Typography
} from '@mui/material'
import { toast, ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import axiosInstance from '@/utils/axiosinstance'
import AgGridWrapper from '../agGrid/AgGridWrapper'
import ExcelJS from 'exceljs'
import { saveAs } from 'file-saver'

const formatDate = isoString => {
  if (!isoString) return '';
  const date = new Date(isoString);
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  return `${day}-${month}-${year}`;
};

const DebouncedInput = ({ value: initialValue, onChange, debounce = 500, ...props }) => {
  const [value, setValue] = useState(initialValue)

  useEffect(() => setValue(initialValue), [initialValue])
  useEffect(() => {
    const timeout = setTimeout(() => onChange(value), debounce)
    return () => clearTimeout(timeout)
  }, [value, debounce, onChange])

  return <TextField {...props} value={value} onChange={e => setValue(e.target.value)} size='small' />
}

const TransferReportListTable = () => {
  const router = useRouter()
  const [defaultPageSize, setDefaultPageSize] = useState(10) // Default value before localStorage is accessed
  const [data, setData] = useState([])
  const [filteredData, setFilteredData] = useState([])
  const [globalFilter, setGlobalFilter] = useState('')
  const [loading, setLoading] = useState(false)
  const [pagination, setPagination] = useState({
    totalItems: 0,
    totalPages: 1,
    currentPage: 1,
    pageSize: 10 // Initial default value
  })
  const [gridRef, setGridRef] = useState(null)

  // Safely access localStorage in the browser after component mounts
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedPageSize = localStorage.getItem('categoryPageSize')
      const pageSize = storedPageSize ? parseInt(storedPageSize) : 10
      setDefaultPageSize(pageSize)
      setPagination(prev => ({ ...prev, pageSize }))
    }
  }, [])

  const getStatusColor = status => {
    const s = status?.toLowerCase()
    if (s.includes('pending')) return 'warning'
    if (s.includes('approved')) return 'success'
    if (s.includes('rejected')) return 'error'
    if (s.includes('done')) return 'success'
    if (s.includes('active')) return 'info'
    return 'default'
  }

  const fetchData = async (page = 1, pageSize = pagination.pageSize) => {
    try {
      setLoading(true)
      const response = await axiosInstance.get('transfer/all', {
        params: { page, pageSize }
      })

      if (response.data?.status === 200 && Array.isArray(response.data?.data)) {
        const mappedData = response.data.data.slice(0, pageSize).map(item => {
          const created = new Date(item.created_date)
          return {
            id: item._id?.toString() || `temp-${Math.random()}`,
            assetCode: item.asset?.map(asset => asset.asset_code).join(', ') || 'None',
            assetName: item.asset?.map(asset => asset.asset_name).join(', ') || 'None',
            oldLocation: item.asset?.map(asset => asset.location?.location).join(', ') || 'None',
            newLocation: item.new_location?.location || 'None',
            remarks: item.remark || item.transfer_remark || 'None',
            status: item.transfer_status?.status?.toLowerCase() || 'pending',
            createdBy: item.created_by?.user_name || 'N/A',
            createdDate: formatDate(item.created_date),
            createdTime: created.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }
        })

        setData(mappedData)
        setFilteredData(mappedData)

        if (response.data.pagination) {
          setPagination(prev => ({
            ...prev,
            totalItems: response.data.pagination.totalItems || mappedData.length,
            totalPages: Math.ceil((response.data.pagination.totalItems || mappedData.length) / pageSize) || 1,
            currentPage: page,
            pageSize
          }))
        }
      } else {
        toast.error(response.data.message || 'Failed to fetch transfer data.')
        setData([])
        setFilteredData([])
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error fetching transfer data.')
      setData([])
      setFilteredData([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData(pagination.currentPage, pagination.pageSize)
  }, [pagination.currentPage, pagination.pageSize])

  useEffect(() => {
    const shouldReload = typeof window !== 'undefined' && localStorage.getItem('reloadTransferList')
    if (shouldReload) {
      localStorage.removeItem('reloadTransferList')
      fetchData(pagination.currentPage, pagination.pageSize)
    }
  }, [])

  const columnDefs = useMemo(() => [
    {
      headerName: 'Asset Code',
      field: 'assetCode',
      width: 200,
      cellStyle: { display: 'flex', alignItems: 'center', padding: '0 10px', fontSize: '0.875rem', color: '#000000' }
    },
    {
      headerName: 'Asset Name',
      field: 'assetName',
      width: 250,
      cellStyle: { display: 'flex', alignItems: 'center', padding: '0 10px', fontSize: '0.875rem', color: '#000000' }
    },
    {
      headerName: 'Old Location',
      field: 'oldLocation',
      width: 250,
      cellStyle: { display: 'flex', alignItems: 'center', padding: '0 10px', fontSize: '0.875rem', color: '#000000' }
    },
    {
      headerName: 'New Location',
      field: 'newLocation',
      width: 250,
      cellStyle: { display: 'flex', alignItems: 'center', padding: '0 10px', fontSize: '0.875rem', color: '#000000' }
    },
    {
      headerName: 'Remarks',
      field: 'remarks',
      width: 250,
      cellStyle: { display: 'flex', alignItems: 'center', padding: '0 10px', fontSize: '0.875rem', color: '#000000' }
    },
    {
      headerName: 'Status',
      field: 'status',
      width: 200,
      cellStyle: { display: 'flex', alignItems: 'center', padding: '0 10px', fontSize: '0.875rem', color: '#000000' },
      cellRenderer: params => (
        <Chip
          label={params.data.status || 'Pending'}
          variant='tonal'
          color={getStatusColor(params.data.status)}
          size='small'
        />
      )
    },
    {
      headerName: 'Created By',
      field: 'createdBy',
      width: 150,
      cellStyle: { display: 'flex', alignItems: 'center', padding: '0 10px', fontSize: '0.875rem', color: '#000000' }
    },
    {
      headerName: 'Created Date',
      field: 'createdDate',
      width: 160,
      filter: 'agDateColumnFilter',
      filterParams: {
        filterOptions: ['equals', 'lessThan', 'greaterThan'],
        suppressAndOrCondition: true,
        comparator: (filterLocalDateAtMidnight, cellValue) => {
          // Handle null or undefined cell values
          if (!cellValue || typeof cellValue !== 'string') return 0;

          // Parse cellValue (assuming DD-MM-YYYY format)
          const dateParts = cellValue.split('-');
          if (dateParts.length !== 3) return 0; // Invalid date format
          const cellDate = new Date(
            parseInt(dateParts[2], 10), // Year
            parseInt(dateParts[1], 10) - 1, // Month (0-based)
            parseInt(dateParts[0], 10) // Day
          );

          // Validate parsed date
          if (isNaN(cellDate.getTime())) return 0;

          // Normalize both dates to midnight for exact comparison
          const normalizedCellDate = new Date(
            cellDate.getFullYear(),
            cellDate.getMonth(),
            cellDate.getDate(),
            0, 0, 0, 0
          );
          const normalizedFilterDate = new Date(
            filterLocalDateAtMidnight.getFullYear(),
            filterLocalDateAtMidnight.getMonth(),
            filterLocalDateAtMidnight.getDate(),
            0, 0, 0, 0
          );

          // Compare using timestamps for precise equality
          if (normalizedCellDate.getTime() < normalizedFilterDate.getTime()) return -1;
          if (normalizedCellDate.getTime() > normalizedFilterDate.getTime()) return 1;
          return 0;
        }
      },
      cellStyle: { display: 'flex', alignItems: 'center', padding: '0 10px', fontSize: '0.875rem', color: '#000000' }
    },
    {
      headerName: 'Created Time',
      field: 'createdTime',
      width: 150,
      cellStyle: { display: 'flex', alignItems: 'center', padding: '0 10px', fontSize: '0.875rem', color: '#000000' }
    }
  ], [])

  const handleExport = async () => {
    const workbook = new ExcelJS.Workbook()
    const worksheet = workbook.addWorksheet('Transfer Report')

    worksheet.columns = [
      { header: 'Asset Code', key: 'assetCode', width: 20 },
      { header: 'Asset Name', key: 'assetName', width: 25 },
      { header: 'Old Location', key: 'oldLocation', width: 25 },
      { header: 'New Location', key: 'newLocation', width: 25 },
      { header: 'Remarks', key: 'remarks', width: 25 },
      { header: 'Status', key: 'status', width: 15 },
      { header: 'Created By', key: 'createdBy', width: 20 },
      { header: 'Created Date', key: 'createdDate', width: 18 },
      { header: 'Created Time', key: 'createdTime', width: 18 }
    ]

    filteredData.forEach(row => {
      worksheet.addRow(row)
    })

    const buffer = await workbook.xlsx.writeBuffer()
    const blob = new Blob([buffer], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    })
    saveAs(blob, 'TransferReport.xlsx')
  }

  const handlePageChange = (event, newPage) => {
    setPagination(prev => ({ ...prev, currentPage: newPage }))
  }

  const handleFilterChange = value => {
    setGlobalFilter(value)
    if (value) {
      const filtered = data.filter(
        item =>
          item.assetName?.toLowerCase().includes(value.toLowerCase()) ||
          item.oldLocation?.toLowerCase().includes(value.toLowerCase()) ||
          item.newLocation?.toLowerCase().includes(value.toLowerCase()) ||
          item.remarks?.toLowerCase().includes(value.toLowerCase()) ||
          item.createdDate?.toLowerCase().includes(value.toLowerCase()) ||
          item.createdTime?.toLowerCase().includes(value.toLowerCase())
      )
      setFilteredData(filtered)
    } else {
      setFilteredData(data)
    }
  }

  if (loading) {
    return (
      <div className='flex justify-center items-center h-64'>
        <CircularProgress />
      </div>
    )
  }

  return (
    <>
      <ToastContainer />
      <Card className='flex flex-col'>
        <CardHeader title='Transfer Approval' />
        <Divider />
        <div className='flex justify-between flex-col sm:flex-row p-5 gap-y-4'>
          <DebouncedInput
            value={globalFilter}
            onChange={handleFilterChange}
            placeholder='Search Transfer Approval'
          />
          <Button variant='outlined' startIcon={<i className='ri-upload-2-line' />} onClick={handleExport}>
            Export
          </Button>
        </div>
        <div className='px-6'>
          {filteredData.length === 0 ? (
            <Typography variant='body1' align='center' sx={{ padding: '20px' }}>
              No rows to show. Please check the data source or try again.
            </Typography>
          ) : (
            <AgGridWrapper
              gridRef={gridRef}
              rowData={filteredData}
              columnDefs={columnDefs}
              pageSize={pagination.pageSize}
              domLayout='autoHeight'
            />
          )}
        </div>
        <div className='flex justify-between items-center px-6 py-4 flex-wrap gap-4'>
          <div className='flex items-center gap-2'>
            <span className='text-sm font-medium'>Rows per page:</span>
            <TextField
              select
              size='small'
              value={pagination.pageSize}
              onChange={e => {
                const newSize = parseInt(e.target.value)
                if (typeof window !== 'undefined') {
                  localStorage.setItem('categoryPageSize', newSize)
                }
                setPagination(prev => ({
                  ...prev,
                  pageSize: newSize,
                  currentPage: 1,
                  totalPages: Math.ceil(prev.totalItems / newSize)
                }))
              }}
            >
              {[10, 15, 20].map(size => (
                <MenuItem key={size} value={size}>
                  {size}
                </MenuItem>
              ))}
            </TextField>
          </div>
          <Pagination
            color='primary'
            count={pagination.totalPages}
            page={pagination.currentPage}
            onChange={handlePageChange}
          />
        </div>
      </Card>
    </>
  )
}

export default TransferReportListTable
