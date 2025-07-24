'use client'

import { useParams } from 'next/navigation'

import { getCookie, setCookie } from 'cookies-next'

import { useEffect, useState } from 'react'

import {
  Card,
  CardHeader,
  Typography,
  CircularProgress,
  Button,
  Chip,
  Divider,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper
} from '@mui/material'
import { toast, ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import axiosInstance from '@/utils/axiosinstance'
import Link from 'next/link'

const ViewRecieveTransfer = () => {
  const { id } = useParams()
  const [transfer, setTransfer] = useState(null)
  const [loading, setLoading] = useState(true)

  const fetchTransfer = async () => {
    try {
      setLoading(true)
      const response = await axiosInstance.get(`/transfer/${id}`)
      if (response.data?.status === 200 && response.data.data) {
        setTransfer(response.data.data)
      } else {
        toast.error(response.data.message || 'Failed to fetch transfer details.')
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error fetching transfer details.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (id) fetchTransfer()
  }, [id])

  const handleReceiveAction = async () => {
    try {
      const url = `/transfer/${id}/receive`
      const res = await axiosInstance.put(url, {})
      toast.success(res.data.message || 'Transfer received successfully!')
      setCookie('reloadTransferList', 'true')
      fetchTransfer()
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to receive transfer.')
    }
  }

  const getStatusColor = status => {
    const s = status?.toLowerCase()
    if (s.includes('pending')) return 'warning'
    if (s.includes('approved')) return 'success'
    if (s.includes('reject')) return 'error'
    if (s.includes('done')) return 'success'
    return 'default'
  }

  const isFinalStatus = () => {
    const status = transfer?.transfer_status?.status?.toLowerCase()
    return ['transfer approved', 'transfer rejected', 'done'].includes(status)
  }

  if (loading) {
    return (
      <div className='flex justify-center items-center h-64'>
        <CircularProgress />
      </div>
    )
  }

  if (!transfer) {
    return (
      <Card>
        <CardHeader title='Transfer Approval Details' />
        <Typography align='center' sx={{ padding: '20px' }}>
          No data found for this transfer.
        </Typography>
        <div className='flex justify-center p-4'>
          <Link href='/asset-managements/transfer-approval'>
            <Button variant='contained'>Back to List</Button>
          </Link>
        </div>
      </Card>
    )
  }

  return (
    <>
      <Card className='flex flex-col'>
        <CardHeader title='View Transfer Approval Details' />
        <div className='px-6 pt-4'>
          <TableContainer component={Paper} sx={{ mb: 3, boxShadow: 0 }}>
            <Table size='small'>
              <TableHead sx={{ backgroundColor: '#f5f5f5' }}>
                <TableRow>
                  <TableCell>
                    <strong>Asset Name</strong>
                  </TableCell>
                  <TableCell>
                    <strong>Asset Code</strong>
                  </TableCell>
                  <TableCell>
                    <strong>Old Location</strong>
                  </TableCell>
                  <TableCell>
                    <strong>New Location</strong>
                  </TableCell>
                  <TableCell>
                    <strong>Remarks</strong>
                  </TableCell>
                  <TableCell>
                    <strong>Status</strong>
                  </TableCell>
                  <TableCell>
                    <strong>Received By</strong>
                  </TableCell>
                  <TableCell>
                    <strong>Received Date</strong>
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell>{transfer.asset?.map(asset => asset.asset_name).join(', ') || 'None'}</TableCell>
                  <TableCell>{transfer.asset?.map(asset => asset.asset_code).join(', ') || 'None'}</TableCell>
                  <TableCell>{transfer.asset?.map(asset => asset.location?.location).join(', ') || 'None'}</TableCell>
                  <TableCell>{transfer.new_location?.location || 'None'}</TableCell>
                  <TableCell>
                    {transfer.approval_remark || transfer.transfer_remark || transfer.remark || 'None'}
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={transfer.transfer_status?.status || 'Pending'}
                      color={getStatusColor(transfer.transfer_status?.status)}
                      variant='tonal'
                      size='small'
                    />
                  </TableCell>
                  <TableCell>{transfer.received_by?.user_name || '—'}</TableCell>
                  <TableCell>
                    {transfer.received_date ? new Date(transfer.received_date).toLocaleDateString() : '—'}
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>

          <Divider sx={{ mb: 2 }} />

          <div className='flex justify-start gap-4'>
            <Button variant='contained' color='primary' onClick={handleReceiveAction} disabled={isFinalStatus()}>
              Receive
            </Button>
          </div>
        </div>

        <div className='flex justify-end p-4'>
          <Link href='/asset-managements/transfer-approval'>
            <Button variant='outlined'>Back to List</Button>
          </Link>
        </div>
      </Card>
    </>
  )
}

export default ViewRecieveTransfer
