
// 'use client'

// import { useEffect, useMemo, useState, useCallback } from 'react'
// import { useParams, useSearchParams } from 'next/navigation'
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
// import { AgGridReact } from 'ag-grid-react'
// import 'ag-grid-community/styles/ag-grid.css'
// import 'ag-grid-community/styles/ag-theme-alpine.css'
// import { ModuleRegistry, AllCommunityModule } from 'ag-grid-community'
// import { Trash2 } from 'lucide-react'
// import axios from 'axios'

// import DepartmentEditDrawer from './DepartmentEditDrawer'
// import DepartmentViewDrawer from './DepartmentViewDrawer'
// import DepartmentAddDrawer from './DepartmentAddDrawer'

// import { ToastContainer, toast } from 'react-toastify'
// import 'react-toastify/dist/ReactToastify.css'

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

// const DepartmentListTable = () => {
//   const [data, setData] = useState([])
//   const [filteredData, setFilteredData] = useState([])
//   const [globalFilter, setGlobalFilter] = useState('')
//   const [customerUserOpen, setCustomerUserOpen] = useState(false)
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
//         const response = await axios.get('http://192.168.1.6:5000/api/dept/all')

//         if (response.data?.status === 200 && Array.isArray(response.data?.data)) {
//           const mappedData = response.data.data.map(item => ({
//             id: item._id,
//             departmentName: item.department,
//             status: item.status.toString(),
//             createdBy: item.created_by?.user_name || 'Unknown',
//             createdDate: item.created_date,
//             updatedDate: item.updated_date
//           }))

//           setData(mappedData)
//           setFilteredData(mappedData)
//         } else {
//           toast.error(response.data.message)
//         }
//       } catch (error) {
//         console.error('Error fetching data:', error),
//         toast.error(response.data.message)
//       } finally {
//         setLoading(false)
//       }
//     }

//     fetchData()
//   }, [])

//   const columnDefs = useMemo(() => [
//     {
//       headerName: '',
//       field: 'checkbox',
//       checkboxSelection: true,
//       headerCheckboxSelection: true,
//       width: 60,
//       suppressMenu: true,
//       cellStyle: {
//         display: 'flex',
//         alignItems: 'center',
//         paddingLeft: '10px',
//         height: '100%'
//       }
//     },
//     {
//       headerName: 'Actions',
//       field: 'actions',
//       width: 180,
//       sortable: false,
//       filter: false,
//       cellRenderer: params => (
//         <div className='flex items-center gap-1 h-full'>
//           <IconButton onClick={() => { setSelectedRow(params.data); setCategoryEditOpen(true) }}>
//             <i className='ri-edit-line text-lg text-blue-500 hover:text-blue-600' />
//           </IconButton>
//           <IconButton onClick={() => { setSelectedRow(params.data); setCategoryViewOpen(true) }}>
//             <i className='ri-eye-line text-lg text-yellow-500 hover:text-yellow-600' />
//           </IconButton>
//           <IconButton onClick={() => { setSelectedRow(params.data); setOpenConfirm(true) }}>
//             <Trash2 className='w-5 h-5 text-red-500 hover:text-red-600' strokeWidth={1.5} />
//           </IconButton>
//         </div>
//       ),
//       cellStyle: {
//         display: 'flex',
//         alignItems: 'center',
//         height: '100%'
//       }
//     },
//     {
//       headerName: 'Department Name',
//       field: 'departmentName',
//       width: 200,
//       filter: 'agTextColumnFilter',
//       filterParams: {
//         filterOptions: ['contains', 'startsWith', 'endsWith'],
//         suppressAndOrCondition: true
//       }
//     },
//     {
//       headerName: 'Status',
//       field: 'status',
//       width: 200,
//       filter: 'agSetColumnFilter',
//       cellRenderer: params => (
//         <Chip
//           label={productStatusObj[params.data.status]?.title}
//           variant='tonal'
//           color={productStatusObj[params.data.status]?.color}
//           size='small'
//         />
//       )
//     },
//     {
//       headerName: 'Created By',
//       field: 'createdBy',
//       width: 200,
//       filter: 'agTextColumnFilter'
//     },
//     {
//       headerName: 'Created Date',
//       field: 'createdDate',
//       width: 180,
//       filter: 'agDateColumnFilter',
//       valueFormatter: params => new Date(params.value).toLocaleDateString()
//     }
//   ], [])

