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
import * as XLSX from 'xlsx'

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

  const handleExport = () => {
    if (assets.length === 0) {
      toast.warning('No asset data to export.')
      return
    }

    const worksheet = XLSX.utils.json_to_sheet(assets)
    const workbook = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Assets')
    XLSX.writeFile(workbook, 'assets_under_audit.xlsx')
  }
 const baseStyle = {
    display: 'flex',
    alignItems: 'center',
    padding: '0 10px',
    fontSize: '0.875rem',
    color: '#000000'
  }
  const columnDefs = [
    { headerName: 'Asset Name', field: 'assetName', width: 200,cellStyle: baseStyle },
    { headerName: 'Asset Code', field: 'assetCode', width: 180,cellStyle: baseStyle },
    { headerName: 'Category', field: 'category', width: 180,cellStyle: baseStyle },
    { headerName: 'Location', field: 'location', width: 160,cellStyle: baseStyle },
    { headerName: 'Status', field: 'status', width: 140,cellStyle: baseStyle },
    { headerName: 'Model', field: 'model', width: 160,cellStyle: baseStyle },
    { headerName: 'Brand', field: 'brand', width: 160,cellStyle: baseStyle },
    { headerName: 'Vendor', field: 'vendor', width: 160,cellStyle: baseStyle },
    { headerName: 'Serial No', field: 'serialNo', width: 140,cellStyle: baseStyle },
    { headerName: 'Condition', field: 'condition', width: 140,cellStyle: baseStyle}
  ]

  return (
    <Card>
      <CardHeader
        title='Assets Under Audit'
        action={
          <Button variant='outlined'  startIcon={<i className='ri-upload-2-line' />} onClick={handleExport}>
            Export
          </Button>
        }
      />
      <Divider />
      <div className='p-4'>
        {loading ? <CircularProgress /> : <AgGridWrapper rowData={assets} columnDefs={columnDefs} />}
      </div>
    </Card>
  )
}

export default AuditAssetListPage
