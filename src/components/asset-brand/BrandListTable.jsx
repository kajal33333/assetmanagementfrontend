

// 'use client'

// // React Imports
// import { useEffect, useMemo, useState, useCallback } from 'react'

// // Next Imports
// import { useParams, useSearchParams } from 'next/navigation'

// // MUI Imports
// import {
//   Card, CardHeader, Button, Chip, Dialog, DialogActions, DialogContent,
//   DialogTitle, TextField, Divider, IconButton, CircularProgress
// } from '@mui/material'

// // AG Grid Imports
// import { AgGridReact } from 'ag-grid-react'
// import 'ag-grid-community/styles/ag-grid.css'
// import 'ag-grid-community/styles/ag-theme-alpine.css'
// import { ModuleRegistry, AllCommunityModule } from 'ag-grid-community'
// import { Trash2 } from 'lucide-react'

// // Toast
// import { toast, ToastContainer } from 'react-toastify'
// import 'react-toastify/dist/ReactToastify.css'

// // Axios
// import axios from 'axios'

// // Drawer Components
// import BrandEditDrawer from './BrandEditDrawer'
// import BrandViewDrawer from './BrandViewDrawer'
// import BrandAddDrawer from './BrandAddDrawer'

// // Register AG Grid Community Modules
// ModuleRegistry.registerModules([AllCommunityModule])

// const productStatusObj = {
//   true: { title: 'Active', color: 'success' },
//   false: { title: 'Inactive', color: 'error' }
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

// const BrandListTable = () => {
//   const [data, setData] = useState([])
//   const [filteredData, setFilteredData] = useState([])
//   const [customerUserOpen, setCustomerUserOpen] = useState(false)
//   const [globalFilter, setGlobalFilter] = useState('')
//   const [categoryEditOpen, setCategoryEditOpen] = useState(false)
//   const [categoryViewOpen, setCategoryViewOpen] = useState(false)
//   const [openConfirm, setOpenConfirm] = useState(false)
//   const [loading, setLoading] = useState(false)
//   const [deleteLoading, setDeleteLoading] = useState(false)
//   const [selectedRow, setSelectedRow] = useState(null)
//   const searchParams = useSearchParams()
//   const { lang: locale } = useParams()

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         setLoading(true)
//         const response = await axios.get('http://192.168.1.6:5000/api/brand/all')

//         if (response.data?.status === 200 && Array.isArray(response.data?.data)) {
//           const mappedData = response.data.data.map(item => ({
//             id: item._id,
//             categoryName: item.name,
//             status: item.status.toString(),
//             createdBy: item.created_by?.user_name || 'Unknown',
//             createdDate: item.created_date
//           }))
//           setData(mappedData)
//           setFilteredData(mappedData)
//         } else {
//           toast.error(response.data?.message || 'Failed to fetch brand data.')
//         }
//       } catch (error) {
//         toast.error(error?.response?.data?.message || error?.message || 'Error fetching brand data.')
//         console.error('Error fetching data:', error)
//       } finally {
//         setLoading(false)
//       }
//     }

//     fetchData()
//   }, [])

