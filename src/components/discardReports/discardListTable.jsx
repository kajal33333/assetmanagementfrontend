// 'use client'

// // React Imports
// import { useEffect, useMemo, useState, useCallback } from 'react'

// // MUI Imports
// import {
//   Card,
//   CardHeader,
//   Button,
//   Chip,
//   Dialog,
//   DialogActions,
//   DialogContent,
//   DialogTitle,
//   TextField,
//   Divider,
//   IconButton,
//   CircularProgress
// } from '@mui/material'

// // AG Grid Imports
// import { AgGridReact } from 'ag-grid-react'
// import 'ag-grid-community/styles/ag-grid.css'
// import 'ag-grid-community/styles/ag-theme-alpine.css'
// import { ModuleRegistry, AllCommunityModule } from 'ag-grid-community'
// import { Trash2 } from 'lucide-react'

// // Toast
// import { ToastContainer, toast } from 'react-toastify'
// import 'react-toastify/dist/ReactToastify.css'

// // Axios
// import axiosInstance from '@/utils/axiosinstance'

// // Components
// import AgGridWrapper from '../agGrid/AgGridWrapper'
// import PaginationComponent from '../pagination/pagination'

// // Register AG Grid Community Modules
// ModuleRegistry.registerModules([AllCommunityModule])

// const formatDate = iso => {
//   const d = new Date(iso)
//   const day = String(d.getDate()).padStart(2, '0')
//   const month = String(d.getMonth() + 1).padStart(2, '0')
//   const year = d.getFullYear()
//   return `${day}-${month}-${year}`
// }

// const DebouncedInput = ({ value: initialValue, onChange, debounce = 500, ...props }) => {
//   const [value, setValue] = useState(initialValue)

//   useEffect(() => {
//     setValue(initialValue)
//   }, [initialValue])

//   useEffect(() => {
//     const timeout = setTimeout(() => {
//       onChange(value)
//     }, debounce)
//     return () => clearTimeout(timeout)
//   }, [value, onChange, debounce])

//   return <TextField {...props} value={value} onChange={e => setValue(e.target.value)} size='small' />
// }

// const DiscardListTable = () => {
//   const defaultPageSize = parseInt(localStorage.getItem('discardAssetPageSize')) || 10

//   const [data, setData] = useState([])
//   const [filteredData, setFilteredData] = useState([])
//   const [globalFilter, setGlobalFilter] = useState('')
//   const [openConfirm, setOpenConfirm] = useState(false)
//   const [loading, setLoading] = useState(false)
//   const [deleteLoading, setDeleteLoading] = useState(false)
//   const [selectedRow, setSelectedRow] = useState(null)
//   const [pagination, setPagination] = useState({
//     totalItems: 0,
//     totalPages: 1,
//     currentPage: 1,
//     pageSize: defaultPageSize
//   })

//   const fetchData = async (page = 1, pageSize = pagination.pageSize) => {
//     try {
//       setLoading(true)
//       const response = await axiosInstance.get('sell/all', {
//         params: { page, pageSize }
//       })

//       if (response.data?.status === 200 && Array.isArray(response.data?.data)) {
//         const mappedData = response.data.data.map(item => ({
//           id: item._id,
//           assetCode: item.asset?.asset_code || 'N/A',
//           assetName: item.asset?.asset_name || 'N/A',
//           purchaseValue: item.purchase_value?.purchase_price || 0,
//           soldValue: item.sold_value?.$numberDecimal || 0,
//           difference: item.price_diff || 0,
//           reason: item.reason || '',
//           location: item.location?.location || '',
//           vendorName: item.vendor?.vendor_name || '',
//           discardDate: item.discard_date
//         }))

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
//         toast.error(response.data.message || 'Failed to fetch discard data.')
//       }
//     } catch (error) {
//       toast.error(error?.response?.data?.message || 'Failed to fetch discard data.')
//     } finally {
//       setLoading(false)
//     }
//   }

//   useEffect(() => {
//     fetchData(pagination.currentPage, pagination.pageSize)
//   }, [pagination.currentPage, pagination.pageSize])

