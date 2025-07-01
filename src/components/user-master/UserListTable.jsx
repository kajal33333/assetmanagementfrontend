// 'use client'

// import { useEffect, useMemo, useState, useCallback } from 'react'
// import {
//   Card, CardHeader, Button, Chip, Dialog, DialogActions, DialogContent, DialogTitle,
//   TextField, Divider, IconButton, CircularProgress
// } from '@mui/material'
// import { AgGridReact } from 'ag-grid-react'
// import 'ag-grid-community/styles/ag-grid.css'
// import 'ag-grid-community/styles/ag-theme-alpine.css'
// import { ModuleRegistry, AllCommunityModule } from 'ag-grid-community'
// import { Trash2 } from 'lucide-react'
// import { ToastContainer, toast } from 'react-toastify'
// import 'react-toastify/dist/ReactToastify.css'
// import axiosInstance from '@/utils/axiosinstance'
// import AgGridWrapper from '../agGrid/AgGridWrapper'
// import UserEditDrawer from './userEditDrawer'
// import UserAddDrawer from './userAddDrawer'
// import UserViewDrawer from './roleViewDrawer'

// ModuleRegistry.registerModules([AllCommunityModule])

// const userStatusObj = {
//   true: { title: 'Active', color: 'success' },
//   false: { title: 'Inactive', color: 'error' }
// }

// const formatDate = iso => {
//   const d = new Date(iso)
//   return `${String(d.getDate()).padStart(2, '0')}-${String(d.getMonth() + 1).padStart(2, '0')}-${d.getFullYear()}`
// }

// const DebouncedInput = ({ value: initialValue, onChange, debounce = 500, ...props }) => {
//   const [value, setValue] = useState(initialValue)

//   useEffect(() => { setValue(initialValue) }, [initialValue])
//   useEffect(() => {
//     const timeout = setTimeout(() => { onChange(value) }, debounce)
//     return () => clearTimeout(timeout)
//   }, [value, onChange, debounce])

//   return <TextField {...props} value={value} onChange={e => setValue(e.target.value)} size='small' />
// }

// const UserListTable = () => {
//   const [data, setData] = useState([])
//   const [filteredData, setFilteredData] = useState([])
//   const [globalFilter, setGlobalFilter] = useState('')
//   const [addUserOpen, setAddUserOpen] = useState(false)
//   const [editUserOpen, setEditUserOpen] = useState(false)
//   const [viewUserOpen, setViewUserOpen] = useState(false)
//   const [openConfirm, setOpenConfirm] = useState(false)
//   const [loading, setLoading] = useState(false)
//   const [deleteLoading, setDeleteLoading] = useState(false)
//   const [selectedRow, setSelectedRow] = useState(null)
//   const [selectedUserId, setSelectedUserId] = useState(null)

//   useEffect(() => {
//     const fetchUsers = async () => {
//       setLoading(true)
//       try {
//         const response = await axiosInstance.get('/user/all')
//         if (response.data?.status === 200) {
//           const formattedData = response.data.data.map(user => ({
//             id: user._id,
//             userName: user.user_name,
//             roleName: user.role?.role_name || 'N/A',
//             deptName: user.department?.department || 'N/A',
//             email: user.email,
//             mobile: user.mobile,
//             status: user.status?.toString() || 'false',
//             isAdmin: user.is_admin || false,
//             reportedTo: user.reported_to?.user_name || 'N/A',
//             createdBy: user.created_by?.user_name || 'System',
//             createdDate: user.created_date
//           }))
//           setData(formattedData)
//           setFilteredData(formattedData)
//         }
//       } catch (error) {
//         toast.error(error.response?.data?.message || 'Failed to load users.')
//       } finally {
//         setLoading(false)
//       }
//     }

//     fetchUsers()
//   }, [])

//   useEffect(() => {
//     if (selectedRow) {
//       setSelectedUserId(selectedRow.id)
//       setEditUserOpen(true)
//     }
//   }, [selectedRow])

