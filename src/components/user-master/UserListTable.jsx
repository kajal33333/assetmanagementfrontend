
'use client'

// React Imports
import { useEffect, useMemo, useState, useCallback } from 'react'

// Next Imports
import { useParams,useRouter } from 'next/navigation'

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
import UserViewDrawer from './userViewDrawer'


// Register AG Grid Community Modules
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

const UserListTable = () => {
  const router = useRouter()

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
        const mappedData = response.data.data.map(item => {
           const createdDate = item.created_date || null
           return { 
          id: item._id,
          user_name: item.user_name || 'N/A',
          role_name: item.role?.role_name || 'N/A',
          role_id: item.role?._id || 'N/A',
          email: item.email || 'N/A',
          mobile: item.mobile || 'N/A',
          is_admin: item.is_admin ? 'Yes' : 'No',
          reported_to: item.reported_to?.user_name || 'N/A',

          // reported_to: item.reported_to || 'N/A',
          department: item.department?.department || 'N/A',
          status: item.status,
          createdBy: item.created_by?.user_name || 'Unknown',
          createdDate: createdDate ? formatDate(createdDate) : '',
          }
        })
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

 const handlePermissionClick = useCallback((userId, roleId) => {
  router.push(`/role-permissions?user=${userId}&role=${roleId}`)
}, [router])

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
      if (response.data.status === 200 || response.status === 204) {
        setData(prevData => prevData.filter(item => item.id !== selectedRowId))
        setFilteredData(prevData => prevData.filter(item => item.id !== selectedRowId))
        toast.success(response.data.message,'User deleted successfully')
      } else {
        toast.error( response.data.message,'Failed to delete user')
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
        cellRenderer: params =>

            params.data.user_name,

        headerClass: 'header-spacing',
        cellStyle: { display: 'flex', alignItems: 'center',  padding: '0 10px',
          fontSize: '0.875rem',
          color: '#000000' }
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
        cellRenderer: params => params.data.role_name,

        headerClass: 'header-spacing',
        cellStyle: { display: 'flex', alignItems: 'center',  padding: '0 10px',
          fontSize: '0.875rem',
          color: '#000000' }
      },
      {
        headerName: 'Email',
        field: 'email',
        width: 200,
        filter: 'agTextColumnFilter',
        cellRenderer: params =>
          params.data.email,

        headerClass: 'header-spacing',
        cellStyle: { display: 'flex', alignItems: 'center',  padding: '0 10px',
          fontSize: '0.875rem',
          color: '#000000' }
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
        cellRenderer: params => params.data.mobile,
        headerClass: 'header-spacing',
        cellStyle: { display: 'flex', alignItems: 'center',  padding: '0 10px',
          fontSize: '0.875rem',
          color: '#000000' }
      },
      {
        headerName: 'Department',
        field: 'department',
        width: 200,
        filter: 'agTextColumnFilter',
        cellRenderer: params =>params.data.department,
        headerClass: 'header-spacing',
       cellStyle: { display: 'flex', alignItems: 'center',  padding: '0 10px',
          fontSize: '0.875rem',
          color: '#000000' }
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
        cellRenderer: params => params.data.is_admin,
        headerClass: 'header-spacing',
        cellStyle: { display: 'flex', alignItems: 'center',  padding: '0 10px',
          fontSize: '0.875rem',
          color: '#000000' }
      },

      {
        headerName: 'Created By',
        field: 'createdBy',
        width: 200,
        filter: 'agTextColumnFilter',
        headerClass: 'header-spacing',
        cellStyle: { display: 'flex', alignItems: 'center',  padding: '0 10px',
          fontSize: '0.875rem',
          color: '#000000' }
      },
      { 
      headerName: 'Created Date', 
      field: 'createdDate', 
      width: 200,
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
              item.role_id.toLowerCase().includes(value.toLowerCase()) ||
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
            <AgGridWrapper rowData={filteredData} columnDefs={columnDefs} domLayout='autoHeight'/>
          </div>
        </div>


        <UserAddDrawer
  open={customerUserOpen}
  handleClose={() => setCustomerUserOpen(false)}
  setData={setData}
  setFilteredData={setFilteredData}
  customerData={data}
  refreshData={fetchTaxes}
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
