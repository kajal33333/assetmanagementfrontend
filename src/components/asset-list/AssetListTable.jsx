'use client'

// React Imports
import { useEffect, useMemo, useState, useRef, useCallback } from 'react'

// Next Imports
import { useParams, useRouter } from 'next/navigation'

// MUI Imports
import Card from '@mui/material/Card'
import CardHeader from '@mui/material/CardHeader'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import Checkbox from '@mui/material/Checkbox'
import Divider from '@mui/material/Divider'
import IconButton from '@mui/material/IconButton'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import { Dialog, DialogActions, DialogContent, DialogTitle } from '@mui/material'

// Third-party Imports
import classnames from 'classnames'
import { AgGridReact } from 'ag-grid-react'
import 'ag-grid-community/styles/ag-grid.css'
import 'ag-grid-community/styles/ag-theme-material.css'
import { ModuleRegistry, AllCommunityModule } from 'ag-grid-community'
import { Trash2 } from 'lucide-react'
import axios from 'axios'
import axiosInstance from '@/utils/axiosinstance'

// Component Imports
import AssetFilter from './AssetFilter'

// Style Imports
import tableStyles from '@core/styles/table.module.css'
import AgGridWrapper from '../agGrid/AgGridWrapper'

// Register AG Grid Community Modules to fix error #272
ModuleRegistry.registerModules([AllCommunityModule])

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
  }, [value, debounce, onChange])

  return <TextField {...props} value={value} onChange={e => setValue(e.target.value)} size='small' />
}