//   const columnDefs = useMemo(() => [
//     { headerName: 'User Name', field: 'userName', width: 200, filter: 'agTextColumnFilter' },
//     { headerName: 'Role', field: 'roleName', width: 150, filter: 'agTextColumnFilter' },
//     { headerName: 'Department', field: 'deptName', width: 180, filter: 'agTextColumnFilter' },
//     { headerName: 'Email', field: 'email', width: 250, filter: 'agTextColumnFilter' },
//     { headerName: 'Mobile', field: 'mobile', width: 150, filter: 'agTextColumnFilter' },
//     {
//       headerName: 'Status', field: 'status', width: 120, filter: 'agSetColumnFilter',
//       cellRenderer: params => (
//         <Chip label={userStatusObj[params.data.status]?.title} variant='tonal' color={userStatusObj[params.data.status]?.color} size='small' />
//       )
//     },
//     {
//       headerName: 'Admin', field: 'isAdmin', width: 120, filter: 'agSetColumnFilter',
//       cellRenderer: params => (
//         <Chip label={params.data.isAdmin ? 'Yes' : 'No'} variant='tonal' color={params.data.isAdmin ? 'success' : 'error'} size='small' />
//       )
//     },
//     { headerName: 'Reported To', field: 'reportedTo', width: 150, filter: 'agTextColumnFilter' },
//     { headerName: 'Created By', field: 'createdBy', width: 150, filter: 'agTextColumnFilter' },
//     {
//       headerName: 'Created Date', field: 'createdDate', width: 150, filter: 'agDateColumnFilter',
//       valueFormatter: params => formatDate(params.value)
//     },
//     {
//       headerName: 'Actions', field: 'actions', width: 150, sortable: false, filter: false,
//       cellRenderer: params => (
//         <div className='flex items-center gap-1 h-full'>
//           <IconButton onClick={() => setSelectedRow(params.data)}>
//             <i className='ri-edit-line text-lg text-blue-500 hover:text-blue-600' />
//           </IconButton>
//           <IconButton onClick={() => { setSelectedRow(params.data); setViewUserOpen(true) }}>
//             <i className='ri-eye-line text-lg text-yellow-500 hover:text-yellow-600' />
//           </IconButton>
//           <IconButton onClick={() => { setSelectedRow(params.data); setOpenConfirm(true) }}>
//             <Trash2 className='w-5 h-5 text-red-500 hover:text-red-600' strokeWidth={1.5} />
//           </IconButton>
//         </div>
//       )
//     }
//   ], [])

//   const handleUserUpdate = updatedUser => {
//     const updatedItem = {
//       id: updatedUser.id,
//       userName: updatedUser.userName,
//       roleName: updatedUser.role?.role_name || updatedUser.roleName || 'N/A',
//       deptName: updatedUser.department?.department || updatedUser.deptName || 'N/A',
//       email: updatedUser.email,
//       mobile: updatedUser.mobile,
//       status: updatedUser.status?.toString() || 'false',
//       isAdmin: updatedUser.is_admin ?? updatedUser.isAdmin ?? false,
//       reportedTo: updatedUser.reported_to?.user_name || updatedUser.reportedTo || 'N/A',
//       createdBy: updatedUser.created_by?.user_name || updatedUser.createdBy || 'System',
//       createdDate: updatedUser.createdDate || new Date().toISOString(),
//       updatedDate: new Date().toISOString()
//     }

//     setData(prev => prev.map(item => (item.id === updatedItem.id ? updatedItem : item)))
//     setFilteredData(prev => prev.map(item => (item.id === updatedItem.id ? updatedItem : item)))
//   }

