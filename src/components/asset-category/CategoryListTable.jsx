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
import axiosInstance from '@/utils/axiosinstance'

import AssetViewCustomerDrawer from './CategoryViewDrawer'
import AssetEditCustomerDrawer from './CategoryEditDrawer'
import AssetAddCustomerDrawer from './AddcategoryDrawer'
import { toast, ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

ModuleRegistry.registerModules([AllCommunityModule])

const productStatusObj = {
  true: { title: 'Active', color: 'success' },
  false: { title: 'Inactive', color: 'error' }
}

const DebouncedInput = ({ value: initialValue, onChange, debounce = 500, ...props }) => {
  const [value, setValue] = useState(initialValue)

  useEffect(() => setValue(initialValue), [initialValue])
  useEffect(() => {
    const timeout = setTimeout(() => onChange(value), debounce)
    return () => clearTimeout(timeout)
  }, [value, debounce, onChange])

  return <TextField {...props} value={value} onChange={e => setValue(e.target.value)} size='small' />
}

const CategoryListTable = () => {
  const [data, setData] = useState([])
  const [filteredData, setFilteredData] = useState([])
  const [globalFilter, setGlobalFilter] = useState('')
  const [categoryEditOpen, setCategoryEditOpen] = useState(false)
  const [categoryViewOpen, setCategoryViewOpen] = useState(false)
  const [customerUserOpen, setCustomerUserOpen] = useState(false)
  const [openConfirm, setOpenConfirm] = useState(false)
  const [loading, setLoading] = useState(false)
  const [deleteLoading, setDeleteLoading] = useState(false)
  const [selectedRow, setSelectedRow] = useState(null)

  const fetchData = useCallback(async () => {
    try {
      setLoading(true)
      const response = await axiosInstance.get('category/all')

      if (response.data?.status === 200 && Array.isArray(response.data?.data)) {
        const mappedData = response.data.data.map(item => ({
          id: item._id?.toString(),
          categoryName: item.category_name,
          parentCategory: item.parent_category?.category_name || 'None',
          parentCategoryId: item.parent_category?._id || null,
          status: item.status.toString(),
          createdBy: item.created_by?.user_name || 'Unknown',
          createdDate: item.created_date || new Date().toISOString()
        }))
        setData(mappedData)
        setFilteredData(mappedData)
        toast.success(response.data.message || 'Data fetched successfully')
      } else {
        toast.error(response.data.message || 'Failed to fetch category data.')
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error fetching categories.')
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
        checkboxSelection: true,
        headerCheckboxSelection: true,
        width: 60,
        maxWidth: 60,
        cellStyle: { display: 'flex', alignItems: 'center', paddingLeft: '10px' },
        suppressMenu: true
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
        )
      },
      {
        headerName: 'Category Name',
        field: 'categoryName',
        width: 200,
        filter: 'agTextColumnFilter',
        cellStyle: { display: 'flex', alignItems: 'center', padding: '0 10px' }
      },
      {
        headerName: 'Parent Category',
        field: 'parentCategory',
        width: 200,
        filter: 'agTextColumnFilter',
        cellStyle: { display: 'flex', alignItems: 'center', padding: '0 10px' }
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
        cellStyle: { display: 'flex', alignItems: 'center' }
      },
      {
        headerName: 'Created By',
        field: 'createdBy',
        width: 180,
        filter: 'agTextColumnFilter',
        cellStyle: { display: 'flex', alignItems: 'center', padding: '0 10px' }
      },
      {
        headerName: 'Created Date',
        field: 'createdDate',
        width: 180,
        valueFormatter: params => {
          const date = new Date(params.value)
          return `${String(date.getDate()).padStart(2, '0')}-${String(date.getMonth() + 1).padStart(2, '0')}-${date.getFullYear()}`
        },
        cellStyle: { display: 'flex', alignItems: 'center', padding: '0 10px' }
      }
    ],
    []
  )

  const handleDeleteConfirm = useCallback(async () => {
    if (!selectedRow) return

    try {
      setDeleteLoading(true)
      const response = await axiosInstance.delete(`category/${selectedRow.id}`)

      if (response.data?.status === 200) {
        setData(prev => prev.filter(item => item.id !== selectedRow.id))
        setFilteredData(prev => prev.filter(item => item.id !== selectedRow.id))
        toast.success(response.data.message || 'Category deleted successfully!')
      } else {
        toast.error(response.data.message || 'Failed to delete category.')
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error deleting category.')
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

  const handleCategoryUpdate = useCallback(updatedCategory => {
    const updatedItem = {
      id: updatedCategory.id,
      categoryName: updatedCategory.categoryName,
      parentCategory: updatedCategory.parentCategory || 'None',
      parentCategoryId: updatedCategory.parentCategoryId || null,
      status: updatedCategory.status,
      createdBy: updatedCategory.createdBy || 'Unknown',
      createdDate: updatedCategory.createdDate || new Date().toISOString()
    }

    setData(prev => prev.map(item => (item.id === updatedItem.id ? updatedItem : item)))
    setFilteredData(prev => prev.map(item => (item.id === updatedItem.id ? updatedItem : item)))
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
      <ToastContainer position='top-right' autoClose={3000} />

      <Card className='flex flex-col'>
        <CardHeader title='Asset Category' />
        <Divider />

        <div className='flex justify-between flex-col sm:flex-row p-5 gap-y-4'>
          <DebouncedInput value={globalFilter} onChange={handleFilterChange} placeholder='Search category' />
          <div className='flex gap-4'>
            <Button variant='outlined' color='secondary' startIcon={<i className='ri-upload-2-line' />}>
              Export
            </Button>
            <Button
              variant='contained'
              color='primary'
              startIcon={<i className='ri-add-line' />}
              onClick={() => setCustomerUserOpen(true)}
            >
              Add Category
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
              defaultColDef={{ filter: true, sortable: true, resizable: true }}
              floatingFilter
            />
          </div>
        </div>

        <AssetAddCustomerDrawer
          open={customerUserOpen}
          handleClose={() => setCustomerUserOpen(false)}
          setData={setData}
          customerData={data}
        />
        <AssetEditCustomerDrawer
          open={categoryEditOpen}
          handleClose={() => setCategoryEditOpen(false)}
          setData={handleCategoryUpdate}
          customerData={data}
          categoryId={selectedRow?.id}
        />
        <AssetViewCustomerDrawer
          open={categoryViewOpen}
          handleClose={() => setCategoryViewOpen(false)}
          categoryData={selectedRow}
        />

        <Dialog open={openConfirm} onClose={() => setOpenConfirm(false)}>
          <DialogTitle>Confirm</DialogTitle>
          <DialogContent>Are you sure you want to delete this category?</DialogContent>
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

export default CategoryListTable
