// // 'use client'

// // import { useEffect, useMemo, useState, useCallback, useRef } from 'react'
// // import {
// //   Card,
// //   CardHeader,
// //   Button,
// //   Dialog,
// //   DialogActions,
// //   DialogContent,
// //   DialogTitle,
// //   TextField,
// //   Divider,
// //   IconButton,
// //   CircularProgress
// // } from '@mui/material'
// // import { AgGridReact } from 'ag-grid-react'
// // import 'ag-grid-community/styles/ag-grid.css'
// // import 'ag-grid-community/styles/ag-theme-alpine.css'
// // import { ModuleRegistry, AllCommunityModule } from 'ag-grid-community'
// // import { Trash2 } from 'lucide-react'
// // import { ToastContainer, toast } from 'react-toastify'
// // import 'react-toastify/dist/ReactToastify.css'
// // import axiosInstance from '@/utils/axiosinstance'
// // import PaginationComponent from '../pagination/pagination'
// // import ExcelJS from 'exceljs'
// // import { saveAs } from 'file-saver'

// // ModuleRegistry.registerModules([AllCommunityModule])

// // const formatDate = iso => {
// //   const d = new Date(iso)
// //   const day = String(d.getDate()).padStart(2, '0')
// //   const month = String(d.getMonth() + 1).padStart(2, '0')
// //   const year = d.getFullYear()
// //   return `${day}-${month}-${year}`
// // }

// // const DebouncedInput = ({ value: initialValue, onChange, debounce = 500, ...props }) => {
// //   const [value, setValue] = useState(initialValue)
// //   useEffect(() => setValue(initialValue), [initialValue])
// //   useEffect(() => {
// //     const timeout = setTimeout(() => onChange(value), debounce)
// //     return () => clearTimeout(timeout)
// //   }, [value, onChange, debounce])
// //   return <TextField {...props} value={value} onChange={e => setValue(e.target.value)} size='small' />
// // }

// // const DiscardListTable = () => {
// //   const defaultPageSize = parseInt(localStorage.getItem('discardAssetPageSize')) || 10
// //   const gridRef = useRef(null)

// //   const [data, setData] = useState([])
// //   const [filteredData, setFilteredData] = useState([])
// //   const [globalFilter, setGlobalFilter] = useState('')
// //   const [openConfirm, setOpenConfirm] = useState(false)
// //   const [loading, setLoading] = useState(false)
// //   const [deleteLoading, setDeleteLoading] = useState(false)
// //   const [selectedRow, setSelectedRow] = useState(null)
// //   const [pagination, setPagination] = useState({
// //     totalItems: 0,
// //     totalPages: 1,
// //     currentPage: 1,
// //     pageSize: defaultPageSize
// //   })

// //   const fetchData = async (page = 1, pageSize = pagination.pageSize) => {
// //     try {
// //       setLoading(true)
// //       const response = await axiosInstance.get('sell/all', { params: { page, pageSize } })
// //       if (response.data?.status === 200 && Array.isArray(response.data?.data)) {
// //         const mappedData = response.data.data.map(item => ({
// //           id: item._id,
// //           assetCode: item.asset?.asset_code || 'N/A',
// //           assetName: item.asset?.asset_name || 'N/A',
// //           purchaseValue: item.purchase_value?.purchase_price || 0,
// //           soldValue: item.sold_value?.$numberDecimal || 0,
// //           difference: item.price_diff || 0,
// //           reason: item.reason || '',
// //           location: item.location?.location || '',
// //           vendorName: item.vendor?.vendor_name || '',
// //           discardDate: item.discard_date
// //         }))
// //         setData(mappedData)
// //         setFilteredData(mappedData)
// //         if (response.data.pagination) {
// //           setPagination({
// //             totalItems: response.data.pagination.totalItems || 0,
// //             totalPages: response.data.pagination.totalPages || 1,
// //             currentPage: response.data.pagination.currentPage || 1,
// //             pageSize: response.data.pagination.pageSize || pageSize
// //           })
// //         }
// //       } else {
// //         toast.error(response.data.message || 'Failed to fetch data.')
// //       }
// //     } catch (error) {
// //       toast.error(error?.response?.data?.message || 'Error fetching data.')
// //     } finally {
// //       setLoading(false)
// //     }
// //   }

// //   useEffect(() => {
// //     fetchData(pagination.currentPage, pagination.pageSize)
// //   }, [pagination.currentPage, pagination.pageSize])