//   const handleDeleteConfirm = useCallback(async () => {
//     if (!selectedRow) return
//     try {
//       setDeleteLoading(true)
//       const response = await axiosInstance.delete(`/user/${selectedRow.id}`)
//       if (response.data?.status === 200) {
//         setData(prev => prev.filter(item => item.id !== selectedRow.id))
//         setFilteredData(prev => prev.filter(item => item.id !== selectedRow.id))
//         toast.success(response.data.message)
//       } else toast.error(response.data?.message || 'Failed to delete user.')
//     } catch (error) {
//       toast.error(error.response?.data?.message || 'Error deleting user.')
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
//         item.userName.toLowerCase().includes(value.toLowerCase()) ||
//         item.email.toLowerCase().includes(value.toLowerCase()) ||
//         item.roleName.toLowerCase().includes(value.toLowerCase()) ||
//         item.deptName.toLowerCase().includes(value.toLowerCase()) ||
//         item.mobile.toLowerCase().includes(value.toLowerCase()) ||
//         item.createdBy.toLowerCase().includes(value.toLowerCase())
//       )
//       setFilteredData(filtered)
//     } else setFilteredData(data)
//   }, [data])

//   if (loading) {
//     return <div className='flex justify-center items-center h-64'><CircularProgress /></div>
//   }

//   return (
//     <>
//       <Card>
//         <CardHeader title='User Master' />
//         <Divider />
//         <div className='p-5 flex justify-between items-center flex-wrap gap-4'>
//           <DebouncedInput value={globalFilter} onChange={handleFilterChange} placeholder='Search users...' />
//           <div className='flex gap-3'>
//             <Button variant='outlined' color='secondary' startIcon={<i className='ri-upload-2-line' />}>Export</Button>
//             <Button variant='contained' onClick={() => setAddUserOpen(true)} startIcon={<i className='ri-add-line' />}>Add User</Button>
//           </div>
//         </div>
//         <div className='px-6'>
//           <AgGridWrapper rowData={filteredData} columnDefs={columnDefs} />
//         </div>
//       </Card>

//       <UserAddDrawer open={addUserOpen} handleClose={() => setAddUserOpen(false)} setData={setData} userData={data} />

//       <UserEditDrawer open={editUserOpen} handleClose={() => { setEditUserOpen(false); setSelectedUserId(null); setSelectedRow(null) }} setData={handleUserUpdate} userData={data} userId={selectedUserId} />

//       <UserViewDrawer open={viewUserOpen} handleClose={() => setViewUserOpen(false)} userData={selectedRow} />

//       <Dialog open={openConfirm} onClose={() => setOpenConfirm(false)}>
//         <DialogTitle>Confirm Deletion</DialogTitle>
//         <DialogContent>Are you sure you want to delete this user?</DialogContent>
//         <DialogActions>
//           <Button onClick={() => setOpenConfirm(false)}>Cancel</Button>
//           <Button onClick={handleDeleteConfirm} color='error' variant='contained' disabled={deleteLoading}>
//             {deleteLoading ? <CircularProgress size={20} /> : 'Delete'}
//           </Button>
//         </DialogActions>
//       </Dialog>

//       <ToastContainer />
//     </>
//   )
// }

// export default UserListTable
'use client'

// React Imports
import { useEffect, useMemo, useState, useCallback } from 'react'

// Next Imports
import { useParams } from 'next/navigation'

// MUI Imports
import Card from '@mui/material/Card'
import CardHeader from '@mui/material/CardHeader'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import Divider from '@mui/material/Divider'
import IconButton from '@mui/material/IconButton'
import CircularProgress from '@mui/material/CircularProgress'

// Third-party Imports
import { AgGridReact } from 'ag-grid-react'
import 'ag-grid-community/styles/ag-grid.css'
import 'ag-grid-community/styles/ag-theme-alpine.css'
import { ModuleRegistry, AllCommunityModule } from 'ag-grid-community'
import { Trash2 } from 'lucide-react'
import { toast } from 'react-toastify'
import axiosInstance from '@/utils/axiosinstance'

// Component Imports
import AgGridWrapper from '../agGrid/AgGridWrapper'
import UserEditDrawer from './userEditDrawer'
import UserAddDrawer from './userAddDrawer'
import UserViewDrawer from './roleViewDrawer'


// Register AG Grid Community Modules
ModuleRegistry.registerModules([AllCommunityModule])

const productStatusObj = {
  true: { title: 'Active', color: 'success' },
  false: { title: 'Inactive', color: 'error' }
}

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