//   const handleDeleteConfirm = useCallback(async () => {
//     if (!selectedRow) return
//     try {
//       setDeleteLoading(true)
//       const response = await axios.delete(`http://192.168.1.6:5000/api/dept/${selectedRow.id}`)
//       if (response.data?.status === 200) {
//         setData(prev => prev.filter(item => item.id !== selectedRow.id))
//         setFilteredData(prev => prev.filter(item => item.id !== selectedRow.id))
//         toast.success(response.data.message)
//       } else {
//         toast.error(response.data?.message || 'Failed to delete department.')
//       }
//     } catch (error) {
//       toast.error(error.response?.data?.message || 'Error deleting department.')
//     } finally {
//       setOpenConfirm(false)
//       setSelectedRow(null)
//       setDeleteLoading(false)
//     }
//   }, [selectedRow])

//   const handleFilterChange = useCallback(value => {
//     setGlobalFilter(value)
//     if (value) {
//       const filtered = data.filter(item =>
//         item.departmentName.toLowerCase().includes(value.toLowerCase()) ||
//         item.createdBy.toLowerCase().includes(value.toLowerCase()) ||
//         new Date(item.createdDate).toLocaleDateString().toLowerCase().includes(value.toLowerCase())
//       )
//       setFilteredData(filtered)
//     } else {
//       setFilteredData(data)
//     }
//   }, [data])

//   const handleCategoryUpdate = useCallback(updatedCategory => {
//     setData(prev => prev.map(item =>
//       item.id === updatedCategory.id ? {
//         ...item,
//         departmentName: updatedCategory.department,
//         status: updatedCategory.status.toString(),
//         createdBy: updatedCategory.created_by?.user_name || 'Unknown',
//         createdDate: updatedCategory.created_date,
//         updatedDate: updatedCategory.updated_date
//       } : item
//     ))
//     setFilteredData(prev => prev.map(item =>
//       item.id === updatedCategory.id ? {
//         ...item,
//         departmentName: updatedCategory.department,
//         status: updatedCategory.status.toString(),
//         createdBy: updatedCategory.created_by?.user_name || 'Unknown',
//         createdDate: updatedCategory.created_date,
//         updatedDate: updatedCategory.updated_date
//       } : item
//     ))
//     toast.success(response.data.message)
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
//       <Card>
//         <CardHeader title='Asset Department' />
//         <Divider />
//         <div className='p-5 flex justify-between items-center flex-wrap gap-4'>
//           <DebouncedInput
//             value={globalFilter}
//             onChange={handleFilterChange}
//             placeholder='Search department...'
//           />
//           <div className='flex gap-3'>
//             <Button variant='outlined' color='secondary' startIcon={<i className='ri-upload-2-line' />}>Export</Button>
//             <Button variant='contained' onClick={() => setCustomerUserOpen(true)} startIcon={<i className='ri-add-line' />}>
//               Add Department
//             </Button>
//           </div>
//         </div>
//         <div className='ag-theme-alpine px-5'>
//           <AgGridReact
//             rowData={filteredData}
//             columnDefs={columnDefs}
//             pagination={true}
//             paginationPageSize={10}
//             getRowHeight={() => 50}
//             headerHeight={50}
//             rowSelection='multiple'
//             domLayout='autoHeight'
//             defaultColDef={{
//               filter: true,
//               sortable: true,
//               cellStyle: {
//                 display: 'flex',
//                 alignItems: 'center',
//                 paddingLeft: '10px',
//                 height: '100%'
//               }
//             }}
//             floatingFilter={true}
//           />
//         </div>
//       </Card>

//       <DepartmentAddDrawer
//         open={customerUserOpen}
//         handleClose={() => setCustomerUserOpen(false)}
//         setData={setData}
//         customerData={data}
//       />
//       <DepartmentEditDrawer
//         open={categoryEditOpen}
//         handleClose={() => setCategoryEditOpen(false)}
//         setData={handleCategoryUpdate}
//         customerData={data}
//         categoryId={selectedRow?.id}
//       />
//       <DepartmentViewDrawer
//         open={categoryViewOpen}
//         handleClose={() => setCategoryViewOpen(false)}
//         departmentData={selectedRow}
//       />