// //   const columnDefs = useMemo(
// //     () => [
// //       { headerName: 'Asset Code', field: 'assetCode', width: 180 },
// //       { headerName: 'Asset Name', field: 'assetName', width: 180 },
// //       { headerName: 'Purchase Value', field: 'purchaseValue', width: 150 },
// //       { headerName: 'Sold Value', field: 'soldValue', width: 150 },
// //       { headerName: 'Price Difference', field: 'difference', width: 150 },
// //       { headerName: 'Location', field: 'location', width: 150 },
// //       { headerName: 'Vendor Name', field: 'vendorName', width: 180 },
// //       { headerName: 'Reason', field: 'reason', width: 180 },
// //       {
// //         headerName: 'Discard Date',
// //         field: 'discardDate',
// //         width: 150,
// //         valueFormatter: params => formatDate(params.value)
// //       }
// //     ],
// //     []
// //   )

// //   const handleExport = async () => {
// //     const workbook = new ExcelJS.Workbook()
// //     const worksheet = workbook.addWorksheet('Discarded Assets')

// //     worksheet.columns = [
// //       { header: 'Asset Code', key: 'assetCode', width: 20 },
// //       { header: 'Asset Name', key: 'assetName', width: 20 },
// //       { header: 'Purchase Value', key: 'purchaseValue', width: 15 },
// //       { header: 'Sold Value', key: 'soldValue', width: 15 },
// //       { header: 'Price Difference', key: 'difference', width: 20 },
// //       { header: 'Location', key: 'location', width: 20 },
// //       { header: 'Vendor Name', key: 'vendorName', width: 20 },
// //       { header: 'Reason', key: 'reason', width: 30 },
// //       { header: 'Discard Date', key: 'discardDate', width: 20 }
// //     ]

// //     filteredData.forEach(item => {
// //       worksheet.addRow({ ...item, discardDate: formatDate(item.discardDate) })
// //     })

// //     const buffer = await workbook.xlsx.writeBuffer()
// //     const blob = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' })
// //     saveAs(blob, 'discarded_assets.xlsx')
// //   }

// //   const handleFilterChange = useCallback(
// //     value => {
// //       setGlobalFilter(value)
// //       if (value) {
// //         const filtered = data.filter(item =>
// //           Object.values(item).some(val => String(val).toLowerCase().includes(value.toLowerCase()))
// //         )
// //         setFilteredData(filtered)
// //       } else {
// //         setFilteredData(data)
// //       }
// //     },
// //     [data]
// //   )

// //   const handlePageChange = useCallback((event, newPage) => {
// //     setPagination(prev => ({ ...prev, currentPage: newPage }))
// //   }, [])

// //   const handlePageSizeChange = useCallback(newSize => {
// //     localStorage.setItem('discardAssetPageSize', newSize.toString())
// //     setPagination(prev => ({
// //       ...prev,
// //       pageSize: newSize,
// //       currentPage: 1,
// //       totalPages: Math.ceil(prev.totalItems / newSize)
// //     }))
// //   }, [])

// //   if (loading) {
// //     return (
// //       <div className='flex justify-center items-center h-64'>
// //         <CircularProgress />
// //       </div>
// //     )
// //   }

// //   return (
// //     <>
// //       <ToastContainer />
// //       <Card>
// //         <CardHeader title='Discarded Assets' />
// //         <Divider />
// //         <div className='p-5 flex justify-between items-center flex-wrap gap-4'>
// //           <DebouncedInput value={globalFilter} onChange={handleFilterChange} placeholder='Search...' />
// //           <Button variant='outlined' startIcon={<i className='ri-upload-2-line' />} onClick={handleExport}>
// //             Export
// //           </Button>
// //         </div>
// //         <div className='px-6 ag-theme-alpine' style={{ width: '100%', height: 500 }}>
// //           <AgGridReact
// //             ref={gridRef}
// //             rowData={filteredData}
// //             columnDefs={columnDefs}
// //             domLayout='autoHeight'
// //             suppressRowClickSelection
// //           />
// //         </div>
// //         <PaginationComponent
// //           totalItems={pagination.totalItems}
// //           totalPages={pagination.totalPages}
// //           currentPage={pagination.currentPage}
// //           pageSize={pagination.pageSize}
// //           onPageChange={handlePageChange}
// //           onPageSizeChange={handlePageSizeChange}
// //           storageKey='discardAssetPageSize'
// //         />
// //       </Card>
// //     </>
// //   )
// // }

