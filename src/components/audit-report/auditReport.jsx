
// 'use client'

// import { useEffect, useMemo, useState, useCallback, useRef } from 'react'
// import { useParams, useRouter } from 'next/navigation'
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
// import { toast } from 'react-toastify'
// import 'react-toastify/dist/ReactToastify.css'
// import axiosInstance from '@/utils/axiosinstance'

// import * as XLSX from 'xlsx'

// import AgGridWrapper from '../agGrid/AgGridWrapper'
// import PaginationComponent from '../pagination/pagination'

// ModuleRegistry.registerModules([AllCommunityModule])

// const productStatusObj = {
//   true: { title: 'Active', color: 'success' },
//   false: { title: 'Inactive', color: 'error' },
//   null: { title: 'N/A', color: 'default' }
// }

// const formatDate = isoString => {
//   if (!isoString) return 'N/A'
//   try {
//     return new Date(isoString)
//       .toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' })
//       .split('/')
//       .join('-')
//   } catch {
//     return 'Invalid Date'
//   }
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

// const AuditReportTable = () => {
//   const defaultPageSize = parseInt(localStorage.getItem('vendorPageSize')) || 10
//   const { lang: locale } = useParams()
//   const router = useRouter()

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
//   const [pagination, setPagination] = useState({
//     totalItems: 0,
//     totalPages: 1,
//     currentPage: 1,
//     pageSize: defaultPageSize
//   })
//   const isInitialFetch = useRef(true)

//   const fetchData = useCallback(
//     async (page = 1, pageSize = pagination.pageSize) => {
//       try {
//         setLoading(true)
//         const response = await axiosInstance.get('/config/all', {
//           params: { page, pageSize }
//         })

//         if (response.data?.status === 200 && Array.isArray(response.data?.data)) {
//           const mappedData = response.data.data.map(item => ({
//             id: item._id,
//             auditCode: item.audit_code,
//             auditName: item.audit_name,
//             auditType: item.audit_type,
//             auditFields: Array.isArray(item.audit_field) ? item.audit_field.join(', ') : 'N/A',
//             startDate: formatDate(item.audit_startdate),
//             endDate: formatDate(item.audit_enddate),
//             categoryName: item.category?.category_name || 'N/A',
//             departmentName: item.dept?.department || 'N/A',
//             status: item?.status,
//             totalAsset: item.total_asset || 0,
//             condition: item.condition?.condition || 'N/A',
//             location: item.location?.location || 'N/A',
//             assignedTo: item.assigned_to?.map(user => user.user_name).join(', ') || 'N/A',
//             createdDate: formatDate(item.created_date),
//             updatedDate: formatDate(item.updated_date)
//           }))
//           setData(mappedData)
//           setFilteredData(mappedData)

//           if (response.data.pagination && isInitialFetch.current) {
//             setPagination(prev => ({
//               ...prev,
//               totalItems: response.data.pagination.totalItems || 0,
//               totalPages: response.data.pagination.totalPages || 1,
//               currentPage: response.data.pagination.currentPage || 1,
//               pageSize: response.data.pagination.pageSize || pageSize
//             }))
//             isInitialFetch.current = false
//           }
//         } else {
//           toast.error(response.data?.message || 'Failed to fetch audit data.')
//         }
//       } catch (error) {
//         toast.error(error.response?.data?.message || 'Error fetching audit data.')
//       } finally {
//         setLoading(false)
//       }
//     },
//     [pagination.pageSize]
//   )

//   useEffect(() => {
//     fetchData(pagination.currentPage, pagination.pageSize)
//   }, [fetchData, pagination.currentPage])

//   const baseStyle = {
//     display: 'flex',
//     alignItems: 'center',
//     padding: '0 10px',
//     fontSize: '0.875rem',
//     color: '#000000'
//   }

