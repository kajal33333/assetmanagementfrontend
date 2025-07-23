// 'use client'

// import { useEffect, useState } from 'react'
// import { useParams } from 'next/navigation'
// import {
//   Card,
//   CardHeader,
//   Divider,
//   Button,
//   CircularProgress
// } from '@mui/material'
// import { toast } from 'react-toastify'
// import axiosInstance from '@/utils/axiosinstance'
// import AgGridWrapper from '@/components/agGrid/AgGridWrapper'
// import * as XLSX from 'xlsx'

// const AuditAssetListPage = () => {
//   const { id } = useParams()
//   const [assets, setAssets] = useState([])
//   const [loading, setLoading] = useState(true)

//   const fetchAssets = async () => {
//     try {
//       const res = await axiosInstance.get(`/config/${id}/assets`)
//       if (res?.data?.status === 200) {
//         const formatted = res.data.data.map(item => ({
//           id: item._id,
//           assetName: item.asset_name,
//           category: item.category?.category_name || 'N/A',
//           location: item.location?.location || 'N/A',
//           status: item.status?.status || 'N/A',
//           model: item.model?.model_name || 'N/A',
//           brand: item.brand?.name || 'N/A',
//           serialNo: item.serial_no,
//           vendor: item.vendor?.vendor_name || 'N/A',
//           condition: item.condition?.condition || 'N/A',
//           assetCode: item.asset_code
//         }))
//         setAssets(formatted)
//       } else {
//         toast.error(res.data.message || 'Failed to fetch assets.')
//       }
//     } catch (err) {
//       toast.error('Error loading asset data.')
//     } finally {
//       setLoading(false)
//     }
//   }

//   useEffect(() => {
//     if (id) fetchAssets()
//   }, [id])


//  const baseStyle = {
//     display: 'flex',
//     alignItems: 'center',
//     padding: '0 10px',
//     fontSize: '0.875rem',
//     color: '#000000'
//   }
//   const columnDefs = [
//     { headerName: 'Asset Name', field: 'assetName', width: 200,cellStyle: baseStyle },
//     { headerName: 'Asset Code', field: 'assetCode', width: 180,cellStyle: baseStyle },
//     { headerName: 'Category', field: 'category', width: 180,cellStyle: baseStyle },
//     { headerName: 'Location', field: 'location', width: 160,cellStyle: baseStyle },
//     { headerName: 'Status', field: 'status', width: 140,cellStyle: baseStyle },
//     { headerName: 'Model', field: 'model', width: 160,cellStyle: baseStyle },
//     { headerName: 'Brand', field: 'brand', width: 160,cellStyle: baseStyle },
//     { headerName: 'Vendor', field: 'vendor', width: 160,cellStyle: baseStyle },
//     { headerName: 'Serial No', field: 'serialNo', width: 140,cellStyle: baseStyle },
//     { headerName: 'Condition', field: 'condition', width: 140,cellStyle: baseStyle}
//   ]

//   return (
//     <Card>
//       <CardHeader
//         title='Assets Under Audit'
//         action={
//           <Button variant='outlined'  startIcon={<i className='ri-upload-2-line' />} >
//             Export
//           </Button>
//         }
//       />
//       <Divider />
//       <div className='p-4'>
//         {loading ? <CircularProgress /> : <AgGridWrapper rowData={assets} columnDefs={columnDefs} />}
//       </div>
//     </Card>
//   )
// }

// export default AuditAssetListPage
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

const AuditAssetListPage = () => {
  const { id } = useParams()
  const [assets, setAssets] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchAssets = async () => {
    try {
      const res = await axiosInstance.get(`/config/${id}/assets`)
      if (res?.data?.status === 200) {
        const formatted = res.data.data.map(item => ({
          id: item._id,
          assetName: item.asset_name,
          category: item.category?.category_name || 'N/A',
          location: item.location?.location || 'N/A',
          status: item.status?.status || 'N/A',
          model: item.model?.model_name || 'N/A',
          brand: item.brand?.name || 'N/A',
          serialNo: item.serial_no,
          vendor: item.vendor?.vendor_name || 'N/A',
          condition: item.condition?.condition || 'N/A',
          assetCode: item.asset_code
        }))
        setAssets(formatted)
      } else {
        toast.error(res.data.message || 'Failed to fetch assets.')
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
      // Create a new workbook
      const workbook = new ExcelJS.Workbook()
      const worksheet = workbook.addWorksheet('Audit Assets')

      // Define columns with headers
      worksheet.columns = [
        { header: 'Asset Name', key: 'assetName', width: 25 },
        { header: 'Asset Code', key: 'assetCode', width: 20 },
        { header: 'Category', key: 'category', width: 20 },
        { header: 'Location', key: 'location', width: 20 },
        { header: 'Status', key: 'status', width: 15 },
        { header: 'Model', key: 'model', width: 20 },
        { header: 'Brand', key: 'brand', width: 20 },
        { header: 'Vendor', key: 'vendor', width: 20 },
        { header: 'Serial No', key: 'serialNo', width: 15 },
        { header: 'Condition', key: 'condition', width: 15 }
      ]

      // Add data rows
      assets.forEach(asset => {
        worksheet.addRow({
          assetName: asset.assetName,
          assetCode: asset.assetCode,
          category: asset.category,
          location: asset.location,
          status: asset.status,
          model: asset.model,
          brand: asset.brand,
          vendor: asset.vendor,
          serialNo: asset.serialNo,
          condition: asset.condition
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
    { headerName: 'Asset Name', field: 'assetName', width: 200, cellStyle: baseStyle },
    { headerName: 'Asset Code', field: 'assetCode', width: 180, cellStyle: baseStyle },
    { headerName: 'Category', field: 'category', width: 180, cellStyle: baseStyle },
    { headerName: 'Location', field: 'location', width: 160, cellStyle: baseStyle },
    { headerName: 'Status', field: 'status', width: 140, cellStyle: baseStyle },
    { headerName: 'Model', field: 'model', width: 160, cellStyle: baseStyle },
    { headerName: 'Brand', field: 'brand', width: 160, cellStyle: baseStyle },
    { headerName: 'Vendor', field: 'vendor', width: 160, cellStyle: baseStyle },
    { headerName: 'Serial No', field: 'serialNo', width: 140, cellStyle: baseStyle },
    { headerName: 'Condition', field: 'condition', width: 140, cellStyle: baseStyle }
  ]

  return (
    <Card>
      <CardHeader
        title='Assets Under Audit'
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

export default AuditAssetListPage