//       <Dialog open={openConfirm} onClose={() => setOpenConfirm(false)}>
//         <DialogTitle>Confirm</DialogTitle>
//         <DialogContent>Are you sure you want to delete this department?</DialogContent>
//         <DialogActions>
//           <Button onClick={() => setOpenConfirm(false)}>Cancel</Button>
//           <Button onClick={handleDeleteConfirm} color='error' variant='contained' disabled={deleteLoading}>
//             {deleteLoading ? <CircularProgress size={20} /> : 'Delete'}
//           </Button>
//         </DialogActions>
//       </Dialog>

//       <ToastContainer position='top-right' autoClose={3000} hideProgressBar={false} />
//     </>
//   )
// }

// export default DepartmentListTable
'use client'

import { useEffect, useMemo, useState, useCallback } from 'react'
import {
  Card,
  CardHeader,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  Divider,
  IconButton,
  CircularProgress
} from '@mui/material'
import { AgGridReact } from 'ag-grid-react'
import 'ag-grid-community/styles/ag-grid.css'
import 'ag-grid-community/styles/ag-theme-alpine.css'
import { ModuleRegistry, AllCommunityModule } from 'ag-grid-community'
import { Trash2 } from 'lucide-react'
import axios from 'axios'

import DepartmentEditDrawer from './DepartmentEditDrawer'
import DepartmentViewDrawer from './DepartmentViewDrawer'
import DepartmentAddDrawer from './DepartmentAddDrawer'

import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

ModuleRegistry.registerModules([AllCommunityModule])

const productStatusObj = {
  true: { title: 'Active', color: 'success' },
  false: { title: 'Inactive', color: 'error' }
}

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