//   const columnDefs = useMemo(
//     () => [
//       {
//         headerName: '',
//         checkboxSelection: true,
//         headerCheckboxSelection: true,
//         width: 60,
//         maxWidth: 60,
//         headerClass: 'header-spacing',
//         suppressMenu: true,
//         cellStyle: {
//           display: 'flex',
//           alignItems: 'center',
//           paddingLeft: '10px',
//           height: '100%'
//         }
//       },
//       {
//         headerName: 'Actions',
//         field: 'actions',
//         width: 150,
//         sortable: false,
//         filter: false,
//         cellRenderer: params => (
//           <div className='flex items-center gap-1 h-full'>
//             <IconButton size='small' onClick={() => {
//               setSelectedRow(params.data)
//               setCategoryEditOpen(true)
//             }} className='hover:bg-blue-50'>
//               <i className='ri-edit-line text-lg text-blue-500 hover:text-blue-600' />
//             </IconButton>
//             <IconButton size='small' onClick={() => {
//               setSelectedRow(params.data)
//               setCategoryViewOpen(true)
//             }} className='hover:bg-yellow-50'>
//               <i className='ri-eye-line text-lg text-yellow-500 hover:text-yellow-600' />
//             </IconButton>
//             <IconButton size='small' onClick={() => {
//               setSelectedRow(params.data)
//               setOpenConfirm(true)
//             }} className='hover:bg-red-50'>
//               <Trash2 className='w-5 h-5 text-red-500 hover:text-red-600' strokeWidth={1.5} />
//             </IconButton>
//           </div>
//         ),
//         headerClass: 'header-spacing'
//       },
//       {
//         headerName: 'Brand Name',
//         field: 'categoryName',
//         width: 200,
//         filter: 'agTextColumnFilter',
//         headerClass: 'header-spacing'
//       },
//       {
//         headerName: 'Status',
//         field: 'status',
//         width: 200,
//         filter: 'agSetColumnFilter',
//         cellRenderer: params => (
//           <Chip
//             label={productStatusObj[params.data.status]?.title}
//             variant='tonal'
//             color={productStatusObj[params.data.status]?.color}
//             size='small'
//           />
//         ),
//         headerClass: 'header-spacing'
//       },
//       {
//         headerName: 'Created By',
//         field: 'createdBy',
//         width: 200,
//         filter: 'agTextColumnFilter',
//         headerClass: 'header-spacing'
//       },
//       {
//         headerName: 'Created Date',
//         field: 'createdDate',
//         width: 200,
//         filter: 'agDateColumnFilter',
//         valueFormatter: params => new Date(params.value).toLocaleDateString(),
//         headerClass: 'header-spacing'
//       }
//     ],
//     []
//   )

//   const handleDeleteConfirm = useCallback(async () => {
//     if (!selectedRow) return

//     try {
//       setDeleteLoading(true)
//       const response = await axios.delete(`http://192.168.1.6:5000/api/brand/${selectedRow.id}`)

//       if (response.data?.status === 200) {
//         toast.success(response.data.message)
//         setData(prev => prev.filter(item => item.id !== selectedRow.id))
//         setFilteredData(prev => prev.filter(item => item.id !== selectedRow.id))
//       } else {
//         toast.error(response.data?.message || 'Failed to delete brand.')
//       }
//     } catch (error) {
//       toast.error(error?.response?.data?.message || error?.message || 'Error deleting brand.')
//       console.error('Error deleting brand:', error)
//     } finally {
//       setOpenConfirm(false)
//       setSelectedRow(null)
//       setDeleteLoading(false)
//     }
//   }, [selectedRow])

//   const handleFilterChange = useCallback(value => {
//     setGlobalFilter(value)
//     if (value) {
//       const filtered = data.filter(
//         item =>
//           item.categoryName.toLowerCase().includes(value.toLowerCase()) ||
//           item.createdBy.toLowerCase().includes(value.toLowerCase()) ||
//           new Date(item.createdDate).toLocaleDateString().toLowerCase().includes(value.toLowerCase())
//       )
//       setFilteredData(filtered)
//     } else {
//       setFilteredData(data)
//     }
//   }, [data])

//   const handleCategoryUpdate = useCallback(updatedBrand => {
//     setData(prev => prev.map(item => (item.id === updatedBrand.id ? updatedBrand : item)))
//     setFilteredData(prev => prev.map(item => (item.id === updatedBrand.id ? updatedBrand : item)))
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
//       <ToastContainer position='top-right' autoClose={3000} hideProgressBar />
//       <Card className='flex flex-col'>
//         <CardHeader title='Asset Brand' />
//         <Divider />
//         <div className='flex justify-between flex-col items-start sm:flex-row sm:items-center gap-y-4 p-5'>
//           <DebouncedInput value={globalFilter} onChange={handleFilterChange} placeholder='Search brand' />
//           <div className='flex items-center gap-4'>
//             <Button variant='outlined' color='secondary' startIcon={<i className='ri-upload-2-line' />}>Export</Button>
//             <Button variant='contained' onClick={() => setCustomerUserOpen(true)} startIcon={<i className='ri-add-line' />}>Add Brand</Button>
//           </div>
//         </div>