// // export default DiscardListTable
// 'use client'

// import { useEffect, useMemo, useState, useCallback, useRef } from 'react'
// import {
//   Card,
//   CardHeader,
//   Button,
//   TextField,
//   Divider,
//   CircularProgress
// } from '@mui/material'
// import { AgGridReact } from 'ag-grid-react'
// import 'ag-grid-community/styles/ag-grid.css'
// import 'ag-grid-community/styles/ag-theme-alpine.css'
// import { ModuleRegistry, AllCommunityModule } from 'ag-grid-community'
// import { ToastContainer, toast } from 'react-toastify'
// import 'react-toastify/dist/ReactToastify.css'
// import axiosInstance from '@/utils/axiosinstance'
// import PaginationComponent from '../pagination/pagination'
// import ExcelJS from 'exceljs'
// import { saveAs } from 'file-saver'

// ModuleRegistry.registerModules([AllCommunityModule])

// const formatDate = iso => {
//   const d = new Date(iso)
//   const day = String(d.getDate()).padStart(2, '0')
//   const month = String(d.getMonth() + 1).padStart(2, '0')
//   const year = d.getFullYear()
//   return `${day}-${month}-${year}`
// }

// const formatTime = iso => {
//   const d = new Date(iso)
//   return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
// }

// const DebouncedInput = ({ value: initialValue, onChange, debounce = 500, ...props }) => {
//   const [value, setValue] = useState(initialValue)
//   useEffect(() => setValue(initialValue), [initialValue])
//   useEffect(() => {
//     const timeout = setTimeout(() => onChange(value), debounce)
//     return () => clearTimeout(timeout)
//   }, [value, onChange, debounce])
//   return <TextField {...props} value={value} onChange={e => setValue(e.target.value)} size='small' />
// }

// const DiscardListTable = () => {
//   const defaultPageSize = parseInt(localStorage.getItem('discardAssetPageSize')) || 10
//   const gridRef = useRef(null)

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

//   const fetchData = async (page = 1, pageSize = pagination.pageSize) => {
//     try {
//       setLoading(true)
//       const response = await axiosInstance.get('sell/all', { params: { page, pageSize } })
//       if (response.data?.status === 200 && Array.isArray(response.data?.data)) {
//         const mappedData = response.data.data.map(item => {
//           const createdDate = item.created_date || null
//           return {
//             id: item._id,
//             assetCode: item.asset?.asset_code || 'N/A',
//             assetName: item.asset?.asset_name || 'N/A',
//             purchaseValue: item.purchase_value?.purchase_price || 0,
//             soldValue: item.sold_value?.$numberDecimal || 0,
//             difference: item.price_diff || 0,
//             reason: item.reason || '',
//             location: item.location?.location || '',
//             vendorName: item.vendor?.vendor_name || '',
//             discardDate: item.discard_date,
//             createdDate: createdDate ? formatDate(createdDate) : '',
//             createdTime: createdDate ? formatTime(createdDate) : '',

//             createdBy: item.created_by?.user_name || 'N/A'

//           }
//         })

//         setData(mappedData)
//         setFilteredData(mappedData)

//         if (response.data.pagination) {
//           setPagination({
//             totalItems: response.data.pagination.totalItems || 0,
//             totalPages: response.data.pagination.totalPages || 1,
//             currentPage: response.data.pagination.currentPage || 1,
//             pageSize: response.data.pagination.pageSize || pageSize
//           })
//         }
//       } else {
//         toast.error(response.data.message || 'Failed to fetch data.')
//       }
//     } catch (error) {
//       toast.error(error?.response?.data?.message || 'Error fetching data.')
//     } finally {
//       setLoading(false)
//     }
//   }

//   useEffect(() => {
//     fetchData(pagination.currentPage, pagination.pageSize)
//   }, [pagination.currentPage, pagination.pageSize])