//   const columnDefs = useMemo(() => [
//     { headerName: 'Asset Code', field: 'assetCode', width: 200 },
//     { headerName: 'Asset Name', field: 'assetName', width: 200 },
//     { headerName: 'Purchase Value', field: 'purchaseValue', width: 180 },
//     { headerName: 'Sold Value', field: 'soldValue', width: 180 },
//     { headerName: 'Price Difference', field: 'difference', width: 180 },
//     { headerName: 'Location', field: 'location', width: 180 },
//     { headerName: 'Reason', field: 'reason', width: 200 },
//     { headerName: 'Vendor Name', field: 'vendorName', width: 200 },
//     {
//       headerName: 'Discard Date',
//       field: 'discardDate',
//       width: 180,
//       valueFormatter: params => formatDate(params.value)
//     },
//     {
//       headerName: 'Actions',
//       field: 'actions',
//       width: 100,
//       cellRenderer: params => (
//         <IconButton
//           onClick={() => {
//             setSelectedRow(params.data)
//             setOpenConfirm(true)
//           }}
//         >
//           <Trash2 className='w-5 h-5 text-red-500 hover:text-red-600' strokeWidth={1.5} />
//         </IconButton>
//       )
//     }
//   ], [])

//   const handleDeleteConfirm = useCallback(async () => {
//     if (!selectedRow) return
//     try {
//       setDeleteLoading(true)
//       const response = await axiosInstance.delete(`sell/${selectedRow.id}`)
//       if (response.data?.status === 200) {
//         toast.success(response.data.message || 'Deleted successfully')
//         fetchData(pagination.currentPage, pagination.pageSize)
//       } else {
//         toast.error(response.data?.message || 'Failed to delete.')
//       }
//     } catch (error) {
//       toast.error(error?.response?.data?.message || 'Error deleting item.')
//     } finally {
//       setOpenConfirm(false)
//       setSelectedRow(null)
//       setDeleteLoading(false)
//     }
//   }, [selectedRow, pagination.currentPage, pagination.pageSize])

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
//       <ToastContainer />
//       <Card>
//         <CardHeader title='Discarded Assets' />
//         <Divider />
//         <div className='p-5 flex justify-between items-center flex-wrap gap-4'>
//           <DebouncedInput
//             value={globalFilter}
//             onChange={handleFilterChange}
//             placeholder='Search...'
//           />
//           <Button variant='outlined' color='secondary'>
//             Export
//           </Button>
//         </div>
//         <div className='px-6'>
//           <AgGridWrapper rowData={filteredData} columnDefs={columnDefs} />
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

//       <Dialog open={openConfirm} onClose={() => setOpenConfirm(false)}>
//         <DialogTitle>Confirm</DialogTitle>
//         <DialogContent>Are you sure you want to delete this item?</DialogContent>
//         <DialogActions>
//           <Button onClick={() => setOpenConfirm(false)}>Cancel</Button>
//           <Button
//             onClick={handleDeleteConfirm}
//             color='error'
//             variant='contained'
//             disabled={deleteLoading}
//           >
//             {deleteLoading ? <CircularProgress size={20} /> : 'Delete'}
//           </Button>
//         </DialogActions>
//       </Dialog>
//     </>
//   )
// }

// export default DiscardListTable
'use client'

// React Imports
import { useEffect, useMemo, useState, useCallback, useRef } from 'react'

// MUI Imports
import {
  Card,
  CardHeader,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  Divider,
  IconButton,
  CircularProgress
} from '@mui/material'

// AG Grid Imports
import { AgGridReact } from 'ag-grid-react'
import 'ag-grid-community/styles/ag-grid.css'
import 'ag-grid-community/styles/ag-theme-alpine.css'
import { ModuleRegistry, AllCommunityModule } from 'ag-grid-community'
import { Trash2 } from 'lucide-react'

// Toast
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

// Axios
import axiosInstance from '@/utils/axiosinstance'

// Components
import PaginationComponent from '../pagination/pagination'

// Register AG Grid Modules
ModuleRegistry.registerModules([AllCommunityModule])

const formatDate = iso => {
  const d = new Date(iso)
  const day = String(d.getDate()).padStart(2, '0')
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const year = d.getFullYear()
  return `${day}-${month}-${year}`
}