//         <div className='px-6'>
//           <div className='ag-theme-alpine w-full'>
//             <AgGridReact
//               rowData={filteredData}
//               columnDefs={columnDefs}
//               pagination
//               paginationPageSize={10}
//               getRowHeight={() => 50}
//               headerHeight={50}
//               rowSelection='multiple'
//               domLayout='autoHeight'
//               defaultColDef={{
//                 cellStyle: {
//                   display: 'flex',
//                   alignItems: 'center',
//                   paddingLeft: '10px',
//                   height: '100%'
//                 },
//                 filter: true,
//                 sortable: true
//               }}
//               floatingFilter
//             />
//           </div>
//         </div>

//         <BrandAddDrawer open={customerUserOpen} handleClose={() => setCustomerUserOpen(false)} setData={setData} setFilteredData={setFilteredData} />
//         <BrandEditDrawer open={categoryEditOpen} handleClose={() => setCategoryEditOpen(false)} setData={handleCategoryUpdate} customerData={data} categoryId={selectedRow?.id} />
//         <BrandViewDrawer open={categoryViewOpen} handleClose={() => setCategoryViewOpen(false)} categoryData={selectedRow} />

//         <Dialog open={openConfirm} onClose={() => setOpenConfirm(false)}>
//           <DialogTitle>Confirm</DialogTitle>
//           <DialogContent>Are you sure you want to delete this Brand?</DialogContent>
//           <DialogActions>
//             <Button onClick={() => setOpenConfirm(false)}>Cancel</Button>
//             <Button onClick={handleDeleteConfirm} color='error' variant='contained' disabled={deleteLoading}>
//               {deleteLoading ? <CircularProgress size={24} /> : 'Delete'}
//             </Button>
//           </DialogActions>
//         </Dialog>
//       </Card>
//     </>
//   )
// }

// export default BrandListTable
'use client'

// React Imports
import { useEffect, useMemo, useState, useCallback } from 'react'

// Next Imports
import { useParams, useSearchParams } from 'next/navigation'

// MUI Imports
import {
  Card, CardHeader, Button, Chip, Dialog, DialogActions, DialogContent,
  DialogTitle, TextField, Divider, IconButton, CircularProgress
} from '@mui/material'

// AG Grid Imports
import { AgGridReact } from 'ag-grid-react'
import 'ag-grid-community/styles/ag-grid.css'
import 'ag-grid-community/styles/ag-theme-alpine.css'
import { ModuleRegistry, AllCommunityModule } from 'ag-grid-community'
import { Trash2 } from 'lucide-react'

