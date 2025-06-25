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

// Third-party Imports
import { AgGridReact } from 'ag-grid-react'
import 'ag-grid-community/styles/ag-grid.css'
import 'ag-grid-community/styles/ag-theme-alpine.css'
import { ModuleRegistry, AllCommunityModule } from 'ag-grid-community'
import { Trash2 } from 'lucide-react'
import { toast } from 'react-toastify'
import  axiosInstance  from '@/utils/axiosInstance'

// Component Imports
import ModalFilter from './ModalFilter'
import AssetAddModalDrawer from './ModalAddDrawer'
import AssetEditModalDrawer from './ModalEditDrawer'
import AssetViewModalDrawer from './ModalViewDrawer'

// Register AG Grid Community Modules
ModuleRegistry.registerModules([AllCommunityModule])

const productStatusObj = {
  Active: { title: 'Active', color: 'success' },
  Inactive: { title: 'Inactive', color: 'error' }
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

const ModalListTable = () => {
  const [data, setData] = useState([])
  const [filteredData, setFilteredData] = useState([])
  const [globalFilter, setGlobalFilter] = useState('')
  const [customerUserOpen, setCustomerUserOpen] = useState(false)
  const [categoryEditUserOpen, setCategoryEditUserOpen] = useState(false)
  const [categoryViewUserOpen, setCategoryViewUserOpen] = useState(false)
  const [openConfirm, setOpenConfirm] = useState(false)
  const [selectedRowId, setSelectedRowId] = useState(null)

  const { lang: locale } = useParams()
  const instance =axiosInstance()
  // Fetch data from API
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await instance.get('api/model/all')
        if (response.status === 200 && Array.isArray(response.data?.data)) {
          const mappedData = response.data.data.map(item => ({
            id: item._id,
            modelName: item.model_name || 'N/A',
            brandName: item.brand?.name || 'N/A',
            status: item.status, // Keep as boolean
            createdBy: item.created_by?.user_name || 'Unknown',
            createdDate: item.created_date || new Date().toISOString()
          }))
          setData(mappedData)
          setFilteredData(mappedData)
        } else {
          toast.error('Failed to fetch models')
        }
      } catch (error) {
        console.error('Error fetching models:', error)
        const errorMessage = error.response?.data?.message || error.message || 'Unknown error'
        if (error.response?.status === 401) {
          toast.error('Session expired. Please log in again.')
        } else {
          toast.error(`Failed to fetch models: ${errorMessage}`)
        }
      }
    }
    fetchData()
  }, [])

  const handleDeleteConfirm = useCallback(async () => {
    try {
      const response = await instance.delete(`api/model/${selectedRowId}`)
      if (response.status === 200 || response.status === 204) {
        setData(prevData => prevData.filter(item => item.id !== selectedRowId))
        setFilteredData(prevData => prevData.filter(item => item.id !== selectedRowId))
        toast.success('Model deleted successfully')
      } else {
        toast.error('Failed to delete model')
      }
    } catch (error) {
      console.error('Error deleting model:', error)
      const errorMessage = error.response?.data?.message || error.message || 'Unknown error'
      if (error.response?.status === 401) {
        toast.error('Session expired. Please log in again.')
      } else {
        toast.error(`Failed to delete model: ${errorMessage}`)
      }
    }
    setOpenConfirm(false)
    setSelectedRowId(null)
  }, [selectedRowId])

  const handleEditClick = useCallback((id) => {
    setSelectedRowId(id)
    setCategoryEditUserOpen(true)
  }, [])

  const handleViewClick = useCallback((id) => {
    setSelectedRowId(id)
    setCategoryViewUserOpen(true)
  }, [])

  const handleDeleteClick = useCallback((id) => {
    setSelectedRowId(id)
    setOpenConfirm(true)
  }, [])

  const columnDefs = useMemo(
    () => [
      {
        headerName: '',
        field: 'checkbox',
        checkboxSelection: true,
        headerCheckboxSelection: true,
        width: 60,
        maxWidth: 60,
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
            <IconButton
              size='small'
              onClick={() => handleEditClick(params.data.id)}
              className='hover:bg-blue-50'
            >
              <i className='ri-edit-line text-lg text-blue-500 hover:text-blue-600' />
            </IconButton>
            <IconButton
              size='small'
              onClick={() => handleViewClick(params.data.id)}
              className='hover:bg-yellow-50'
            >
              <i className='ri-eye-line text-lg text-yellow-500 hover:text-yellow-600' />
            </IconButton>
            <IconButton
              size='small'
              onClick={() => handleDeleteClick(params.data.id)}
              className='hover:bg-red-50'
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
      },
      {
        headerName: 'Model Name',
        field: 'modelName',
        width: 250,
        filter: 'agTextColumnFilter',
        filterParams: {
          filterOptions: ['contains', 'startsWith', 'endsWith'],
          suppressAndOrCondition: true
        },
        cellRenderer: params => (
          <div className='flex items-center gap-3'>
            <Typography className='font-medium' color="#000000">
              {params.data.modelName}
            </Typography>
          </div>
        ),
        headerClass: 'header-spacing',
        cellStyle: {
        display: 'flex',
        alignItems: 'center',
        padding: '0 10px'
      }
      },
      {
        headerName: 'Brand',
        field: 'brandName',
        width: 200,
        filter: 'agTextColumnFilter',
        filterParams: {
          filterOptions: ['contains', 'startsWith', 'endsWith'],
          suppressAndOrCondition: true
        },
        cellRenderer: params => (
          <Typography color="#000000">{params.data.brandName}</Typography>
        ),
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
          values: ['Active', 'Inactive'],
          suppressSelectAll: true
        },
        cellRenderer: params => (
          <Chip
            label={params.data.status ? productStatusObj?.Active?.title : productStatusObj?.Inactive?.title}
            variant='tonal'
            color={params.data.status ? productStatusObj?.Active?.color : productStatusObj?.Inactive?.color}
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
        headerName: 'Created Date',
        field: 'createdDate',
        width: 200,
        filter: 'agDateColumnFilter',
        filterParams: {
          comparator: (filterLocalDateAtMidnight, cellValue) => {
            const cellDate = new Date(cellValue)
            const filterDate = new Date(filterLocalDateAtMidnight)
            return cellDate.getTime() - filterDate.getTime()
          },
          browserDatePicker: true
        },
        cellRenderer: params => (
          <Typography color="#000000">
            {new Date(params.data.createdDate).toISOString().split('T')[0]}
          </Typography>
        ),
        headerClass: 'header-spacing',
        cellStyle: {
          display: 'flex',
          alignItems: 'center',
          padding: '0 10px'
        }
      },
      
    ],
    [] // Empty dependency array to prevent re-rendering
  )

  const handleFilterChange = useCallback(
    value => {
      setGlobalFilter(value)
      if (value) {
        const filtered = data.filter(
          item =>
            item.modelName.toLowerCase().includes(value.toLowerCase()) ||
            item.brandName.toLowerCase().includes(value.toLowerCase()) ||
            (item.status ? 'active' : 'inactive').toLowerCase().includes(value.toLowerCase()) ||
            new Date(item.createdDate).toISOString().split('T')[0].toLowerCase().includes(value.toLowerCase())
        )
        setFilteredData(filtered)
      } else {
        setFilteredData(data)
      }
    },
    [data]
  )

  return (
    <>
     
      <Card className='flex flex-col'>
        <div className='flex flex-col'>
          <CardHeader title='Asset Model' />
          {/* <ModalFilter setData={setFilteredData} productData={data} /> */}
          <Divider />
        </div>

        <div>
          <div className='flex justify-between flex-col items-start sm:flex-row sm:items-center gap-y-4 p-5'>
            <DebouncedInput
              value={globalFilter}
              onChange={handleFilterChange}
              placeholder='Search Model'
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
                onClick={() => setCustomerUserOpen(!customerUserOpen)}
              >
                Add Model
              </Button>
            </div>
          </div>

          <div className='px-6'>
            <div className='ag-theme-alpine w-full'>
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
                  cellStyle: { padding: '0 10px' },
                  filter: true
                }}
                floatingFilter={true}
              />
            </div>
          </div>
        </div>

        <AssetAddModalDrawer
          open={customerUserOpen}
          handleClose={() => setCustomerUserOpen(!customerUserOpen)}
          setData={setData}
          customerData={data}
        />
        <AssetEditModalDrawer
          open={categoryEditUserOpen}
          handleClose={() => setCategoryEditUserOpen(false)}
          setData={setData}
          customerData={data}
          categoryId={selectedRowId}
        />
        <AssetViewModalDrawer
          open={categoryViewUserOpen}
          handleClose={() => setCategoryViewUserOpen(false)}
          customerData={data}
          categoryId={selectedRowId}
        />
        <Dialog open={openConfirm} onClose={() => setOpenConfirm(false)}>
          <DialogTitle>Confirm</DialogTitle>
          <DialogContent>Are you sure you want to delete?</DialogContent>
          <DialogActions>
            <Button onClick={() => setOpenConfirm(false)} color='inherit'>
              Cancel
            </Button>
            <Button onClick={handleDeleteConfirm} color='error' variant='contained'>
              Delete
            </Button>
          </DialogActions>
        </Dialog>
      </Card>
    </>
  )
}

export default ModalListTable
