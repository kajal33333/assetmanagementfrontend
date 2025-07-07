'use client'

import { useEffect, useMemo, useState, useCallback, useRef } from 'react'
import { useParams } from 'next/navigation'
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
import { AgGridReact } from 'ag-grid-react'
import 'ag-grid-community/styles/ag-grid.css'
import 'ag-grid-community/styles/ag-theme-alpine.css'
import { ModuleRegistry, AllCommunityModule } from 'ag-grid-community'
import { Trash2 } from 'lucide-react'
import { toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import axiosInstance from '@/utils/axiosinstance'

import AgGridWrapper from '../agGrid/AgGridWrapper'
import PaginationComponent from '../pagination/pagination'
import ConfigAddDrawer from './ConfigAddDrawer'
import ConfigEditDrawer from './ConfigEditDrawer'
import ConfigViewDrawer from './ConfigViewDrawer'
// import ConfigAddDrawer from './ConfigAddDwawer'
// import ConfigEditDrawer from './ConfigEditDrawet'
// import ConfigViewDrawer from './ConfigViewDrawer'

ModuleRegistry.registerModules([AllCommunityModule])

const productStatusObj = {
  true: { title: 'Active', color: 'success' },
  false: { title: 'Inactive', color: 'error' },
  null: { title: 'N/A', color: 'default' }
}

const formatDate = isoString => {
  if (!isoString) return 'N/A'
  try {
    return new Date(isoString).toLocaleDateString('en-GB', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    }).split('/').join('-')
  } catch (e) {
    console.error('Error formatting date:', e)
    return 'Invalid Date'
  }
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

const ConfigListTable = () => {
  const defaultPageSize = parseInt(localStorage.getItem('vendorPageSize')) || 10
  const { lang: locale } = useParams()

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
  const [pagination, setPagination] = useState({
    totalItems: 0,
    totalPages: 1,
    currentPage: 1,
    pageSize: defaultPageSize
  })
  const isInitialFetch = useRef(true)

  const fetchData = useCallback(async (page = 1, pageSize = pagination.pageSize) => {
    try {
      setLoading(true)
      const response = await axiosInstance.get('/config/all', {
        params: { page, pageSize }
      })

      if (response.data?.status === 200 && Array.isArray(response.data?.data)) {
        const mappedData = response.data.data.map(item => ({

          id: item._id,
          auditCode: item.audit_code,
          auditName: item.audit_name,
          auditType: item.audit_type,
          auditFields: Array.isArray(item.audit_field) ? item.audit_field.join(', ') : 'N/A',
          startDate: formatDate(item.audit_startdate),
          endDate: formatDate(item.audit_enddate),
          categoryName: item.category?.category_name || 'N/A',
          departmentName: item.dept?.department || 'N/A',
          status: item?.status,
          condition: item.condition?.condition || 'N/A',
          location: item.location?.location || 'N/A',
          assignedTo: item.assigned_to?.map(user => user.user_name).join(', ') || 'N/A',
          createdDate: formatDate(item.created_date),
          updatedDate: formatDate(item.updated_date),
          formattedCreatedDate: formatDate(item.created_date)
        }))
      console.log('Fetched data:', mappedData)
        setData(mappedData)
        setFilteredData(mappedData)

        if (response.data.pagination && isInitialFetch.current) {
          setPagination(prev => ({
            ...prev,
            totalItems: response.data.pagination.totalItems || 0,
            totalPages: response.data.pagination.totalPages || 1,
            currentPage: response.data.pagination.currentPage || 1,
            pageSize: response.data.pagination.pageSize || pageSize
          }))
          isInitialFetch.current = false
        }
      } else {
        toast.error(response.data?.message || 'Failed to fetch audit data.')
      }
    } catch (error) {
      console.error('Error fetching data:', error)
      toast.error(error.response?.data?.message || 'Error fetching audit data.')
    } finally {
      setLoading(false)
    }
  }, [pagination.pageSize])

  useEffect(() => {
    fetchData(pagination.currentPage, pagination.pageSize)
  }, [fetchData, pagination.currentPage])

  const columnDefs = useMemo(
    () => [
      {
        headerName: 'Audit Code',
        field: 'auditCode',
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
        headerName: 'Audit Name',
        field: 'auditName',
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
        headerName: 'Audit Type',
        field: 'auditType',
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
        headerName: 'Audit Fields',
        field: 'auditFields',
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
        headerName: 'Start Date',
        field: 'startDate',
        width: 180,
        filter: 'agDateColumnFilter',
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
        headerName: 'End Date',
        field: 'endDate',
        width: 200,
        filter: 'agDateColumnFilter',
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
        headerName: 'Category Name',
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
        headerName: 'Department Name',
        field: 'departmentName',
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
        width: 200,
        filter: 'agSetColumnFilter',
        cellRenderer: params => {
          console.log('params',params);
           return (

          <Chip
            label={params.data?.status?.status || 'N/A'}
            variant='tonal'
            color={productStatusObj[params.data.status]?.color || 'default'}
            size='small'
          />
        )},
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
        headerName: 'Condition Name',
        field: 'condition',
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
        headerName: 'Location Name',
        field: 'location',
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
        headerName: 'Assigned To',
        field: 'assignedTo',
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
      }
    ],
    []
  )

  const handleDeleteConfirm = useCallback(async () => {
    if (!selectedRow) return

    try {
      setDeleteLoading(true)
      const response = await axiosInstance.delete(`config/${selectedRow.id}`)

      if (response.data?.status === 200) {
        setData(prev => prev.filter(item => item.id !== selectedRow.id))
        setFilteredData(prev => prev.filter(item => item.id !== selectedRow.id))
        toast.success(response.data.message || 'Audit deleted successfully.')
      } else {
        toast.error(response.data?.message || 'Failed to delete audit.')
      }
    } catch (error) {
      console.error('Error deleting audit:', error)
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
            item.auditCode?.toLowerCase().includes(value.toLowerCase()) ||
            item.auditName?.toLowerCase().includes(value.toLowerCase()) ||
            item.auditType?.toLowerCase().includes(value.toLowerCase()) ||
            item.auditFields?.some(field => field.toLowerCase().includes(value.toLowerCase())) ||
            item.categoryName?.toLowerCase().includes(value.toLowerCase()) ||
            item.departmentName?.toLowerCase().includes(value.toLowerCase()) ||
            item.assignedTo?.toLowerCase().includes(value.toLowerCase()) ||
            formatDate(item.createdDate).toLowerCase().includes(value.toLowerCase())
        )
        setFilteredData(filtered)
      } else {
        setFilteredData(data)
      }
    },
    [data]
  )

  const handlePageChange = useCallback((event, newPage) => {
    setPagination(prev => ({ ...prev, currentPage: newPage }))
  }, [])

  const handlePageSizeChange = useCallback(newSize => {
    localStorage.setItem('vendorPageSize', newSize)
    setPagination(prev => ({
      ...prev,
      pageSize: newSize,
      currentPage: 1,
      totalPages: Math.ceil(prev.totalItems / newSize)
    }))
    fetchData(1, newSize)
  }, [fetchData])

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
          <CardHeader title='Audit Configuration' />
          <Divider />
        </div>

        <div>
          <div className='flex justify-between flex-col sm:flex-row gap-y-4 p-5'>
            <DebouncedInput value={globalFilter} onChange={handleFilterChange} placeholder='Search audits' />
            <div className='flex gap-4'>
              <Button variant='outlined' color='secondary' startIcon={<i className='ri-upload-2-line' />}>
                Export
              </Button>
              <Button
                variant='contained'
                onClick={() => setCustomerUserOpen(true)}
                startIcon={<i className='ri-add-line' />}
              >
                Add Audit
              </Button>
            </div>
          </div>

          <div className='px-6'>
            <AgGridWrapper rowData={filteredData} columnDefs={columnDefs} />
          </div>

          <PaginationComponent
            totalItems={pagination.totalItems}
            totalPages={pagination.totalPages}
            currentPage={pagination.currentPage}
            pageSize={pagination.pageSize}
            onPageChange={handlePageChange}
            onPageSizeChange={handlePageSizeChange}
            storageKey='vendorPageSize'
          />
        </div>

        <ConfigAddDrawer
          open={customerUserOpen}
          handleClose={() => setCustomerUserOpen(false)}
          setData={setData}
          customerData={data}
          refreshData={fetchData}
        />

        <ConfigEditDrawer
          open={categoryEditOpen}
          handleClose={() => setCategoryEditOpen(false)}
          setData={setData}
          vendorId={selectedRow?.id}
          vendorData={data}
          refreshData={fetchData}
        />

        <ConfigViewDrawer
          open={categoryViewOpen}
          handleClose={() => setCategoryViewOpen(false)}
          categoryData={selectedRow}
        />

        <Dialog open={openConfirm} onClose={() => setOpenConfirm(false)}>
          <DialogTitle>Confirm</DialogTitle>
          <DialogContent>Are you sure you want to delete this audit?</DialogContent>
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

export default ConfigListTable