const DebouncedInput = ({ value: initialValue, onChange, debounce = 500, ...props }) => {
  const [value, setValue] = useState(initialValue)

  useEffect(() => {
    setValue(initialValue)
  }, [initialValue])

  useEffect(() => {
    const timeout = setTimeout(() => {
      onChange(value)
    }, debounce)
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
  const [openConfirm, setOpenConfirm] = useState(false)
  const [loading, setLoading] = useState(false)
  const [deleteLoading, setDeleteLoading] = useState(false)
  const [selectedRow, setSelectedRow] = useState(null)
  const [pagination, setPagination] = useState({
    totalItems: 0,
    totalPages: 1,
    currentPage: 1,
    pageSize: defaultPageSize
  })

  const fetchData = async (page = 1, pageSize = pagination.pageSize) => {
    try {
      setLoading(true)
      const response = await axiosInstance.get('sell/all', {
        params: { page, pageSize }
      })

      if (response.data?.status === 200 && Array.isArray(response.data?.data)) {
        const mappedData = response.data.data.map(item => ({
          id: item._id,
          assetCode: item.asset?.asset_code || 'N/A',
          assetName: item.asset?.asset_name || 'N/A',
          purchaseValue: item.purchase_value?.purchase_price || 0,
          soldValue: item.sold_value?.$numberDecimal || 0,
          difference: item.price_diff || 0,
          reason: item.reason || '',
          location: item.location?.location || '',
          vendorName: item.vendor?.vendor_name || '',
          discardDate: item.discard_date
        }))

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
    { headerName: 'Asset Code', field: 'assetCode', width: 180 },
    { headerName: 'Asset Name', field: 'assetName', width: 180 },
    { headerName: 'Purchase Value', field: 'purchaseValue', width: 150 },
    { headerName: 'Sold Value', field: 'soldValue', width: 150 },
    { headerName: 'Price Difference', field: 'difference', width: 150 },
    { headerName: 'Location', field: 'location', width: 150 },
  { headerName: 'Vendor Name', field: 'vendorName', width: 180 },
    { headerName: 'Reason', field: 'reason', width: 180 },

    {
      headerName: 'Discard Date',
      field: 'discardDate',
      width: 150,
      valueFormatter: params => formatDate(params.value)
    },
    {
      headerName: 'Actions',
      field: 'actions',
      width: 100,
      cellRenderer: params => (
        <IconButton
          onClick={() => {
            setSelectedRow(params.data)
            setOpenConfirm(true)
          }}
        >
          <Trash2 className='w-5 h-5 text-red-500 hover:text-red-600' strokeWidth={1.5} />
        </IconButton>
      )
    }
  ], [])

  const handleExport = () => {
    if (gridRef.current) {
      gridRef.current.api.exportDataAsCsv({
        fileName: 'discarded_assets.csv',
        columnKeys: [
          'assetCode',
          'assetName',
          'purchaseValue',
          'soldValue',
          'difference',
          'location',
          'reason',
          'vendorName',
          'discardDate'
        ]
      })
    }
  }

  const handleDeleteConfirm = useCallback(async () => {
    if (!selectedRow) return
    try {
      setDeleteLoading(true)
      const response = await axiosInstance.delete(`sell/${selectedRow.id}`)
      if (response.data?.status === 200) {
        toast.success(response.data.message || 'Deleted successfully')
        fetchData(pagination.currentPage, pagination.pageSize)
      } else {
        toast.error(response.data?.message || 'Failed to delete.')
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Error deleting item.')
    } finally {
      setOpenConfirm(false)
      setSelectedRow(null)
      setDeleteLoading(false)
    }
  }, [selectedRow, pagination.currentPage, pagination.pageSize])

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
          <DebouncedInput
            value={globalFilter}
            onChange={handleFilterChange}
            placeholder='Search...'
          />
          <Button variant='outlined' color='secondary' onClick={handleExport}>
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

      <Dialog open={openConfirm} onClose={() => setOpenConfirm(false)}>
        <DialogTitle>Confirm</DialogTitle>
        <DialogContent>Are you sure you want to delete this item?</DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenConfirm(false)}>Cancel</Button>
          <Button
            onClick={handleDeleteConfirm}
            color='error'
            variant='contained'
            disabled={deleteLoading}
          >
            {deleteLoading ? <CircularProgress size={20} /> : 'Delete'}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  )
}

export default DiscardListTable
