



'use client'

import { useEffect, useMemo, useState } from 'react'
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
  CircularProgress,
  Pagination,
  MenuItem
} from '@mui/material'
import { Trash2 } from 'lucide-react'
import { toast, ToastContainer } from 'react-toastify'
import axiosInstance from '@/utils/axiosinstance'
import 'react-toastify/dist/ReactToastify.css'
import AgGridWrapper from '../agGrid/AgGridWrapper'
import { useRouter } from 'next/navigation'
import ExcelJS from 'exceljs'
import AssetStatusFilter from '../assetReport/assetStatusFilter'


const DebouncedInput = ({ value: initialValue, onChange, debounce = 500, ...props }) => {
  const [value, setValue] = useState(initialValue)
  useEffect(() => setValue(initialValue), [initialValue])
  useEffect(() => {
    const timeout = setTimeout(() => onChange(value), debounce)
    return () => clearTimeout(timeout)
  }, [value, debounce, onChange])
  return <TextField {...props} value={value} onChange={e => setValue(e.target.value)} size='small' />
}

const TicketReportTable = () => {
  const router = useRouter()
  const [defaultPageSize, setDefaultPageSize] = useState(10)
  const [data, setData] = useState([])
  const [filteredData, setFilteredData] = useState([])
  const [globalFilter, setGlobalFilter] = useState('')
  const [editOpen, setEditOpen] = useState(false)
  const [addOpen, setAddOpen] = useState(false)
  const [openConfirm, setOpenConfirm] = useState(false)
  const [loading, setLoading] = useState(false)
  const [deleteLoading, setDeleteLoading] = useState(false)
  const [selectedRow, setSelectedRow] = useState(null)
  const [filters, setFilters] = useState({})
  const [selectedRows, setSelectedRows] = useState([])

  const [pagination, setPagination] = useState({
    totalItems: 0,
    totalPages: 1,
    currentPage: 1,
    pageSize: defaultPageSize
  })

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedPageSize = parseInt(localStorage.getItem('ticketPageSize')) || 10
      setDefaultPageSize(storedPageSize)
    }
  }, [])

  useEffect(() => {
    setPagination(prev => ({ ...prev, pageSize: defaultPageSize }))
  }, [defaultPageSize])

  const fetchData = async (page = 1, pageSize = pagination.pageSize) => {
    try {
      setLoading(true)
      const response = await axiosInstance.get('/ticket/all', {
        params: { page, pageSize }
      })
      if (response.data?.status === 200 && Array.isArray(response.data?.data)) {
        const mappedData = response.data.data.slice(0, pageSize).map(item => ({
          id: item._id,
          ticketType: item.ticket_type,
          assetName: item.asset?.asset_name || 'N/A',
          ticketLocation: item.ticket_loc?.location || 'N/A',
          assetLocation: item.asset_loc?.location || 'N/A',
          ticketNo: item.ticket_no || 'N/A',
          assignedTo: item.assigned_to?.user_name || 'N/A',
          status: item.status?.status || 'N/A',
          priority: item.priority || 'N/A',
          createdDate: item.created_date || new Date().toISOString()
        }))

        let filteredTickets = mappedData
        if (Object.keys(filters).length > 0) {
          filteredTickets = mappedData.filter(ticket => {
            return (
              (!filters.ticketType || ticket.ticketType === filters.ticketType) &&
              (!filters.status || ticket.status === filters.status) &&
              (!filters.priority || ticket.priority === filters.priority)
            )
          })
        }

        setData(filteredTickets)
        setFilteredData(filteredTickets)
        setPagination(prev => ({
          ...prev,
          totalItems: response.data.pagination?.totalItems || filteredTickets.length,
          totalPages: Math.ceil((response.data.pagination?.totalItems || filteredTickets.length) / pageSize),
          currentPage: page,
          pageSize
        }))
      } else {
        toast.error(response.data.message || 'Failed to fetch ticket data.')
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error fetching tickets.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData(pagination.currentPage, pagination.pageSize)
  }, [pagination.currentPage, pagination.pageSize, filters])

  const handleExport = async () => {
    try {
      const workbook = new ExcelJS.Workbook()
      const worksheet = workbook.addWorksheet('Tickets')

      worksheet.columns = [
        { header: 'Ticket No', key: 'ticketNo', width: 20 },
        { header: 'Ticket Type', key: 'ticketType', width: 20 },
        { header: 'Asset Name', key: 'assetName', width: 30 },
        { header: 'Ticket Location', key: 'ticketLocation', width: 20 },
        { header: 'Asset Location', key: 'assetLocation', width: 20 },
        { header: 'Assigned To', key: 'assignedTo', width: 20 },
        { header: 'Status', key: 'status', width: 15 },
        { header: 'Priority', key: 'priority', width: 15 },
        { header: 'Created Date', key: 'createdDate', width: 15 }
      ]

      filteredData.forEach(ticket => {
        worksheet.addRow({
          ticketNo: ticket.ticketNo,
          ticketType: ticket.ticketType,
          assetName: ticket.assetName,
          ticketLocation: ticket.ticketLocation,
          assetLocation: ticket.assetLocation,
          assignedTo: ticket.assignedTo,
          status: ticket.status,
          priority: ticket.priority,
          createdDate: new Date(ticket.createdDate).toLocaleDateString()
        })
      })

      worksheet.getRow(1).eachCell(cell => {
        cell.font = { bold: true }
        cell.fill = {
          type: 'pattern',
          pattern: 'solid',
          fgColor: { argb: 'FFD3D3D3' }
        }
        cell.border = {
          top: { style: 'thin' },
          left: { style: 'thin' },
          bottom: { style: 'thin' },
          right: { style: 'thin' }
        }
      })

      const buffer = await workbook.xlsx.writeBuffer()
      const blob = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' })
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = 'tickets_export.xlsx'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)

      toast.success('Export successful!')
    } catch (error) {
      console.error('Error exporting data:', error)
      toast.error('Error exporting data. Please try again.')
    }
  }

  const onSelectionChanged = () => {
    const selectedNodes = gridRef.current?.api?.getSelectedNodes() || []
    const selectedData = selectedNodes.map(node => node.data)
    setSelectedRows(selectedData)
  }

  const handleFilterApply = (activeFilters) => {
    setFilters(activeFilters)
    setPagination(prev => ({ ...prev, currentPage: 1 }))
  }

  const defaultCellStyle = {
    display: 'flex',
    alignItems: 'center',
    padding: '0 10px',
    fontSize: '0.875rem',
    color: '#000000'
  }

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
        headerName: 'Ticket No',
        field: 'ticketNo',
        width: 150,
        cellStyle: defaultCellStyle
      },
      { headerName: 'Ticket Type', field: 'ticketType', width: 150, cellStyle: defaultCellStyle },
      { headerName: 'Asset Name', field: 'assetName', width: 150, cellStyle: defaultCellStyle },
      { headerName: 'Ticket Location', field: 'ticketLocation', width: 180, cellStyle: defaultCellStyle },
      { headerName: 'Asset Location', field: 'assetLocation', width: 180, cellStyle: defaultCellStyle },
      { headerName: 'Assigned To', field: 'assignedTo', width: 180, cellStyle: defaultCellStyle },
      {
        headerName: 'Status',
        field: 'status',
        width: 150,
        cellRenderer: params => (
          <Chip
            label={params.value}
            variant='tonal'
            color={params.value === 'open' ? 'success' : 'default'}
            size='small'
          />
        ),
        cellStyle: defaultCellStyle
      },
      { headerName: 'Priority', field: 'priority', width: 130, cellStyle: defaultCellStyle },
      {
        headerName: 'Created Date',
        field: 'createdDate',
        width: 160,
        valueFormatter: params => {
          const date = new Date(params.value)
          return `${String(date.getDate()).padStart(2, '0')}-${String(date.getMonth() + 1).padStart(2, '0')}-${date.getFullYear()}`
        },
        cellStyle: defaultCellStyle
      },
      {
        headerName: 'Actions',
        field: 'actions',
        width: 100,
        cellRenderer: params => (
          <IconButton
            onClick={() => {
              setSelectedRow(params.data)
              setOpenConfirm(true)
            }}
          >
            <Trash2 size={20} />
          </IconButton>
        ),
        cellStyle: defaultCellStyle,
        sortable: false,
        filter: false
      }
    ],
    [router]
  )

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

  const handleDeleteConfirm = async () => {
    if (!selectedRow) return
    try {
      setDeleteLoading(true)
      const response = await axiosInstance.delete(`ticket/${selectedRow.id}`)
      if (response.data?.status === 200) {
        fetchData(pagination.currentPage, pagination.pageSize)
        toast.success(response.data.message || 'Ticket deleted successfully!')
      } else {
        toast.error(response.data.message || 'Failed to delete ticket.')
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error deleting ticket.')
    } finally {
      setOpenConfirm(false)
      setSelectedRow(null)
      setDeleteLoading(false)
    }
  }

  const handlePageChange = (event, newPage) => {
    setPagination(prev => ({ ...prev, currentPage: newPage }))
  }

  const handleFilterChange = value => {
    setGlobalFilter(value)
    if (value) {
      const filtered = data.filter(
        item =>
          item.ticketType.toLowerCase().includes(value.toLowerCase()) ||
          item.assetName.toLowerCase().includes(value.toLowerCase()) ||
          item.ticketLocation.toLowerCase().includes(value.toLowerCase()) ||
          item.assignedTo.toLowerCase().includes(value.toLowerCase()) ||
          item.status.toLowerCase().includes(value.toLowerCase())
      )
      setFilteredData(filtered)
    } else {
      setFilteredData(data)
    }
  }

  if (loading) {
    return (
      <div className='flex justify-center items-center h-64'>
        <CircularProgress />
      </div>
    )
  }

  return (
    <>
      <ToastContainer />
      <Card className='flex flex-col'>
        <CardHeader title='Tickets Report Table' />

        <div className='flex flex-col'>
          <AssetStatusFilter
            setData={setFilteredData}
            productData={data}
            onFilterApply={handleFilterApply}
            appliedFilters={filters}
            selectedRows={selectedRows}
            ticketFilter={true} // Add prop to indicate ticket-specific filters
          />
          <Divider />
        </div>
        <div className='flex justify-between flex-col sm:flex-row p-5 gap-y-4'>
          <DebouncedInput value={globalFilter} onChange={handleFilterChange} placeholder='Search tickets' />
          <div className='flex gap-4'>
            <Button variant='outlined' startIcon={<i className='ri-upload-2-line' />} onClick={handleExport}>
              Export
            </Button>
          </div>
        </div>

        <div className='px-6'>
          <AgGridWrapper
            rowData={filteredData}
            columnDefs={columnDefs}
            defaultColDef={defaultColDef}
            rowSelection='multiple'
            onSelectionChanged={onSelectionChanged}
          />
        </div>

        <div className='flex justify-between items-center px-6 py-4 flex-wrap gap-4'>
          <div className='flex items-center gap-2'>
            <span className='text-sm font-medium'>Rows per page:</span>
            <TextField
              select
              size='small'
              value={pagination.pageSize}
              onChange={e => {
                const newSize = parseInt(e.target.value)
                localStorage.setItem('ticketPageSize', newSize)
                setPagination(prev => ({
                  ...prev,
                  pageSize: newSize,
                  currentPage: 1,
                  totalPages: Math.ceil(prev.totalItems / newSize)
                }))
              }}
            >
              {[10, 15, 20].map(size => (
                <MenuItem key={size} value={size}>
                  {size}
                </MenuItem>
              ))}
            </TextField>
          </div>

          <Pagination
            color='primary'
            count={pagination.totalPages}
            page={pagination.currentPage}
            onChange={handlePageChange}
          />
        </div>

        <Dialog open={openConfirm} onClose={() => setOpenConfirm(false)}>
          <DialogTitle>Confirm</DialogTitle>
          <DialogContent>Are you sure you want to delete this ticket?</DialogContent>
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

export default TicketReportTable
