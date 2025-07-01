'use client'

import { useEffect, useMemo, useState, useCallback } from 'react'

import { useParams } from 'next/navigation'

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
import { AgGridReact } from 'ag-grid-react'
import 'ag-grid-community/styles/ag-grid.css'
import 'ag-grid-community/styles/ag-theme-alpine.css'
import { ModuleRegistry, AllCommunityModule } from 'ag-grid-community'
import { Trash2 } from 'lucide-react'
import { toast } from 'react-toastify'

import { format } from 'date-fns'

import axiosInstance from '@/utils/axiosinstance'

import AgGridWrapper from '../agGrid/AgGridWrapper'
import RoleAddDrawer from './assetAddRoleDrawer'
import RoleViewDrawer from './roleViewDrawer'
import RoleEditDrawer from './roleEditDrawer'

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

// Custom No Rows Overlay Component
const NoRowsOverlay = () => (
  <div className='flex justify-center items-center h-64'>
    <Typography color='#000000'>No conditions found</Typography>
  </div>
)

const RoleListTable = () => {
  const [data, setData] = useState([])
  const [filteredData, setFilteredData] = useState([])
  const [globalFilter, setGlobalFilter] = useState('')
  const [categoryEditOpen, setCategoryEditOpen] = useState(false)
  const [categoryViewOpen, setCategoryViewOpen] = useState(false)
  const [categoryAddOpen, setCategoryAddOpen] = useState(false)
  const [openConfirm, setOpenConfirm] = useState(false)
  const [loading, setLoading] = useState(false)
  const [deleteLoading, setDeleteLoading] = useState(false)
  const [selectedRow, setSelectedRow] = useState(null)
  const { lang: locale } = useParams()

  //const instance = axiosInstance()

  // const fetchData = useCallback(
  //  , [])

  const fetchData = async () => {
    try {
      setLoading(true)
      const response = await axiosInstance.get('role/all')

      if (response.status === 200 && Array.isArray(response.data?.data)) {
        const mappedData = response.data.data.map(item => ({
          id: item._id || item.id || 'N/A',
          roleName: item.role_name || 'N/A',
          status: item.status === true || item.status === 'true',
          createdBy: item.created_by?.user_name || 'Unknown',
          createdDate: item.created_date || new Date().toISOString(),
          updatedDate: item.updated_date || item.created_date || new Date().toISOString()
        }))

        setData(mappedData)
        setFilteredData(mappedData)
      } else {
        toast.error('Invalid API response: Expected status 200 and array data')
      }
    } catch (error) {
      console.error('Error fetching data:', error)
      const errorMessage = error.response?.data?.message || error.message || 'Unknown error'

      if (error.response?.status === 401) {
        toast.error('Session expired. Please log in again.')
      } else {
        toast.error(`Failed to fetch conditions: ${errorMessage}`)
      }
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  const columnDefs = useMemo(
    () => [
      {
        headerName: 'Role Name',
        field: 'roleName',
        width: 200,
        filter: 'agTextColumnFilter',
        filterParams: {
          filterOptions: ['contains', 'startsWith', 'endsWith'],
          suppressAndOrCondition: true
        },
        cellRenderer: params => <Typography>{params.data.roleName}</Typography>,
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
        headerName: 'Created By',
        field: 'createdBy',
        width: 200,
        filter: 'agTextColumnFilter',
        headerClass: 'header-spacing',
        cellStyle: {
          display: 'flex',
          alignItems: 'center',
          padding: '0 10px'
        }
      },
      {
        headerName: 'Created Date',
        field: 'createdDate',
        width: 200,
        valueFormatter: params => {
          const date = new Date(params.value)

          return `${String(date.getDate()).padStart(2, '0')}-${String(date.getMonth() + 1).padStart(2, '0')}-${date.getFullYear()}`
        },
        cellStyle: { display: 'flex', alignItems: 'center', padding: '0 ingale' }
      },

      {
        headerName: 'Updated Date',
        field: 'updatedDate',
        width: 200,
        valueFormatter: params => {
          const date = new Date(params.value)

          return `${String(date.getDate()).padStart(2, '0')}-${String(date.getMonth() + 1).padStart(2, '0')}-${date.getFullYear()}`
        },
        cellStyle: { display: 'flex', alignItems: 'center', padding: '0 ingale' }
      },
      {
        headerName: 'Actions',
        field: 'actions',
        width: 200,
        sortable: false,
        filter: false,
        cellRenderer: params => (
          <div className='flex items-center gap-1 h-full'>
            <IconButton
              size='small'
              onClick={() => {
                setSelectedRow(params.data)
                setCategoryEditOpen(true)
              }}
              className='hover:bg-blue-50'
              aria-label='Edit condition'
            >
              <i className='ri-edit-line text-lg text-blue-500 hover:text-blue-600' />
            </IconButton>
            <IconButton
              size='small'
              onClick={() => {
                setSelectedRow(params.data)
                setCategoryViewOpen(true)
              }}
              className='hover:bg-yellow-50'
              aria-label='View condition'
            >
              <i className='ri-eye-line text-lg text-yellow-500 hover:text-yellow-600' />
            </IconButton>
            <IconButton
              size='small'
              onClick={() => {
                setSelectedRow(params.data)
                setOpenConfirm(true)
              }}
              className='hover:bg-red-50'
              aria-label='Delete condition'
            >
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

  const handleDeleteConfirm = useCallback(async () => {
    if (!selectedRow) return

    try {
      setDeleteLoading(true)
      const response = await axiosInstance.delete(`role/${selectedRow.id}`)

      if (response.status === 200) {
        fetchData()
        toast.success(response.data.message)
      } else {
        toast.error(response.data.message)
      }
    } catch (error) {
      console.error('Error deleting role:', error)
      const errorMessage = error.response?.data?.message || error.message || 'Unknown error'

      if (error.response?.status === 401) {
        toast.error('Session expired. Please log in again.')
      } else {
        toast.error(`Failed to delete role: ${errorMessage}`)
      }
    } finally {
      setOpenConfirm(false)
      setSelectedRow(null)
      setDeleteLoading(false)
    }
  }, [selectedRow])

  const handleFilterChange = useCallback(
    value => {
      setGlobalFilter(value)

      if (value) {
        const filtered = data.filter(
          item =>
            (item.roleName || '').toLowerCase().includes(value.toLowerCase()) ||
            (item.createdBy || '').toLowerCase().includes(value.toLowerCase()) ||
            format(new Date(item.createdDate), 'MM/dd/yyyy').toLowerCase().includes(value.toLowerCase()) ||
            format(new Date(item.updatedDate), 'MM/dd/yyyy').toLowerCase().includes(value.toLowerCase())
        )

        setFilteredData(filtered)
      } else {
        setFilteredData(data)
      }
    },
    [data]
  )

  const handleCategoryUpdate = useCallback(updatedCondition => {
    const updatedItem = {
      id: updatedCondition._id || updatedCondition.id,
      roleName: updatedCondition.roleName ,
      status: updatedCondition.status === true || updatedCondition.status === 'true',
      createdBy: updatedCondition.created_by?.user_name || 'Unknown',
      createdDate: updatedCondition.created_date || new Date().toISOString(),
      updatedDate: updatedCondition.updated_date || updatedCondition.created_date || new Date().toISOString()
    }

    setData(prevData => {
      const exists = prevData.some(item => item.id === updatedItem.id)

      return exists
        ? prevData.map(item => (item.id === updatedItem.id ? updatedItem : item))
        : [...prevData, updatedItem]
    })
    setFilteredData(prevData => {
      const exists = prevData.some(item => item.id === updatedItem.id)

      return exists
        ? prevData.map(item => (item.id === updatedItem.id ? updatedItem : item))
        : [...prevData, updatedItem]
    })
  }, [])

  return (
    <>
      <Card className='flex flex-col'>
        <div className='flex flex-col'>
          <CardHeader title='Asset role' />

          <Divider />
        </div>

        <div>
          <div className='flex justify-between flex-col items-start sm:flex-row sm:items-center gap-y-4 p-5'>
            <DebouncedInput
              value={globalFilter}
              onChange={handleFilterChange}
              placeholder='Search role'
              className='max-sm:is-full'
            />
            <div className='flex items-center max-sm:flex-col gap-4 max-sm:is-full is-auto'>
              <Button
                color='secondary'
                variant='outlined'
                className='max-sm:is-full is-auto'
                startIcon={<i className='ri-upload-2-line' />}
                disabled
              >
                Export
              </Button>
              <Button
                variant='contained'
                color='primary'
                className='max-sm:is-full'
                startIcon={<i className='ri-add-line' />}
                onClick={() => {
                  setSelectedRow(null)
                  setCategoryAddOpen(true)
                }}
              >
                Add role
              </Button>
            </div>
          </div>

          <div className='px-6'>
            <AgGridWrapper rowData={filteredData} columnDefs={columnDefs} />
          </div>
        </div>

        <RoleEditDrawer
          open={categoryEditOpen}
          handleClose={() => setCategoryEditOpen(false)}
          setData={handleCategoryUpdate}
          customerData={data}
          categoryId={selectedRow?.id}
          refreshData={fetchData}
        />
       <RoleViewDrawer
  open={categoryViewOpen}
  handleClose={() => setCategoryViewOpen(false)}
  roleId={selectedRow?.id}  
/>
        <RoleAddDrawer
          open={categoryAddOpen}
          handleClose={() => setCategoryAddOpen(false)}
          setData={handleCategoryUpdate}
          refreshData={fetchData}
        />
        <Dialog
          open={openConfirm}
          onClose={() => setOpenConfirm(false)}
          aria-labelledby='confirm-dialog-title'
          aria-describedby='confirm-dialog-description'
        >
          <DialogTitle id='confirm-dialog-title'>Confirm</DialogTitle>
          <DialogContent id='confirm-dialog-description'>Are you sure you want to delete this Role?</DialogContent>
          <DialogActions>
            <Button onClick={() => setOpenConfirm(false)} color='inherit'>
              Cancel
            </Button>
            <Button
              onClick={handleDeleteConfirm}
              color='error'
              variant='contained'
              disabled={deleteLoading}
              aria-label='Delete condition'
            >
              {deleteLoading ? <CircularProgress size={24} /> : 'Delete'}
            </Button>
          </DialogActions>
        </Dialog>
      </Card>
    </>
  )
}

export default RoleListTable