const DepartmentListTable = () => {
  const [data, setData] = useState([])
  const [filteredData, setFilteredData] = useState([])
  const [globalFilter, setGlobalFilter] = useState('')
  const [customerUserOpen, setCustomerUserOpen] = useState(false)
  const [categoryEditOpen, setCategoryEditOpen] = useState(false)
  const [categoryViewOpen, setCategoryViewOpen] = useState(false)
  const [openConfirm, setOpenConfirm] = useState(false)
  const [loading, setLoading] = useState(false)
  const [deleteLoading, setDeleteLoading] = useState(false)
  const [selectedRow, setSelectedRow] = useState(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        const response = await axios.get('http://192.168.1.6:5000/api/dept/all')

        if (response.data?.status === 200 && Array.isArray(response.data?.data)) {
          const mappedData = response.data.data.map(item => ({
            id: item._id,
            departmentName: item.department,
            status: item.status.toString(),
            createdBy: item.created_by?.user_name || 'Unknown',
            createdDate: item.created_date,
            updatedDate: item.updated_date
          }))

          setData(mappedData)
          setFilteredData(mappedData)
        } else {
          toast.error(response.data.message)
        }
      } catch (error) {
        console.error('Error fetching data:', error)
        toast.error(error?.response?.data?.message || 'Failed to fetch departments.')
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  const columnDefs = useMemo(() => [
    {
      headerName: '',
      field: 'checkbox',
      checkboxSelection: true,
      headerCheckboxSelection: true,
      width: 60,
      suppressMenu: true,
      cellStyle: { display: 'flex', alignItems: 'center', paddingLeft: '10px', height: '100%' }
    },
    {
      headerName: 'Actions',
      field: 'actions',
      width: 180,
      sortable: false,
      filter: false,
      cellRenderer: params => (
        <div className='flex items-center gap-1 h-full'>
          <IconButton onClick={() => { setSelectedRow(params.data); setCategoryEditOpen(true) }}>
            <i className='ri-edit-line text-lg text-blue-500 hover:text-blue-600' />
          </IconButton>
          <IconButton onClick={() => { setSelectedRow(params.data); setCategoryViewOpen(true) }}>
            <i className='ri-eye-line text-lg text-yellow-500 hover:text-yellow-600' />
          </IconButton>
          <IconButton onClick={() => { setSelectedRow(params.data); setOpenConfirm(true) }}>
            <Trash2 className='w-5 h-5 text-red-500 hover:text-red-600' strokeWidth={1.5} />
          </IconButton>
        </div>
      )
    },
    {
      headerName: 'Department Name',
      field: 'departmentName',
      width: 200,
      filter: 'agTextColumnFilter'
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
      )
    },
    {
      headerName: 'Created By',
      field: 'createdBy',
      width: 200,
      filter: 'agTextColumnFilter'
    },
    {
      headerName: 'Created Date',
      field: 'createdDate',
      width: 180,
      filter: 'agDateColumnFilter',
      valueFormatter: params => formatDate(params.value)
    }
  ], [])

  const handleDeleteConfirm = useCallback(async () => {
    if (!selectedRow) return
    try {
      setDeleteLoading(true)
      const response = await axios.delete(`http://192.168.1.6:5000/api/dept/${selectedRow.id}`)
      if (response.data?.status === 200) {
        setData(prev => prev.filter(item => item.id !== selectedRow.id))
        setFilteredData(prev => prev.filter(item => item.id !== selectedRow.id))
        toast.success(response.data.message)
      } else {
        toast.error(response.data?.message || 'Failed to delete department.')
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error deleting department.')
    } finally {
      setOpenConfirm(false)
      setSelectedRow(null)
      setDeleteLoading(false)
    }
  }, [selectedRow])

  const handleFilterChange = useCallback(value => {
    setGlobalFilter(value)
    if (value) {
      const filtered = data.filter(item =>
        item.departmentName.toLowerCase().includes(value.toLowerCase()) ||
        item.createdBy.toLowerCase().includes(value.toLowerCase()) ||
        formatDate(item.createdDate).toLowerCase().includes(value.toLowerCase())
      )
      setFilteredData(filtered)
    } else {
      setFilteredData(data)
    }
  }, [data])

  if (loading) {
    return (
      <div className='flex justify-center items-center h-64'>
        <CircularProgress />
      </div>
    )
  }

  return (
    <>
      <Card>
        <CardHeader title='Asset Department' />
        <Divider />
        <div className='p-5 flex justify-between items-center flex-wrap gap-4'>
          <DebouncedInput
            value={globalFilter}
            onChange={handleFilterChange}
            placeholder='Search department...'
          />
          <div className='flex gap-3'>
            <Button variant='outlined' color='secondary' startIcon={<i className='ri-upload-2-line' />}>Export</Button>
            <Button variant='contained' onClick={() => setCustomerUserOpen(true)} startIcon={<i className='ri-add-line' />}>
              Add Department
            </Button>
          </div>
        </div>
        <div className='ag-theme-alpine px-5'>
          <AgGridReact
            rowData={filteredData}
            columnDefs={columnDefs}
            pagination={true}
            paginationPageSize={10}
            getRowHeight={() => 50}
            headerHeight={50}
            rowSelection='multiple'
            domLayout='autoHeight'
            defaultColDef={{
              filter: true,
              sortable: true,
              resizable: true,
              cellStyle: {
                display: 'flex',
                alignItems: 'center',
                paddingLeft: '10px',
                height: '100%'
              }
            }}
            floatingFilter={true}
          />
        </div>
      </Card>

      <DepartmentAddDrawer
        open={customerUserOpen}
        handleClose={() => setCustomerUserOpen(false)}
        setData={setData}
        customerData={data}
      />
      <DepartmentEditDrawer
        open={categoryEditOpen}
        handleClose={() => setCategoryEditOpen(false)}
        setData={setData}
        customerData={data}
        categoryId={selectedRow?.id}
      />
      <DepartmentViewDrawer
        open={categoryViewOpen}
        handleClose={() => setCategoryViewOpen(false)}
        departmentData={selectedRow}
      />

      <Dialog open={openConfirm} onClose={() => setOpenConfirm(false)}>
        <DialogTitle>Confirm</DialogTitle>
        <DialogContent>Are you sure you want to delete this department?</DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenConfirm(false)}>Cancel</Button>
          <Button onClick={handleDeleteConfirm} color='error' variant='contained' disabled={deleteLoading}>
            {deleteLoading ? <CircularProgress size={20} /> : 'Delete'}
          </Button>
        </DialogActions>
      </Dialog>

      <ToastContainer position='top-right' autoClose={3000} hideProgressBar={false} />
    </>
  )
}

export default DepartmentListTable