const AssetListTable = () => {
  // States
  const [rowData, setRowData] = useState([])
  const [filteredData, setFilteredData] = useState([])
  const [globalFilter, setGlobalFilter] = useState('')
  const [openConfirm, setOpenConfirm] = useState(false)
  const [selectedAsset, setSelectedAsset] = useState(null)

  const [rowSelectionModel, setRowSelectionModel] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Router initialization
  const router = useRouter()
  const { lang: locale } = useParams()

  // Ref for Ag-Grid
  const gridRef = useRef(null)

  // Fetch asset data
  useEffect(() => {
    const fetchAssets = async () => {
      try {
        setLoading(true)
        const response = await axiosInstance.get('asset/all')

        if (response.data && response.data.status === 200) {
          const formattedData = response.data.data.map(asset => ({
            id: asset._id,
            assetcode: asset.asset_code,
            assetname: asset.asset_name,
            location: asset.location?.location || 'N/A',
            category: asset.category?.category_name || 'N/A',
            status: asset.status?.status || 'N/A',
            brand: asset.brand?.name || 'N/A',
            model: asset.model?.model_name || 'N/A',
            image: asset.file_attached ? `${asset.file_attached}` : null,
            CreatedDate: new Date(asset.created_date).toLocaleDateString()
          }))

          console.log('Formatted Data:', formattedData)
          setRowData(formattedData)
          setFilteredData(formattedData)
        } else {
          throw new Error('Failed to fetch assets')
        }
      } catch (err) {
        console.error('Error fetching assets:', err)
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchAssets()
  }, [])

  // Column Definitions for Ag-Grid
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
        headerName: 'Asset Photo',
        field: 'assetphoto',
        cellRenderer: params =>
          params.data.image ? (
            <div style={{ display: 'flex', alignItems: 'center', height: '100%' }}>
              <img
                src={params.data.image}
                alt='Asset'
                style={{
                  height: '40px',
                  width: '50px',
                  objectFit: 'cover',
                  borderRadius: '4px'
                }}
                onError={e => {
                  e.target.onerror = null
                  e.target.src = '/images/placeholder.png'
                  e.target.style.objectFit = 'contain'
                  e.target.style.padding = '8px'
                }}
              />
            </div>
          ) : (
            <Typography variant='caption' color='text.secondary'>
              No Photo
            </Typography>
          ),
        width: 100,
        filter: false,
        sortable: false
      },
      {
        headerName: 'Asset Code',
        field: 'assetcode',
        sortable: true,
        cellStyle: { display: 'flex', alignItems: 'center' },
        cellRenderer: params => (
          <Typography
            sx={{
              color: 'primary.main',
              textDecoration: 'underline',
              cursor: 'pointer',
              '&:hover': {
                color: 'primary.dark'
              }
            }}
            onClick={() => router.push(`/${locale}/asset-managements/view-asset/${params.data.id}`)}
          >
            {params.value || 'N/A'}
          </Typography>
        ),
        filter: 'agTextColumnFilter'
      },
      {
        headerName: 'Asset Name',
        field: 'assetname',
        cellStyle: { display: 'flex', alignItems: 'center' },
        cellRenderer: params => (
          <div className='flex items-center gap-3 h-full'>
            <div className='flex flex-col justify-center'>
              <Typography className='font-medium' color='text.primary'>
                {params.value}
              </Typography>
            </div>
          </div>
        ),
        filter: 'agTextColumnFilter'
      },
      {
        headerName: 'Location',
        field: 'location',
        valueGetter: params => params.data.location || 'N/A',
        filter: 'agTextColumnFilter',
        cellStyle: { display: 'flex', alignItems: 'center' }
      },
      {
        headerName: 'Category',
        field: 'category',
        valueGetter: params => params.data.category || 'N/A',
        filter: 'agTextColumnFilter',
        cellStyle: { display: 'flex', alignItems: 'center' }
      },
      {
        headerName: 'Status',
        field: 'status',
        cellStyle: { display: 'flex', alignItems: 'center' },
        cellRenderer: params => (
          <Chip
            label={params.value || 'N/A'}
            variant='tonal'
            color={params.value === 'delivered' ? 'success' : params.value === 'Inactive' ? 'error' : 'warning'}
            size='small'
          />
        ),
        filter: 'agTextColumnFilter'
      },
      {
        headerName: 'Brand',
        field: 'brand',
        valueGetter: params => params.data.brand || 'N/A',
        filter: 'agTextColumnFilter',
        cellStyle: { display: 'flex', alignItems: 'center' }
      },
      {
        headerName: 'Model',
        field: 'model',
        valueGetter: params => params.data.model || 'N/A',
        filter: 'agTextColumnFilter',
        cellStyle: { display: 'flex', alignItems: 'center' }
      },
      {
        headerName: 'Created Date',
        field: 'CreatedDate',
        valueGetter: params => params.data.CreatedDate || 'N/A',
        filter: 'agTextColumnFilter',
        cellStyle: { display: 'flex', alignItems: 'center' }
      },
      {
        headerName: 'Actions',
        field: 'actions',
        sortable: false,
        filter: false,
        cellStyle: { display: 'flex', alignItems: 'center' },
        cellRenderer: params => (
          <div className='flex items-center gap-1 h-full'>
            <IconButton
              size='small'
              onClick={() => router.push(`/${locale}/asset-managements/edit-asset/${params.data.id}`)}
              className='hover:bg-blue-50'
            >
              <i className='ri-edit-line text-lg text-blue-500 hover:text-blue-600' />
            </IconButton>
            <IconButton
              size='small'
              onClick={() => router.push(`/${locale}/asset-managements/view-asset/${params.data.id}`)}
              className='hover:bg-yellow-50'
            >
              <i className='ri-eye-line text-lg text-yellow-500 hover:text-yellow-600' />
            </IconButton>
            <IconButton
              size='small'
              onClick={() => {
                setSelectedAsset(params.data)
                setOpenConfirm(true)
              }}
              className='hover:bg-red-50'
            >
              <Trash2 className='w-5 h-5 text-red-500 hover:text-red-600' strokeWidth={1.5} />
            </IconButton>
          </div>
        ),
        maxWidth: 150
      }
    ],
    [locale, router]
  )

  // Default Column Settings
  const defaultColDef = useMemo(
    () => ({
      sortable: true,
      filter: true,
      resizable: true,
      suppressMenu: false,
      cellStyle: { display: 'flex', alignItems: 'center' }
    }),
    []
  )

  //filter
  const handleFilterChange = useCallback(
    value => {
      setGlobalFilter(value)

      if (value) {
        const filtered = rowData.filter(
          item =>
            item.assetname.toLowerCase().includes(value.toLowerCase()) ||
            item.assetcode.toLowerCase().includes(value.toLowerCase()) ||
            item.location.toLowerCase().includes(value.toLowerCase()) ||
            item.category.toLowerCase().includes(value.toLowerCase()) ||
            item.status.toLowerCase().includes(value.toLowerCase()) ||
            item.brand.toLowerCase().includes(value.toLowerCase()) ||
            item.model.toLowerCase().includes(value.toLowerCase()) ||
            item.CreatedDate.toLowerCase().includes(value.toLowerCase())
        )

        setFilteredData(filtered)
      } else {
        setFilteredData(rowData)
      }
    },
    [rowData]
  )
  // Handle delete confirmation
  const handleDeleteConfirm = async () => {
    try {
      await axiosInstance.delete(`asset/${selectedAsset.id}`)
      setRowData(prevData => prevData.filter(asset => asset.id !== selectedAsset.id))
      setFilteredData(prevData => prevData.filter(asset => asset.id !== selectedAsset.id))
      setOpenConfirm(false)
    } catch (err) {
      console.error('Error deleting asset:', err)
    }
  }

  // Pagination Settings
  const paginationPageSize = 10

  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: paginationPageSize
  })

  if (loading) {
    return (
      <Card className='flex-flex-col'>
        <div className='flex items-center justify-center p-10'>
          <Typography variant='body1'>Loading assets...</Typography>
        </div>
      </Card>
    )
  }

  if (error) {
    return (
      <Card className='flex-flex-col'>
        <div className='flex items-center justify-center p-10'>
          <Typography variant='body1' color='error'>
            Error loading assets: {error}
          </Typography>
        </div>
      </Card>
    )
  }

  return (
    <>
      <Card className='flex-flex-col'>
        <div className='flex flex-col'>
          <AssetFilter setData={setFilteredData} productData={rowData} />
          <Divider />
        </div>
        <div className='flex flex-col p-5 gap-4'>
          <div className='flex justify-between flex-col items-start sm:flex-row sm:items-center gap-y-4'>
            <DebouncedInput
              value={globalFilter}
              onChange={handleFilterChange}
              placeholder='Search Asset'
              className='max-sm:w-full'
            />
            <div className='flex items-center max-sm:flex-col gap-4 max-sm:w-full'>
              <Button
                color='secondary'
                variant='outlined'
                className='max-sm:w-full'
                startIcon={<i className='ri-upload-2-line' />}
                onClick={() => gridRef.current.api.exportDataAsCsv()}
              >
                Export
              </Button>
              <Button
                variant='contained'
                color='primary'
                className='max-sm:w-full'
                startIcon={<i className='ri-add-line' />}
                onClick={() => router.push(`/${locale}/asset-managements/add-asset`)}
              >
                Add Asset
              </Button>
            </div>
          </div>
         <div className='px-6'>
          <AgGridWrapper rowData={filteredData} columnDefs={columnDefs} />
        </div>
        </div>

        {/* Delete Confirmation Dialog */}
        <Dialog open={openConfirm} onClose={() => setOpenConfirm(false)}>
          <DialogTitle>Confirm</DialogTitle>
          <DialogContent>Are you sure you want to delete this asset?</DialogContent>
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

export default AssetListTable