//   const columnDefs = useMemo(() => [
//     { headerName: 'Asset Code', field: 'assetCode', width: 150 },
//     { headerName: 'Asset Name', field: 'assetName', width: 150 },
//     { headerName: 'Purchase Value', field: 'purchaseValue', width: 150 },
//     { headerName: 'Sold Value', field: 'soldValue', width: 150 },
//     { headerName: 'Price Difference', field: 'difference', width: 150 },
//     { headerName: 'Location', field: 'location', width: 150 },
//     { headerName: 'Vendor Name', field: 'vendorName', width: 180 },
//     { headerName: 'Reason', field: 'reason', width: 180 },
//     {
//       headerName: 'Discard Date',
//       field: 'discardDate',
//       width: 150,
//       valueFormatter: params => formatDate(params.value)
//     },
//     { headerName: 'Created Date', field: 'createdDate', width: 150 },
//     { headerName: 'Created Time', field: 'createdTime', width: 130 },
//     { headerName: 'Created By', field: 'createdBy', width: 150 }
//   ], [])

//   const handleExport = async () => {
//     const workbook = new ExcelJS.Workbook()
//     const worksheet = workbook.addWorksheet('Discarded Assets')

//     worksheet.columns = [
//       { header: 'Asset Code', key: 'assetCode', width: 20 },
//       { header: 'Asset Name', key: 'assetName', width: 20 },
//       { header: 'Purchase Value', key: 'purchaseValue', width: 15 },
//       { header: 'Sold Value', key: 'soldValue', width: 15 },
//       { header: 'Price Difference', key: 'difference', width: 20 },
//       { header: 'Location', key: 'location', width: 20 },
//       { header: 'Vendor Name', key: 'vendorName', width: 20 },
//       { header: 'Reason', key: 'reason', width: 30 },
//       { header: 'Discard Date', key: 'discardDate', width: 20 },
//       { header: 'Created Date', key: 'createdDate', width: 20 },
//       { header: 'Created Time', key: 'createdTime', width: 15 },
//       { header: 'Created By', key: 'createdBy', width: 20 }
//     ]

//     filteredData.forEach(item => {
//       worksheet.addRow({ ...item, discardDate: formatDate(item.discardDate) })
//     })

//     const buffer = await workbook.xlsx.writeBuffer()
//     const blob = new Blob([buffer], {
//       type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
//     })
//     saveAs(blob, 'discarded_assets.xlsx')
//   }

//   const handleFilterChange = useCallback(value => {
//     setGlobalFilter(value)
//     if (value) {
//       const filtered = data.filter(item =>
//         Object.values(item).some(val =>
//           String(val).toLowerCase().includes(value.toLowerCase())
//         )
//       )
//       setFilteredData(filtered)
//     } else {
//       setFilteredData(data)
//     }
//   }, [data])

//   const handlePageChange = useCallback((event, newPage) => {
//     setPagination(prev => ({ ...prev, currentPage: newPage }))
//   }, [])

//   const handlePageSizeChange = useCallback(newSize => {
//     localStorage.setItem('discardAssetPageSize', newSize.toString())
//     setPagination(prev => ({
//       ...prev,
//       pageSize: newSize,
//       currentPage: 1,
//       totalPages: Math.ceil(prev.totalItems / newSize)
//     }))
//   }, [])

//   if (loading) {
//     return (
//       <div className='flex justify-center items-center h-64'>
//         <CircularProgress />
//       </div>
//     )
//   }

//   return (
//     <>
//       {/* <ToastContainer /> */}
//       <Card>
//         <CardHeader title='Discarded Assets' />
//         <Divider />
//         <div className='p-5 flex justify-between items-center flex-wrap gap-4'>
//           <DebouncedInput value={globalFilter} onChange={handleFilterChange} placeholder='Search...' />
//           <Button variant='outlined' startIcon={<i className='ri-upload-2-line' />} onClick={handleExport}>
//             Export
//           </Button>
//         </div>
//         <div className='px-6 ag-theme-alpine' style={{ width: '100%', height: 500 }}>
//           <AgGridReact
//             ref={gridRef}
//             rowData={filteredData}
//             columnDefs={columnDefs}
//             domLayout='autoHeight'
//             suppressRowClickSelection
//           />
//         </div>
//         <PaginationComponent
//           totalItems={pagination.totalItems}
//           totalPages={pagination.totalPages}
//           currentPage={pagination.currentPage}
//           pageSize={pagination.pageSize}
//           onPageChange={handlePageChange}
//           onPageSizeChange={handlePageSizeChange}
//           storageKey='discardAssetPageSize'
//         />
//       </Card>
//     </>
//   )
// }

// export default DiscardListTable



'use client'

