'use client'

// React Imports
import { useEffect, useMemo, useState, useCallback, useRef } from 'react'

// Next Imports
import { useParams, useRouter } from 'next/navigation'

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
import CircularProgress from '@mui/material/CircularProgress'
import Divider from '@mui/material/Divider'
import IconButton from '@mui/material/IconButton'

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

const TransferUsertTable = () => {
  const router = useRouter()
  const gridRef = useRef(null)

  const [data, setData] = useState([])
  const [filteredData, setFilteredData] = useState([])
  const [globalFilter, setGlobalFilter] = useState('')
  const [loading, setLoading] = useState(false)
  const [openConfirm, setOpenConfirm] = useState(false)
  const [deleteLoading, setDeleteLoading] = useState(false)
  const [selectedRowId, setSelectedRowId] = useState(null)
  const [selectedRows, setSelectedRows] = useState([])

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
          role_id: item.role?._id || 'N/A',
          email: item.email || 'N/A',
          mobile: item.mobile || 'N/A',
          is_admin: item.is_admin ? 'Yes' : 'No',
          reported_to: item.reported_to?.user_name || 'N/A',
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
  }, [fetchTaxes])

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
        toast.success('User deleted successfully')
      } else {
        toast.error('Failed to delete user')
      }
    } catch (error) {
      toast.error(error.message)
    } finally {
      setOpenConfirm(false)
      setSelectedRowId(null)
      setDeleteLoading(false)
    }
  }, [selectedRowId])

  const onSelectionChanged = useCallback(() => {
    const selectedNodes = gridRef.current?.api?.getSelectedNodes() || []
    const selectedData = selectedNodes.map(node => node.data)
    setSelectedRows(selectedData)
    console.log('Selected rows:', selectedData)
  }, [])

  const columnDefs = useMemo(
    () => [
      {
        headerName: '',
        field: 'select',
        checkboxSelection: true,
        headerCheckboxSelection: true,
        maxWidth: 60,
        sortable: false,
        filter: false,
        cellStyle: { display: 'flex', alignItems: 'center' }
      },
      {
        headerName: 'User Name',
        field: 'user_name',
        width: 200,
        filter: 'agTextColumnFilter',
        cellRenderer: params => params.data.user_name,
        cellStyle: { padding: '0 10px', fontSize: '0.875rem', color: '#000' }
      },
      {
        headerName: 'Role',
        field: 'role_name',
        width: 200,
        filter: 'agTextColumnFilter',
        cellRenderer: params => params.data.role_name,
        cellStyle: { padding: '0 10px', fontSize: '0.875rem', color: '#000' }
      },
      {
        headerName: 'Email',
        field: 'email',
        width: 200,
        filter: 'agTextColumnFilter',
        cellRenderer: params => params.data.email,
        cellStyle: { padding: '0 10px', fontSize: '0.875rem', color: '#000' }
      },
      {
        headerName: 'Mobile',
        field: 'mobile',
        width: 250,
        filter: 'agTextColumnFilter',
        cellRenderer: params => params.data.mobile,
        cellStyle: { padding: '0 10px', fontSize: '0.875rem', color: '#000' }
      },
      {
        headerName: 'Department',
        field: 'department',
        width: 200,
        filter: 'agTextColumnFilter',
        cellRenderer: params => params.data.department,
        cellStyle: { padding: '0 10px', fontSize: '0.875rem', color: '#000' }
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
        cellStyle: { padding: '0 10px' }
      },
      {
        headerName: 'Admin',
        field: 'is_admin',
        width: 200,
        filter: 'agTextColumnFilter',
        cellRenderer: params => params.data.is_admin,
        cellStyle: { padding: '0 10px', fontSize: '0.875rem', color: '#000' }
      },
      {
        headerName: 'Created By',
        field: 'createdBy',
        width: 200,
        filter: 'agTextColumnFilter',
        cellStyle: { padding: '0 10px', fontSize: '0.875rem', color: '#000' }
      },
      {
        headerName: 'Created Date',
        field: 'createdDate',
        width: 200,
        valueFormatter: params => formatDate(params.value),
        cellStyle: { padding: '0 10px', fontSize: '0.875rem', color: '#000' }
      },
      {
        headerName: 'Actions',
        field: 'actions',
        width: 200,
        sortable: false,
        filter: false,
        cellRenderer: params => (
          <IconButton size='small' onClick={() => handleDeleteClick(params.data.id)} className='hover:bg-red-50'>
            <Trash2 className='w-5 h-5 text-red-500 hover:text-red-600' strokeWidth={1.5} />
          </IconButton>
        ),
        cellStyle: { padding: '0 10px' }
      }
    ],
    [handleDeleteClick]
  )

  const handleFilterChange = useCallback(
    value => {
      setGlobalFilter(value)
      if (value) {
        const filtered = data.filter(item =>
          Object.values(item).some(val => String(val).toLowerCase().includes(value.toLowerCase()))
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
    <Card className='flex flex-col'>
      <CardHeader title='Transfer user' />
      <Divider />
      <div className='flex justify-between items-center p-5'>
        <DebouncedInput value={globalFilter} onChange={handleFilterChange} placeholder='Search user' />
        
      </div>
      <div className='px-6'>
        <AgGridWrapper
          rowData={filteredData}
          columnDefs={columnDefs}
          onSelectionChanged={onSelectionChanged}
          gridRef={gridRef}
          rowSelection='multiple'
        />
      </div>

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
  )
}

export default TransferUsertTable