const UserListTable = () => {
  const [data, setData] = useState([])
  const [filteredData, setFilteredData] = useState([])
  const [globalFilter, setGlobalFilter] = useState('')
  const [customerUserOpen, setCustomerUserOpen] = useState(false)
  const [categoryEditUserOpen, setCategoryEditUserOpen] = useState(false)
  const [categoryViewUserOpen, setCategoryViewUserOpen] = useState(false)
  const [openConfirm, setOpenConfirm] = useState(false)
  const [loading, setLoading] = useState(false)
  const [deleteLoading, setDeleteLoading] = useState(false)
  const [selectedRowId, setSelectedRowId] = useState(null)
  const { lang: locale } = useParams()

  const fetchTaxes = useCallback(async () => {
    try {
      setLoading(true)
      const response = await axiosInstance.get('user/all')
      if (response.status === 200 && Array.isArray(response.data?.data)) {
        const mappedData = response.data.data.map(item => ({
          id: item._id,
          user_name: item.user_name || 'N/A',
          role_name: item.role?.role_name || 'N/A',
          email: item.email || 'N/A',
          mobile: item.mobile || 'N/A',
          is_admin: item.is_admin ? 'Yes' : 'No',
          reported_to: item.reported_to || 'N/A',
          department: item.department?.department || 'N/A',
          status: item.status,
          createdBy: item.created_by?.user_name || 'Unknown',
          createdDate: item.created_date || new Date().toISOString()
        }))
        setData(mappedData)
        setFilteredData(mappedData)
      } else {
        toast.error('Invalid API response')
      }
    } catch (error) {
      console.error('Error fetching users:', error)
      const errorMessage = error.response?.data?.message || error.message || 'Unknown error'
      if (error.response?.status === 401) {
        toast.error('Session expired. Please log in again.')
      } else {
        toast.error(`Failed to fetch users: ${errorMessage}`)
      }
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchTaxes()
 2}, [fetchTaxes])

  const handleEditClick = useCallback(id => {
    setSelectedRowId(id)
    setCategoryEditUserOpen(true)
  }, [])

  const handleViewClick = useCallback(id => {
    setSelectedRowId(id)
    setCategoryViewUserOpen(true)
  }, [])

  const handleDeleteClick = useCallback(id => {
    setSelectedRowId(id)
    setOpenConfirm(true)
  }, [])

  const handleDeleteConfirm = useCallback(async () => {
    if (!selectedRowId) return

    try {
      setDeleteLoading(true)
      const response = await axiosInstance.delete(`user/${selectedRowId}`)
      if (response.status === 200 || response.status === 204) {
        setData(prevData => prevData.filter(item => item.id !== selectedRowId))
        setFilteredData(prevData => prevData.filter(item => item.id !== selectedRowId))
        toast.success('User deleted successfully')
      } else {
        toast.error('Failed to delete user')
      }
    } catch (error) {
      console.error('Error deleting user:', error)
      const errorMessage = error.response?.data?.message || error.message || 'Unknown error'
      if (error.response?.status === 401) {
        toast.error('Session expired. Please log in again.')
      } else {
        toast.error(`Failed to delete user: ${errorMessage}`)
      }
    } finally {
      setOpenConfirm(false)
      setSelectedRowId(null)
      setDeleteLoading(false)
    }
  }, [selectedRowId])

  const columnDefs = useMemo(
    () => [
      {
        headerName: 'User Name',
        field: 'user_name',
        width: 200,
        filter: 'agTextColumnFilter',
        filterParams: {
          filterOptions: ['contains', 'startsWith', 'endsWith'],
          suppressAndOrCondition: true
        },
        cellRenderer: params => (
          <Typography className='font-medium' color='#000000'>
            {params.data.user_name}
          </Typography>
        ),
        headerClass: 'header-spacing',
        cellStyle: {
          display: 'flex',
          alignItems: 'center',
          padding: '0 10px'
        }
      },
      {
        headerName: 'Role',
        field: 'role_name',
        width: 200,
        filter: 'agTextColumnFilter',
        filterParams: {
          filterOptions: ['contains', 'startsWith', 'endsWith'],
          suppressAndOrCondition: true
        },
        cellRenderer: params => (
          <Typography color='#000000'>{params.data.role_name}</Typography>
        ),
        headerClass: 'header-spacing',
        cellStyle: {
          display: 'flex',
          alignItems: 'center',
          padding: '0 10px'
        }
      },
      {
        headerName: 'Email',
        field: 'email',
        width: 200,
        filter: 'agTextColumnFilter',
        cellRenderer: params => (
          <Typography color='#000000'>{params.data.email}</Typography>
        ),
        headerClass: 'header-spacing',
        cellStyle: {
          display: 'flex',
          alignItems: 'center',
          padding: '0 10px'
        }
      },
      {
        headerName: 'Mobile',
        field: 'mobile',
        width: 250,
        filter: 'agTextColumnFilter',
        filterParams: {
          filterOptions: ['contains', 'startsWith', 'endsWith'],
          suppressAndOrCondition: true
        },
        cellRenderer: params => <Typography color='#000000'>{params.data.mobile}</Typography>,
        headerClass: 'header-spacing',
        cellStyle: {
          display: 'flex',
          alignItems: 'center',
          padding: '0 10px'
        }
      },
      {
        headerName: 'Department',
        field: 'department',
        width: 200,
        filter: 'agTextColumnFilter',
        cellRenderer: params => <Typography color='#000000'>{params.data.department}</Typography>,
        headerClass: 'header-spacing',
        cellStyle: {
          display: 'flex',
          alignItems: 'center',
          padding: '0 10px'
        }
      },
      {
        headerName: 'Status',
        field: 'status',
        width: 200,
        filter: 'agSetColumnFilter',
        filterParams: {
          values: ['true', 'false'],
          suppressSelectAll: true
        },
        cellRenderer: params => (
          <Chip
            label={productStatusObj[params.data.status]?.title || params.data.status}
            variant='tonal'
            color={productStatusObj[params.data.status]?.color || 'default'}
            size='small'
          />
        ),
        headerClass: 'header-spacing',
        cellStyle: {
          display: 'flex',
          alignItems: 'center',
          padding: '0 10px'
        }
      },
      {
        headerName: 'Admin',
        field: 'is_admin',
        width: 200,
        filter: 'agTextColumnFilter',
        cellRenderer: params => <Typography color='#000000'>{params.data.is_admin}</Typography>,
        headerClass: 'header-spacing',
        cellStyle: {
          display: 'flex',
          alignItems: 'center',
          padding: '0 10px'
        }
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
        filterParams: {
          comparator: (filterLocalDateAtMidnight, cellValue) => {
            const cellDate = new Date(cellValue)
            const filterDate = new Date(filterLocalDateAtMidnight)
            return cellDate.setHours(0, 0, 0, 0) - filterDate.setHours(0, 0, 0, 0)
          },
          browserDatePicker: true
        },
        cellRenderer: params => {
          const date = new Date(params.data.createdDate)
          const day = ('0' + date.getDate()).slice(-2)
          const month = ('0' + (date.getMonth() + 1)).slice(-2)
          const year = date.getFullYear()
          const formattedDate = `${day}-${month}-${year}`

          return <Typography color='#000000'>{formattedDate}</Typography>
        },
        headerClass: 'header-spacing',
        cellStyle: {
          display: 'flex',
          alignItems: 'center',
          padding: '0 10px'
        }
      },
      {
        headerName: 'Actions',
        field: 'actions',
        width: 200,
        sortable: false,
        filter: false,
        cellRenderer: params => (
          <div className='flex items-center gap-1 h-full'>
            <IconButton size='small' onClick={() => handleEditClick(params.data.id)} className='hover:bg-blue-50'>
              <i className='ri-edit-line text-lg text-blue-500 hover:text-blue-600' />
            </IconButton>
            <IconButton size='small' onClick={() => handleViewClick(params.data.id)} className='hover:bg-yellow-50'>
              <i className='ri-eye-line text-lg text-yellow-500 hover:text-yellow-600' />
            </IconButton>
            <IconButton size='small' onClick={() => handleDeleteClick(params.data.id)} className='hover:bg-red-50'>
              <Trash2 className='w-5 h-5 text-red-500 hover:text-red-600' strokeWidth={1.5} />
            </IconButton>
          </div>
        ),
        headerClass: 'header-spacing',
        cellStyle: {
          display: 'flex',
          alignItems: 'center',
          padding: '0 10px'
        }
      }
    ],
    []
  )

  const handleFilterChange = useCallback(
    value => {
      setGlobalFilter(value)
      if (value) {
        const filtered = data.filter(
          item =>
            item.user_name.toLowerCase().includes(value.toLowerCase()) ||
            item.role_name.toLowerCase().includes(value.toLowerCase()) ||
            item.email.toLowerCase().includes(value.toLowerCase()) ||
            item.mobile.toLowerCase().includes(value.toLowerCase()) ||
            item.department.toLowerCase().includes(value.toLowerCase()) ||
            item.is_admin.toLowerCase().includes(value.toLowerCase()) ||
            item.reported_to.toLowerCase().includes(value.toLowerCase()) ||
            item.createdBy.toLowerCase().includes(value.toLowerCase()) ||
            item.status.toString().toLowerCase().includes(value.toLowerCase()) ||
            new Date(item.createdDate).toLocaleDateString().toLowerCase().includes(value.toLowerCase())
        )
        setFilteredData(filtered)
      } else {
        setFilteredData(data)
      }
    },
    [data]
  )

  if (loading) {
    return (
      <div className='flex justify-center items-center h-64'>
        <CircularProgress />
      </div>
    )
  }

  return (
    <>
      <Card className='flex flex-col'>
        <div className='flex flex-col'>
          <CardHeader title='User List' />
          <Divider />
        </div>

        <div>
          <div className='flex justify-between flex-col items-start sm:flex-row sm:items-center gap-y-4 p-5'>
            <DebouncedInput
              value={globalFilter}
              onChange={handleFilterChange}
              placeholder='Search user'
              className='max-sm:is-full'
            />
            <div className='flex items-center max-sm:flex-col gap-4 max-sm:is-full is-auto'>
              <Button
                color='secondary'
                variant='outlined'
                className='max-sm:is-full is-auto'
                startIcon={<i className='ri-upload-2-line' />}
              >
                Export
              </Button>
              <Button
                variant='contained'
                color='primary'
                className='max-sm:is-full'
                startIcon={<i className='ri-add-line' />}
                onClick={() => setCustomerUserOpen(true)}
              >
                Add User
              </Button>
            </div>
          </div>

          <div className='px-6'>
            <AgGridWrapper rowData={filteredData} columnDefs={columnDefs} />
          </div>
        </div>

        <UserAddDrawer
          open={customerUserOpen}
          handleClose={() => setCustomerUserOpen(false)}
          setData={setData}
          customerData={data}
          fetchTaxes={fetchTaxes}
        />
        <UserEditDrawer
          open={categoryEditUserOpen}
          handleClose={() => setCategoryEditUserOpen(false)}
          setData={setData}
          customerData={data}
          taxId={selectedRowId}
          refreshData={fetchTaxes}
        />
        <UserViewDrawer
          open={categoryViewUserOpen}
          handleClose={() => setCategoryViewUserOpen(false)}
          customerData={data}
          taxId={selectedRowId}
        />
        <Dialog open={openConfirm} onClose={() => setOpenConfirm(false)}>
          <DialogTitle>Confirm</DialogTitle>
          <DialogContent>Are you sure you want to delete this User?</DialogContent>
          <DialogActions>
            <Button onClick={() => setOpenConfirm(false)} color='inherit'>
              Cancel
            </Button>
            <Button onClick={handleDeleteConfirm} color='error' variant='contained' disabled={deleteLoading}>
              {deleteLoading ? <CircularProgress size={24} /> : 'Delete'}
            </Button>
          </DialogActions>
        </Dialog>
      </Card>
    </>
  )
}

export default UserListTable