//   const columnDefs = useMemo(
//     () => [
//       { headerName: 'Audit Code', field: 'auditCode', width: 200, cellStyle: baseStyle },
//       { headerName: 'Audit Name', field: 'auditName', width: 200, cellStyle: baseStyle },
//       { headerName: 'Audit Type', field: 'auditType', width: 200, cellStyle: baseStyle },
//       {
//         headerName: 'Total Asset',
//         field: 'totalAsset',
//         width: 200,
//         cellRenderer: params => (
//           <span
//             onClick={() => router.push(`/assetAudit/audit-info/${params.data.id}`)}
//             style={{
//               color: '#1976d2',
//               cursor: 'pointer',
//               textDecoration: 'underline',
//               display: 'inline-block',
//               width: '100%'
//             }}
//           >
//             {params.value}
//           </span>
//         ),
//         cellStyle: baseStyle
//       },
//       { headerName: 'Audit Fields', field: 'auditFields', width: 200, cellStyle: baseStyle },
//       { headerName: 'Start Date', field: 'startDate', width: 180, cellStyle: baseStyle },
//       { headerName: 'End Date', field: 'endDate', width: 200, cellStyle: baseStyle },
//       { headerName: 'Category Name', field: 'categoryName', width: 200, cellStyle: baseStyle },
//       { headerName: 'Department Name', field: 'departmentName', width: 200, cellStyle: baseStyle },
//       {
//         headerName: 'Status',
//         field: 'status',
//         width: 200,
//         cellRenderer: params => (
//           <Chip
//             label={params.data?.status?.status || 'N/A'}
//             variant='tonal'
//             color={productStatusObj[params.data.status]?.color || 'default'}
//             size='small'
//           />
//         ),
//         cellStyle: baseStyle
//       },
//       { headerName: 'Condition', field: 'condition', width: 200, cellStyle: baseStyle },
//       { headerName: 'Location', field: 'location', width: 200, cellStyle: baseStyle },
//       { headerName: 'Assigned To', field: 'assignedTo', width: 200, cellStyle: baseStyle }
//     ],
//     [router]
//   )

//   const handleDeleteConfirm = useCallback(async () => {
//     if (!selectedRow) return
//     try {
//       setDeleteLoading(true)
//       const response = await axiosInstance.delete(`config/${selectedRow.id}`)
//       if (response.data?.status === 200) {
//         setData(prev => prev.filter(item => item.id !== selectedRow.id))
//         setFilteredData(prev => prev.filter(item => item.id !== selectedRow.id))
//         toast.success(response.data.message || 'Audit deleted successfully.')
//       } else {
//         toast.error(response.data?.message || 'Failed to delete audit.')
//       }
//     } catch (error) {
//       toast.error(error.response?.data?.message || 'An error occurred during deletion.')
//     } finally {
//       setOpenConfirm(false)
//       setSelectedRow(null)
//       setDeleteLoading(false)
//     }
//   }, [selectedRow])

//   const handleFilterChange = useCallback(
//     value => {
//       setGlobalFilter(value)
//       setFilteredData(
//         value
//           ? data.filter(
//               item =>
//                 item.auditCode?.toLowerCase().includes(value.toLowerCase()) ||
//                 item.auditName?.toLowerCase().includes(value.toLowerCase())
//             )
//           : data
//       )
//     },
//     [data]
//   )

//   const handlePageChange = useCallback((event, newPage) => {
//     setPagination(prev => ({ ...prev, currentPage: newPage }))
//   }, [])

//   const handlePageSizeChange = useCallback(
//     newSize => {
//       localStorage.setItem('vendorPageSize', newSize)
//       setPagination(prev => ({
//         ...prev,
//         pageSize: newSize,
//         currentPage: 1,
//         totalPages: Math.ceil(prev.totalItems / newSize)
//       }))
//       fetchData(1, newSize)
//     },
//     [fetchData]
//   )

//   if (loading) {
//     return (
//       <div className='flex justify-center items-center h-64'>
//         <CircularProgress />
//       </div>
//     )
//   }

//   return (
//     <Card className='flex flex-col'>
//       <CardHeader title='Audit Configuration Report' />
//       <Divider />
//       <div className='flex justify-between flex-col sm:flex-row gap-y-4 p-5'>
//         <DebouncedInput value={globalFilter} onChange={handleFilterChange} placeholder='Search audits' />
//         <div className='flex gap-4'>
//           <Button
//             variant='outlined'
//             // color='secondary'
//             startIcon={<i className='ri-upload-2-line' />}

