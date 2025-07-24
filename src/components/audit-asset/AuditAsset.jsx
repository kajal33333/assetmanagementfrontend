'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import {
  Card,
  CardHeader,
  Divider,
  Button,
  CircularProgress
} from '@mui/material'
import { toast } from 'react-toastify'
import axiosInstance from '@/utils/axiosinstance'
import AgGridWrapper from '@/components/agGrid/AgGridWrapper'
import ExcelJS from 'exceljs'
import moment from 'moment'

const formatDate = iso => {
  const d = new Date(iso)
  const day = String(d.getDate()).padStart(2, '0')
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const year = d.getFullYear()
  return `${day}-${month}-${year}`
}

const AuditAssetPage = () => {
  const { id } = useParams()
  const [assets, setAssets] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchAssets = async () => {
    try {
      const res = await axiosInstance.get(`/config/${id}/audits`)
      if (res?.data?.status === 200) {
        const formatted = res.data.data.map(item => ({
          id: item._id,
          assetName: item.asset?.asset_name || 'N/A',
          assetCode: item.asset?.asset_code || 'N/A',
          auditCode: item.audit?.audit_code || 'N/A',
          auditType: item.audit?.audit_type || 'N/A',
          auditName: item.audit?.audit_name || 'N/A',
          auditStartDate: formatDate(item.audit?.audit_startdate),
          auditEndDate: formatDate(item.audit?.audit_enddate),
          assetLocation: item.asset?.location?.location || 'N/A',
          auditLocation: item.audit_loc || 'N/A',
          condition: item.condition?.condition || 'N/A',
          remark: item.remark || 'N/A'
        }))
        setAssets(formatted)
      } else {
        toast.error(res.data.message)
      }
    } catch (err) {
      toast.error('Error loading asset data.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (id) fetchAssets()
  }, [id])

  const handleExport = async () => {
    try {
      const workbook = new ExcelJS.Workbook()
      const worksheet = workbook.addWorksheet('Audit Assets')

      worksheet.columns = [
        { header: 'Asset Code', key: 'assetCode', width: 25 },
        { header: 'Asset Name', key: 'assetName', width: 25 },
        { header: 'Audit Code', key: 'auditCode', width: 20 },
        { header: 'Audit Type', key: 'auditType', width: 15 },
        { header: 'Audit Name', key: 'auditName', width: 25 },
        { header: 'Start Date', key: 'auditStartDate', width: 20 },
        { header: 'End Date', key: 'auditEndDate', width: 20 },
        { header: 'Asset Location', key: 'assetLocation', width: 20 },
        { header: 'Audit Location', key: 'auditLocation', width: 20 },
        { header: 'Condition', key: 'condition', width: 15 },
        { header: 'Remark', key: 'remark', width: 20 }
      ]

      assets.forEach(asset => {
        worksheet.addRow({
          assetCode: asset.assetCode,
          assetName: asset.assetName,
          auditCode: asset.auditCode,
          auditType: asset.auditType,
          auditName: asset.auditName,
          auditStartDate: asset.auditStartDate,
          auditEndDate: asset.auditEndDate,
          assetLocation: asset.assetLocation,
          auditLocation: asset.auditLocation,
          condition: asset.condition,
          remark: asset.remark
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

      worksheet.columns.forEach(column => {
        if (column.values) {
          const maxLength = column.values.reduce((acc, value) => {
            if (value) {
              const length = value.toString().length
              return length > acc ? length : acc
            }
            return acc
          }, column.header.length)
          column.width = Math.min(Math.max(maxLength + 2, 10), 50)
        }
      })

      const buffer = await workbook.xlsx.writeBuffer()
      const blob = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' })
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `audit_assets_${new Date().toISOString().split('T')[0]}.xlsx`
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

  const baseStyle = {
    display: 'flex',
    alignItems: 'center',
    padding: '0 10px',
    fontSize: '0.875rem',
    color: '#000000'
  }

  const columnDefs = [
    { headerName: 'Asset Code', field: 'assetCode', width: 180, cellStyle: baseStyle },
    { headerName: 'Asset Name', field: 'assetName', width: 200, cellStyle: baseStyle },
    { headerName: 'Audit Code', field: 'auditCode', width: 180, cellStyle: baseStyle },
    { headerName: 'Audit Type', field: 'auditType', width: 150, cellStyle: baseStyle },
    { headerName: 'Audit Name', field: 'auditName', width: 200, cellStyle: baseStyle },
   { 
      headerName: 'Start Date', 
      field: 'auditStartDate', 
      width: 160,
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
      cellStyle: baseStyle 
    },
     { 
      headerName: 'End Date', 
      field: 'auditEndDate', 
      width: 160,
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
      cellStyle: baseStyle 
    },
    { headerName: 'Asset Location', field: 'assetLocation', width: 160, cellStyle: baseStyle },
    { headerName: 'Audit Location', field: 'auditLocation', width: 160, cellStyle: baseStyle },
    { headerName: 'Condition', field: 'condition', width: 140, cellStyle: baseStyle },
    { headerName: 'Remark', field: 'remark', width: 180, cellStyle: baseStyle }
  ]

  return (
    <Card>
      <CardHeader
        title='Audited Asset'
        action={
          <Button
            variant='outlined'
            startIcon={<i className='ri-upload-2-line' />}
            onClick={handleExport}
            disabled={loading || assets.length === 0}
          >
            Export
          </Button>
        }
      />
      <Divider />
      <div className='p-4'>
        {loading ? <CircularProgress /> : <AgGridWrapper rowData={assets} columnDefs={columnDefs} domLayout='autoHeight'/>}
      </div>
    </Card>
  )
}

export default AuditAssetPage