// Toast
import { toast, ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

// Axios
import axios from 'axios'

// Drawer Components
import BrandEditDrawer from './BrandEditDrawer'
import BrandViewDrawer from './BrandViewDrawer'
import BrandAddDrawer from './BrandAddDrawer'

// Register AG Grid Community Modules
ModuleRegistry.registerModules([AllCommunityModule])

const productStatusObj = {
  true: { title: 'Active', color: 'success' },
  false: { title: 'Inactive', color: 'error' }
}

// Custom Date Formatter (dd-mm-yyyy)
const formatDate = isoString => {
  if (!isoString) return ''
  const date = new Date(isoString)
  const day = String(date.getDate()).padStart(2, '0')
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const year = date.getFullYear()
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

const BrandListTable = () => {
  const [data, setData] = useState([])
  const [filteredData, setFilteredData] = useState([])
  const [customerUserOpen, setCustomerUserOpen] = useState(false)
  const [globalFilter, setGlobalFilter] = useState('')
  const [categoryEditOpen, setCategoryEditOpen] = useState(false)
  const [categoryViewOpen, setCategoryViewOpen] = useState(false)
  const [openConfirm, setOpenConfirm] = useState(false)
  const [loading, setLoading] = useState(false)
  const [deleteLoading, setDeleteLoading] = useState(false)
  const [selectedRow, setSelectedRow] = useState(null)
  const searchParams = useSearchParams()
  const { lang: locale } = useParams()

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        const response = await axios.get('http://192.168.1.6:5000/api/brand/all')

        if (response.data?.status === 200 && Array.isArray(response.data?.data)) {
          const mappedData = response.data.data.map(item => ({
            id: item._id,
            categoryName: item.name,
            status: item.status.toString(),
            createdBy: item.created_by?.user_name || 'Unknown',
            createdDate: item.created_date
          }))
          setData(mappedData)
          setFilteredData(mappedData)
        } else {
          toast.error(response.data?.message || 'Failed to fetch brand data.')
        }
      } catch (error) {
        toast.error(error?.response?.data?.message || error?.message || 'Error fetching brand data.')
        console.error('Error fetching data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  const columnDefs = useMemo(
    () => [
      {
        headerName: '',
        checkboxSelection: true,
        headerCheckboxSelection: true,
        width: 60,
        maxWidth: 60,
        headerClass: 'header-spacing',
        suppressMenu: true,
        cellStyle: {
          display: 'flex',
          alignItems: 'center',
          paddingLeft: '10px',
          height: '100%'
        }
      },
      {
        headerName: 'Actions',
        field: 'actions',
        width: 150,
        sortable: false,
        filter: false,
        cellRenderer: params => (
          <div className='flex items-center gap-1 h-full'>
            <IconButton size='small' onClick={() => {
              setSelectedRow(params.data)
              setCategoryEditOpen(true)
            }} className='hover:bg-blue-50'>
              <i className='ri-edit-line text-lg text-blue-500 hover:text-blue-600' />
            </IconButton>
            <IconButton size='small' onClick={() => {
              setSelectedRow(params.data)
              setCategoryViewOpen(true)
            }} className='hover:bg-yellow-50'>
              <i className='ri-eye-line text-lg text-yellow-500 hover:text-yellow-600' />
            </IconButton>
            <IconButton size='small' onClick={() => {
              setSelectedRow(params.data)
              setOpenConfirm(true)
            }} className='hover:bg-red-50'>
              <Trash2 className='w-5 h-5 text-red-500 hover:text-red-600' strokeWidth={1.5} />
            </IconButton>
          </div>
        ),
        headerClass: 'header-spacing'
      },
      {
        headerName: 'Brand Name',
        field: 'categoryName',
        width: 200,
        filter: 'agTextColumnFilter',
        headerClass: 'header-spacing'
      },
      {
        headerName: 'Status',
        field: 'status',
        width: 200,
        filter: 'agSetColumnFilter',
        cellRenderer: params => (
          <Chip
            label={productStatusObj[params.data.status]?.title}
            variant='tonal'
            color={productStatusObj[params.data.status]?.color}
            size='small'
          />
        ),
        headerClass: 'header-spacing'
      },
      {
        headerName: 'Created By',
        field: 'createdBy',
        width: 200,
        filter: 'agTextColumnFilter',
        headerClass: 'header-spacing'
      },
      {
        headerName: 'Created Date',
        field: 'createdDate',
        width: 200,
        filter: 'agDateColumnFilter',
        valueFormatter: params => formatDate(params.value),
        headerClass: 'header-spacing'
      }
    ],
    []
  )

  const handleDeleteConfirm = useCallback(async () => {
    if (!selectedRow) return

    try {
      setDeleteLoading(true)
      const response = await axios.delete(`http://192.168.1.6:5000/api/brand/${selectedRow.id}`)

      if (response.data?.status === 200) {
        toast.success(response.data.message)
        setData(prev => prev.filter(item => item.id !== selectedRow.id))
        setFilteredData(prev => prev.filter(item => item.id !== selectedRow.id))
      } else {
        toast.error(response.data?.message || 'Failed to delete brand.')
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message || 'Error deleting brand.')
      console.error('Error deleting brand:', error)
    } finally {
      setOpenConfirm(false)
      setSelectedRow(null)
      setDeleteLoading(false)
    }
  }, [selectedRow])

  const handleFilterChange = useCallback(value => {
    setGlobalFilter(value)
    if (value) {
      const filtered = data.filter(
        item =>
          item.categoryName.toLowerCase().includes(value.toLowerCase()) ||
          item.createdBy.toLowerCase().includes(value.toLowerCase()) ||
          formatDate(item.createdDate).toLowerCase().includes(value.toLowerCase())
      )
      setFilteredData(filtered)
    } else {
      setFilteredData(data)
    }
  }, [data])

  const handleCategoryUpdate = useCallback(updatedBrand => {
    setData(prev => prev.map(item => (item.id === updatedBrand.id ? updatedBrand : item)))
    setFilteredData(prev => prev.map(item => (item.id === updatedBrand.id ? updatedBrand : item)))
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
      <ToastContainer position='top-right' autoClose={3000} hideProgressBar />
      <Card className='flex flex-col'>
        <CardHeader title='Asset Brand' />
        <Divider />
        <div className='flex justify-between flex-col items-start sm:flex-row sm:items-center gap-y-4 p-5'>
          <DebouncedInput value={globalFilter} onChange={handleFilterChange} placeholder='Search brand' />
          <div className='flex items-center gap-4'>
            <Button variant='outlined' color='secondary' startIcon={<i className='ri-upload-2-line' />}>Export</Button>
            <Button variant='contained' onClick={() => setCustomerUserOpen(true)} startIcon={<i className='ri-add-line' />}>Add Brand</Button>
          </div>
        </div>

        <div className='px-6'>
          <div className='ag-theme-alpine w-full'>
            <AgGridReact
              rowData={filteredData}
              columnDefs={columnDefs}
              pagination
              paginationPageSize={10}
              getRowHeight={() => 50}
              headerHeight={50}
              rowSelection='multiple'
              domLayout='autoHeight'
              defaultColDef={{
                cellStyle: {
                  display: 'flex',
                  alignItems: 'center',
                  paddingLeft: '10px',
                  height: '100%'
                },
                filter: true,
                sortable: true
              }}
              floatingFilter
            />
          </div>
        </div>

        <BrandAddDrawer open={customerUserOpen} handleClose={() => setCustomerUserOpen(false)} setData={setData} setFilteredData={setFilteredData} />
        <BrandEditDrawer open={categoryEditOpen} handleClose={() => setCategoryEditOpen(false)} setData={handleCategoryUpdate} customerData={data} categoryId={selectedRow?.id} />
        <BrandViewDrawer open={categoryViewOpen} handleClose={() => setCategoryViewOpen(false)} categoryData={selectedRow} />

        <Dialog open={openConfirm} onClose={() => setOpenConfirm(false)}>
          <DialogTitle>Confirm</DialogTitle>
          <DialogContent>Are you sure you want to delete this Brand?</DialogContent>
          <DialogActions>
            <Button onClick={() => setOpenConfirm(false)}>Cancel</Button>
            <Button onClick={handleDeleteConfirm} color='error' variant='contained' disabled={deleteLoading}>
              {deleteLoading ? <CircularProgress size={24} /> : 'Delete'}
            </Button>
          </DialogActions>
        </Dialog>
      </Card>
    </>
  )
}

export default BrandListTable
