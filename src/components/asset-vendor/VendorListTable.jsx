'use client'

// React Imports
import { useEffect, useMemo, useState, useCallback } from 'react'

// Next Imports
import { useParams, useSearchParams } from 'next/navigation'

// MUI Imports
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
  Typography,
  Divider,
  IconButton,
  CircularProgress
} from '@mui/material'

// Third-party Imports
import { AgGridReact } from 'ag-grid-react'
import 'ag-grid-community/styles/ag-grid.css'
import 'ag-grid-community/styles/ag-theme-alpine.css'
import { ModuleRegistry, AllCommunityModule } from 'ag-grid-community'
import { Trash2 } from 'lucide-react'
import axios from 'axios'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

// Component Imports
import AssetViewVendorDrawer from './VendorViewDrawer'
import AssetEditVendorDrawer from './VendorEditDrawer'
import AssetAddVendorDrawer from './VendorAddDrawer'
import VendorEditDrawer from './VendorEditDrawer'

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

const VendorListTable = () => {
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

  const fetchData = useCallback(async () => {
    try {
      setLoading(true)
      const response = await axios.get('http://192.168.1.6:5000/api/vendor/all')

      if (response.data?.status === 200 && Array.isArray(response.data?.data)) {
        const mappedData = response.data.data.map(item => ({
          id: item._id,
          categoryName: item.vendor_name,
          parentCategory: item.vendor_code || 'None',
          email: item.email,
          contact_person_name: item.contact_person_name,
          contact_person_mobile: item.contact_person_mobile,
          address: item.address || '',
          city: item.city,
          state: item.state,
          pincode: item.pincode,
          country: item.country,
          status: item.status.toString(),
          createdBy: item.created_by?.user_name || 'Unknown',
          createdDate: item.created_date
        }))

        setData(mappedData)
        setFilteredData(mappedData)
      }
    } catch (error) {
      console.error('Error fetching data:', error)
      toast.error('Error fetching vendor data')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchData()
  }, [fetchData])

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
            <IconButton
              size='small'
              onClick={() => {
                setSelectedRow(params.data)
                setCategoryEditOpen(true)
              }}
            >
              <i className='ri-edit-line text-lg text-blue-500 hover:text-blue-600' />
            </IconButton>
            <IconButton
              size='small'
              onClick={() => {
                setSelectedRow(params.data)
                setCategoryViewOpen(true)
              }}
            >
              <i className='ri-eye-line text-lg text-yellow-500 hover:text-yellow-600' />
            </IconButton>
            <IconButton
              size='small'
              onClick={() => {
                setSelectedRow(params.data)
                setOpenConfirm(true)
              }}
            >
              <Trash2 className='w-5 h-5 text-red-500 hover:text-red-600' strokeWidth={1.5} />
            </IconButton>
          </div>
        ),
        headerClass: 'header-spacing'
      },
      {
        headerName: 'Vendor Name',
        field: 'categoryName',
        width: 200,
        filter: 'agTextColumnFilter',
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
        headerName: 'Vendor Code',
        field: 'parentCategory',
        width: 200,
        filter: 'agTextColumnFilter',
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
        headerName: 'Status',
        field: 'status',
        width: 150,
        filter: 'agSetColumnFilter',
        cellRenderer: params => (
          <Chip
            label={productStatusObj[params.data.status]?.title}
            variant='tonal'
            color={productStatusObj[params.data.status]?.color}
            size='small'
          />
        ),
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
        headerName: 'Created By',
        field: 'createdBy',
        width: 180,
        filter: 'agTextColumnFilter',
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
        headerName: 'Created Date',
        field: 'createdDate',
        width: 180,
        filter: 'agDateColumnFilter',
        valueFormatter: params => formatDate(params.value),
        headerClass: 'header-spacing',
        suppressMenu: true,
        cellStyle: {
          display: 'flex',
          alignItems: 'center',
          paddingLeft: '10px',
          height: '100%'
        }
      }
    ],
    []
  )

  const handleDeleteConfirm = useCallback(async () => {
    if (!selectedRow) return

    try {
      setDeleteLoading(true)
      const response = await axios.delete(`http://192.168.1.6:5000/api/vendor/${selectedRow.id}`)

      if (response.data?.status === 200) {
        setData(prev => prev.filter(item => item.id !== selectedRow.id))
        setFilteredData(prev => prev.filter(item => item.id !== selectedRow.id))
        toast.success(response.data.message)
      } else {
        toast.error(response.data?.message || 'Failed to delete vendor.')
      }
    } catch (error) {
      console.error('Error deleting vendor:', error)
      toast.error(error.response?.data?.message || 'An error occurred during deletion.')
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
            item.categoryName.toLowerCase().includes(value.toLowerCase()) ||
            item.parentCategory.toLowerCase().includes(value.toLowerCase()) ||
            item.createdBy.toLowerCase().includes(value.toLowerCase()) ||
            new Date(item.createdDate).toLocaleDateString().toLowerCase().includes(value.toLowerCase())
        )

        setFilteredData(filtered)
      } else {
        setFilteredData(data)
      }
    },
    [data]
  )

  const handleVendorUpdate = useCallback(updatedVendor => {
    const updatedItem = {
      id: updatedVendor.id,
      categoryName: updatedVendor.vendor_name,
      parentCategory: updatedVendor.vendor_code || 'None',
      email: updatedVendor.email,
      contact_person_name: updatedVendor.contact_person_name,
      contact_person_mobile: updatedVendor.contact_person_mobile,
      address: updatedVendor.address || '',
      city: updatedVendor.city,
      state: updatedVendor.state,
      pincode: updatedVendor.pincode,
      country: updatedVendor.country,
      status: updatedVendor.status?.toString?.() || 'false',
      createdBy: updatedVendor.createdBy || 'Unknown',
      createdDate: updatedVendor.created_date || new Date().toISOString()
    }

    setData(prev => prev.map(item => (item.id === updatedItem.id ? updatedItem : item)))
    setFilteredData(prev => prev.map(item => (item.id === updatedItem.id ? updatedItem : item)))
    toast.success('Vendor updated successfully.')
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
      <style jsx>{`
        .ag-theme-alpine .ag-filter {
          background-color: #fff;
          z-index: 1000;
        }
        .ag-theme-alpine .header-spacing {
          padding-left: 12px !important;
          padding-right: 12px !important;
        }
      `}</style>

      <Card className='flex flex-col'>
        <div className='flex flex-col'>
          <CardHeader title='Asset Vendor' />
          <Divider />
        </div>

        <div>
          <div className='flex justify-between flex-col sm:flex-row gap-y-4 p-5'>
            <DebouncedInput value={globalFilter} onChange={handleFilterChange} placeholder='Search vendor' />
            <div className='flex gap-4'>
              <Button variant='outlined' color='secondary' startIcon={<i className='ri-upload-2-line' />}>
                Export
              </Button>
              <Button
                variant='contained'
                onClick={() => setCustomerUserOpen(true)}
                startIcon={<i className='ri-add-line' />}
              >
                Add Vendor
              </Button>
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
                defaultColDef={{ filter: true, sortable: true, cellStyle: { padding: '0 10px' } }}
                floatingFilter
              />
            </div>
          </div>
        </div>

        <AssetAddVendorDrawer
          open={customerUserOpen}
          handleClose={() => setCustomerUserOpen(false)}
          setData={setData}
          customerData={data}
        />

        <VendorEditDrawer
          open={categoryEditOpen}
          handleClose={() => setCategoryEditOpen(false)}
          setData={handleVendorUpdate}
          vendorId={selectedRow?.id}
          vendorData={data}
        />

        <AssetViewVendorDrawer
          open={categoryViewOpen}
          handleClose={() => setCategoryViewOpen(false)}
          categoryData={selectedRow}
        />

        <Dialog open={openConfirm} onClose={() => setOpenConfirm(false)}>
          <DialogTitle>Confirm</DialogTitle>
          <DialogContent>Are you sure you want to delete this vendor?</DialogContent>
          <DialogActions>
            <Button onClick={() => setOpenConfirm(false)} color='inherit'>
              Cancel
            </Button>
            <Button onClick={handleDeleteConfirm} color='error' variant='contained' disabled={deleteLoading}>
              {deleteLoading ? <CircularProgress size={24} /> : 'Delete'}
            </Button>
          </DialogActions>
        </Dialog>

        <ToastContainer position='top-right' autoClose={3000} hideProgressBar />
      </Card>
    </>
  )
}

export default VendorListTable