//           >
//             Export
//           </Button>
//         </div>
//       </div>
//       <div className='px-6'>
//         <AgGridWrapper rowData={filteredData} columnDefs={columnDefs} />
//       </div>
//       <PaginationComponent
//         totalItems={pagination.totalItems}
//         totalPages={pagination.totalPages}
//         currentPage={pagination.currentPage}
//         pageSize={pagination.pageSize}
//         onPageChange={handlePageChange}
//         onPageSizeChange={handlePageSizeChange}
//         storageKey='vendorPageSize'
//       />
//       <Dialog open={openConfirm} onClose={() => setOpenConfirm(false)}>
//         <DialogTitle>Confirm</DialogTitle>
//         <DialogContent>Are you sure you want to delete this audit?</DialogContent>
//         <DialogActions>
//           <Button onClick={() => setOpenConfirm(false)} color='inherit'>
//             Cancel
//           </Button>
//           <Button onClick={handleDeleteConfirm} color='error' variant='contained' disabled={deleteLoading}>
//             {deleteLoading ? <CircularProgress size={24} /> : 'Delete'}
//           </Button>
//         </DialogActions>
//       </Dialog>
//     </Card>
//   )
// }

// export default AuditReportTable
'use client'

import { useEffect, useMemo, useState, useCallback, useRef } from 'react'
import { useParams, useRouter } from 'next/navigation'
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
import { toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import axiosInstance from '@/utils/axiosinstance'
import ExcelJS from 'exceljs'
import AgGridWrapper from '../agGrid/AgGridWrapper'
import PaginationComponent from '../pagination/pagination'

ModuleRegistry.registerModules([AllCommunityModule])

const productStatusObj = {
  true: { title: 'Active', color: 'success' },
  false: { title: 'Inactive', color: 'error' },
  null: { title: 'N/A', color: 'default' }
}

const formatDate = isoString => {
  if (!isoString) return 'N/A'
  try {
    return new Date(isoString)
      .toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' })
      .split('/')
      .join('-')
  } catch {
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

const AuditReportTable = () => {
  const defaultPageSize = parseInt(localStorage.getItem('vendorPageSize')) || 10
  const { lang: locale } = useParams()
  const router = useRouter()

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

  const fetchData = useCallback(
    async (page = 1, pageSize = pagination.pageSize) => {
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
            totalAsset: item.total_asset || 0,
            condition: item.condition?.condition || 'N/A',
            location: item.location?.location || 'N/A',
            assignedTo: item.assigned_to?.map(user => user.user_name).join(', ') || 'N/A',
            createdDate: formatDate(item.created_date),
            updatedDate: formatDate(item.updated_date)
          }))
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
        toast.error(error.response?.data?.message || 'Error fetching audit data.')
      } finally {
        setLoading(false)
      }
    },
    [pagination.pageSize]
  )

  useEffect(() => {
    fetchData(pagination.currentPage, pagination.pageSize)
  }, [fetchData, pagination.currentPage])

  const handleExport = async () => {
    try {
      // Create a new workbook
      const workbook = new ExcelJS.Workbook()
      const worksheet = workbook.addWorksheet('Audit Report')

      // Define columns with headers
      worksheet.columns = [
        { header: 'Audit Code', key: 'auditCode', width: 20 },
        { header: 'Audit Name', key: 'auditName', width: 25 },
        { header: 'Audit Type', key: 'auditType', width: 20 },
        { header: 'Total Assets', key: 'totalAsset', width: 15 },
        { header: 'Audit Fields', key: 'auditFields', width: 30 },
        { header: 'Start Date', key: 'startDate', width: 15 },
        { header: 'End Date', key: 'endDate', width: 15 },
        { header: 'Category', key: 'categoryName', width: 20 },
        { header: 'Department', key: 'departmentName', width: 20 },
        { header: 'Status', key: 'status', width: 15 },
        { header: 'Condition', key: 'condition', width: 15 },
        { header: 'Location', key: 'location', width: 20 },
        { header: 'Assigned To', key: 'assignedTo', width: 25 },
        { header: 'Created Date', key: 'createdDate', width: 15 },
        { header: 'Updated Date', key: 'updatedDate', width: 15 }
      ]

      // Add data rows
      filteredData.forEach(item => {
        worksheet.addRow({
          auditCode: item.auditCode,
          auditName: item.auditName,
          auditType: item.auditType,
          totalAsset: item.totalAsset,
          auditFields: item.auditFields,
          startDate: item.startDate,
          endDate: item.endDate,
          categoryName: item.categoryName,
          departmentName: item.departmentName,
          status: item.status?.status || 'N/A',
          condition: item.condition,
          location: item.location,
          assignedTo: item.assignedTo,
          createdDate: item.createdDate,
          updatedDate: item.updatedDate
        })
      })

      // Style the header row
      worksheet.getRow(1).eachCell(cell => {
        cell.font = { bold: true }
        cell.fill = {
          type: 'pattern',
          pattern: 'solid',
          fgColor: { argb: 'FFD3D3D3' } // Light gray background
        }
        cell.border = {
          top: { style: 'thin' },
          left: { style: 'thin' },
          bottom: { style: 'thin' },
          right: { style: 'thin' }
        }
      })

      // Auto-fit columns
      worksheet.columns.forEach(column => {
        if (column.values) {
          const maxLength = column.values.reduce((acc, value) => {
            if (value) {
              const length = value.toString().length
              return length > acc ? length : acc
            }
            return acc
          }, column.header.length)
          column.width = Math.min(Math.max(maxLength + 2, 10), 50) // Set min width 10, max 50
        }
      })

      // Generate Excel file
      const buffer = await workbook.xlsx.writeBuffer()

      // Create download link
      const blob = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' })
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `audit_report_${new Date().toISOString().split('T')[0]}.xlsx`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)

      toast.success('Audit report exported successfully!')
    } catch (error) {
      console.error('Error exporting audit report:', error)
      toast.error('Failed to export audit report. Please try again.')
    }
  }

  const baseStyle = {
    display: 'flex',
    alignItems: 'center',
    padding: '0 10px',
    fontSize: '0.875rem',
    color: '#000000'
  }

  const columnDefs = useMemo(
    () => [
      { headerName: 'Audit Code', field: 'auditCode', width: 200, cellStyle: baseStyle },
      { headerName: 'Audit Name', field: 'auditName', width: 200, cellStyle: baseStyle },
      { headerName: 'Audit Type', field: 'auditType', width: 200, cellStyle: baseStyle },
      {
        headerName: 'Total Asset',
        field: 'totalAsset',
        width: 200,
        cellRenderer: params => (
          <span
            onClick={() => router.push(`/assetAudit/audit-info/${params.data.id}`)}
            style={{
              color: '#1976d2',
              cursor: 'pointer',
              textDecoration: 'underline',
              display: 'inline-block',
              width: '100%'
            }}
          >
            {params.value}
          </span>
        ),
        cellStyle: baseStyle
      },
      { headerName: 'Audit Fields', field: 'auditFields', width: 200, cellStyle: baseStyle },
      { headerName: 'Start Date', field: 'startDate', width: 180, cellStyle: baseStyle },
      { headerName: 'End Date', field: 'endDate', width: 200, cellStyle: baseStyle },
      { headerName: 'Category Name', field: 'categoryName', width: 200, cellStyle: baseStyle },
      { headerName: 'Department Name', field: 'departmentName', width: 200, cellStyle: baseStyle },
      {
        headerName: 'Status',
        field: 'status',
        width: 200,
        cellRenderer: params => (
          <Chip
            label={params.data?.status?.status || 'N/A'}
            variant='tonal'
            color={productStatusObj[params.data.status]?.color || 'default'}
            size='small'
          />
        ),
        cellStyle: baseStyle
      },
      { headerName: 'Condition', field: 'condition', width: 200, cellStyle: baseStyle },
      { headerName: 'Location', field: 'location', width: 200, cellStyle: baseStyle },
      { headerName: 'Assigned To', field: 'assignedTo', width: 200, cellStyle: baseStyle }
    ],
    [router]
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
      setFilteredData(
        value
          ? data.filter(
              item =>
                item.auditCode?.toLowerCase().includes(value.toLowerCase()) ||
                item.auditName?.toLowerCase().includes(value.toLowerCase())
            )
          : data
      )
    },
    [data]
  )

  const handlePageChange = useCallback((event, newPage) => {
    setPagination(prev => ({ ...prev, currentPage: newPage }))
  }, [])

  const handlePageSizeChange = useCallback(
    newSize => {
      localStorage.setItem('vendorPageSize', newSize)
      setPagination(prev => ({
        ...prev,
        pageSize: newSize,
        currentPage: 1,
        totalPages: Math.ceil(prev.totalItems / newSize)
      }))
      fetchData(1, newSize)
    },
    [fetchData]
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
      <CardHeader title='Audit Configuration Report' />
      <Divider />
      <div className='flex justify-between flex-col sm:flex-row gap-y-4 p-5'>
        <DebouncedInput value={globalFilter} onChange={handleFilterChange} placeholder='Search audits' />
        <div className='flex gap-4'>
          <Button
            variant='outlined'
            startIcon={<i className='ri-upload-2-line' />}
            onClick={handleExport}
            disabled={filteredData.length === 0}
          >
            Export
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
  )
}

export default AuditReportTable