import { useEffect, useMemo, useState, useCallback, useRef } from 'react'
import {
  Card,
  CardHeader,
  Button,
  TextField,
  Divider,
  CircularProgress
} from '@mui/material'
import { AgGridReact } from 'ag-grid-react'
import 'ag-grid-community/styles/ag-grid.css'
import 'ag-grid-community/styles/ag-theme-alpine.css'
import { ModuleRegistry, AllCommunityModule } from 'ag-grid-community'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import axiosInstance from '@/utils/axiosinstance'
import PaginationComponent from '../pagination/pagination'
import ExcelJS from 'exceljs'
import { saveAs } from 'file-saver'

ModuleRegistry.registerModules([AllCommunityModule])

const formatDate = iso => {
  const d = new Date(iso)
  const day = String(d.getDate()).padStart(2, '0')
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const year = d.getFullYear()
  return `${day}-${month}-${year}`
}

const formatTime = iso => {
  const d = new Date(iso)
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

const DebouncedInput = ({ value: initialValue, onChange, debounce = 500, ...props }) => {
  const [value, setValue] = useState(initialValue)
  useEffect(() => setValue(initialValue), [initialValue])
  useEffect(() => {
    const timeout = setTimeout(() => onChange(value), debounce)
    return () => clearTimeout(timeout)
  }, [value, onChange, debounce])
  return <TextField {...props} value={value} onChange={e => setValue(e.target.value)} size='small' />
}

const DiscardListTable = () => {
  const defaultPageSize = parseInt(localStorage.getItem('discardAssetPageSize')) || 10
  const gridRef = useRef(null)

  const [data, setData] = useState([])
  const [filteredData, setFilteredData] = useState([])
  const [globalFilter, setGlobalFilter] = useState('')
  const [loading, setLoading] = useState(false)
  const [pagination, setPagination] = useState({
    totalItems: 0,
    totalPages: 1,
    currentPage: 1,
    pageSize: defaultPageSize
  })

  const fetchData = async (page = 1, pageSize = pagination.pageSize) => {
    try {
      setLoading(true)
      const response = await axiosInstance.get('sell/all', { params: { page, pageSize } })
      if (response.data?.status === 200 && Array.isArray(response.data?.data)) {
        const mappedData = response.data.data.map(item => {
          const createdDate = item.created_date || null
          return {
            id: item._id,
            assetCode: item.asset?.asset_code || 'N/A',
            assetName: item.asset?.asset_name || 'N/A',
            purchaseValue: item.purchase_value?.purchase_price || 0,
            soldValue: item.sold_value?.$numberDecimal || 0,
            difference: item.price_diff || 0,
            reason: item.reason || '',
            location: item.location?.location || '',
            vendorName: item.vendor?.vendor_name || '',
            discardDate: item.discard_date,
            createdDate: createdDate ? formatDate(createdDate) : '',
            createdTime: createdDate ? formatTime(createdDate) : '',
            createdBy: item.created_by?.user_name || 'N/A'
          }
        })

        setData(mappedData)
        setFilteredData(mappedData)

        if (response.data.pagination) {
          setPagination({
            totalItems: response.data.pagination.totalItems || 0,
            totalPages: response.data.pagination.totalPages || 1,
            currentPage: response.data.pagination.currentPage || 1,
            pageSize: response.data.pagination.pageSize || pageSize
          })
        }
      } else {
        toast.error(response.data.message || 'Failed to fetch data.')
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Error fetching data.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData(pagination.currentPage, pagination.pageSize)
  }, [pagination.currentPage, pagination.pageSize])

  const columnDefs = useMemo(() => [
    {
      headerName: 'Asset Code',
      field: 'assetCode',
      width: 150,
      filter: 'agTextColumnFilter',
      filterParams: {
        filterOptions: ['contains', 'startsWith', 'endsWith'],
        suppressAndOrCondition: true
      },
      cellStyle: { display: 'flex', alignItems: 'center', padding: '0 10px', fontSize: '0.875rem', color: '#000000' }
    },
    {
      headerName: 'Asset Name',
      field: 'assetName',
      width: 150,
      filter: 'agTextColumnFilter',
      filterParams: {
        filterOptions: ['contains', 'startsWith', 'endsWith'],
        suppressAndOrCondition: true
      },
      cellStyle: { display: 'flex', alignItems: 'center', padding: '0 10px', fontSize: '0.875rem', color: '#000000' }
    },
    {
      headerName: 'Purchase Value',
      field: 'purchaseValue',
      width: 150,
      filter: 'agNumberColumnFilter',
      filterParams: {
        filterOptions: ['equals', 'lessThan', 'greaterThan'],
        suppressAndOrCondition: true
      },
      cellStyle: { display: 'flex', alignItems: 'center', padding: '0 10px', fontSize: '0.875rem', color: '#000000' }
    },
    {
      headerName: 'Sold Value',
      field: 'soldValue',
      width: 150,
      filter: 'agNumberColumnFilter',
      filterParams: {
        filterOptions: ['equals', 'lessThan', 'greaterThan'],
        suppressAndOrCondition: true
      },
      cellStyle: { display: 'flex', alignItems: 'center', padding: '0 10px', fontSize: '0.875rem', color: '#000000' }
    },
    {
      headerName: 'Price Difference',
      field: 'difference',
      width: 150,
      filter: 'agNumberColumnFilter',
      filterParams: {
        filterOptions: ['equals', 'lessThan', 'greaterThan'],
        suppressAndOrCondition: true
      },
      cellStyle: { display: 'flex', alignItems: 'center', padding: '0 10px', fontSize: '0.875rem', color: '#000000' }
    },
    {
      headerName: 'Location',
      field: 'location',
      width: 150,
      filter: 'agTextColumnFilter',
      filterParams: {
        filterOptions: ['contains', 'startsWith', 'endsWith'],
        suppressAndOrCondition: true
      },
      cellStyle: { display: 'flex', alignItems: 'center', padding: '0 10px', fontSize: '0.875rem', color: '#000000' }
    },
    {
      headerName: 'Vendor Name',
      field: 'vendorName',
      width: 180,
      filter: 'agTextColumnFilter',
      filterParams: {
        filterOptions: ['contains', 'startsWith', 'endsWith'],
        suppressAndOrCondition: true
      },
      cellStyle: { display: 'flex', alignItems: 'center', padding: '0 10px', fontSize: '0.875rem', color: '#000000' }
    },
    {
      headerName: 'Reason',
      field: 'reason',
      width: 180,
      filter: 'agTextColumnFilter',
      filterParams: {
        filterOptions: ['contains', 'startsWith', 'endsWith'],
        suppressAndOrCondition: true
      },
      cellStyle: { display: 'flex', alignItems: 'center', padding: '0 10px', fontSize: '0.875rem', color: '#000000' }
    },
    {
      headerName: 'Discard Date',
      field: 'discardDate',
      width: 150,
      filter: 'agDateColumnFilter',
      filterParams: {
        filterOptions: ['equals', 'lessThan', 'greaterThan'],
        suppressAndOrCondition: true,
        comparator: (filterLocalDateAtMidnight, cellValue) => {
          if (!cellValue) return 0;
          const cellDate = new Date(cellValue);
          const filterDate = new Date(filterLocalDateAtMidnight);
          if (cellDate < filterDate) return -1;
          if (cellDate > filterDate) return 1;
          return 0;
        }
      },
      valueFormatter: params => formatDate(params.value),
      cellStyle: { display: 'flex', alignItems: 'center', padding: '0 10px', fontSize: '0.875rem', color: '#000000' }
    },
    {
      headerName: 'Created Date',
      field: 'createdDate',
      width: 150,
      filter: 'agDateColumnFilter',
      filterParams: {
        filterOptions: ['equals', 'lessThan', 'greaterThan'],
        suppressAndOrCondition: true,
        comparator: (filterLocalDateAtMidnight, cellValue) => {
          if (!cellValue) return 0;
          const cellDate = new Date(cellValue.split('-').reverse().join('-')); // Convert DD-MM-YYYY to YYYY-MM-DD
          const filterDate = new Date(filterLocalDateAtMidnight);
          if (cellDate < filterDate) return -1;
          if (cellDate > filterDate) return 1;
          return 0;
        }
      },
      cellStyle: { display: 'flex', alignItems: 'center', padding: '0 10px', fontSize: '0.875rem', color: '#000000' }
    },
    {
      headerName: 'Created Time',
      field: 'createdTime',
      width: 150,
      filter: 'agTextColumnFilter',
      filterParams: {
        filterOptions: ['equals', 'lessThan', 'greaterThan'],
        suppressAndOrCondition: true,
        comparator: (filterOption, value, filterText) => {
          if (!value || !filterText) return 0;
          const parseTime = time => {
            const [hours, minutes] = time.split(':').map(Number);
            return hours * 60 + minutes;
          };
          const valueMinutes = parseTime(value);
          const filterMinutes = parseTime(filterText);
          if (filterOption === 'equals') return valueMinutes === filterMinutes ? 0 : -1;
          if (filterOption === 'lessThan') return valueMinutes < filterMinutes ? 0 : -1;
          if (filterOption === 'greaterThan') return valueMinutes > filterMinutes ? 0 : -1;
          return 0;
        }
      },
      cellStyle: { display: 'flex', alignItems: 'center', padding: '0 10px', fontSize: '0.875rem', color: '#000000' }
    },
    {
      headerName: 'Created By',
      field: 'createdBy',
      width: 150,
      filter: 'agTextColumnFilter',
      filterParams: {
        filterOptions: ['contains', 'startsWith', 'endsWith'],
        suppressAndOrCondition: true
      },
      cellStyle: { display: 'flex', alignItems: 'center', padding: '0 10px', fontSize: '0.875rem', color: '#000000' }
    }
  ], [])

  const handleExport = async () => {
    const workbook = new ExcelJS.Workbook()
    const worksheet = workbook.addWorksheet('Discarded Assets')

    worksheet.columns = [
      { header: 'Asset Code', key: 'assetCode', width: 20 },
      { header: 'Asset Name', key: 'assetName', width: 20 },
      { header: 'Purchase Value', key: 'purchaseValue', width: 15 },
      { header: 'Sold Value', key: 'soldValue', width: 15 },
      { header: 'Price Difference', key: 'difference', width: 20 },
      { header: 'Location', key: 'location', width: 20 },
      { header: 'Vendor Name', key: 'vendorName', width: 20 },
      { header: 'Reason', key: 'reason', width: 30 },
      { header: 'Discard Date', key: 'discardDate', width: 20 },
      { header: 'Created Date', key: 'createdDate', width: 20 },
      { header: 'Created Time', key: 'createdTime', width: 15 },
      { header: 'Created By', key: 'createdBy', width: 20 }
    ]

    filteredData.forEach(item => {
      worksheet.addRow({ ...item, discardDate: formatDate(item.discardDate) })
    })

    const buffer = await workbook.xlsx.writeBuffer()
    const blob = new Blob([buffer], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    })
    saveAs(blob, 'discarded_assets.xlsx')
  }

  const handleFilterChange = useCallback(value => {
    setGlobalFilter(value)
    if (value) {
      const filtered = data.filter(item =>
        Object.values(item).some(val =>
          String(val).toLowerCase().includes(value.toLowerCase())
        )
      )
      setFilteredData(filtered)
    } else {
      setFilteredData(data)
    }
  }, [data])

  const handlePageChange = useCallback((event, newPage) => {
    setPagination(prev => ({ ...prev, currentPage: newPage }))
  }, [])

  const handlePageSizeChange = useCallback(newSize => {
    localStorage.setItem('discardAssetPageSize', newSize.toString())
    setPagination(prev => ({
      ...prev,
      pageSize: newSize,
      currentPage: 1,
      totalPages: Math.ceil(prev.totalItems / newSize)
    }))
  }, [])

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
      <Card>
        <CardHeader title='Discarded Assets' />
        <Divider />
        <div className='p-5 flex justify-between items-center flex-wrap gap-4'>
          <DebouncedInput value={globalFilter} onChange={handleFilterChange} placeholder='Search...' />
          <Button variant='outlined' startIcon={<i className='ri-upload-2-line' />} onClick={handleExport}>
            Export
          </Button>
        </div>
        <div className='px-6 ag-theme-alpine' style={{ width: '100%', height: 500 }}>
          <AgGridReact
            ref={gridRef}
            rowData={filteredData}
            columnDefs={columnDefs}
            domLayout='autoHeight'
            suppressRowClickSelection
          />
        </div>
        <PaginationComponent
          totalItems={pagination.totalItems}
          totalPages={pagination.totalPages}
          currentPage={pagination.currentPage}
          pageSize={pagination.pageSize}
          onPageChange={handlePageChange}
          onPageSizeChange={handlePageSizeChange}
          storageKey='discardAssetPageSize'
        />
      </Card>
    </>
  )
}

export default DiscardListTable

