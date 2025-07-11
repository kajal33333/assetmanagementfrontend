'use client'

import { useEffect, useState, useRef } from 'react'

import { useRouter, useSearchParams } from 'next/navigation'

import QRCode from 'react-qr-code'
import { Button, Card, CardContent, Typography, Divider, Box, Alert } from '@mui/material'

import { toast } from 'react-toastify'

import axiosInstance from '@/utils/axiosinstance'

export default function PrintLabelsPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const printRef = useRef(null)
  const [labels, setLabels] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchStickers = async () => {
      try {
        setLoading(true)
        setError(null)
        const ids = searchParams.get('ids')?.split(',') || []

        if (ids.length === 0) {
          setError('No asset IDs provided.')
          setLoading(false)

          return
        }

        const response = await axiosInstance.get('/sticker/all')

        console.log('Sticker API Response:', response.data)

        if (response.data.status === 200) {
          const stickerData = response.data.data
            .filter(sticker => ids.includes(sticker.asset?._id?.toString()))
            .map(sticker => ({
              assetCode: sticker.asset?.asset_code || 'N/A',
              assetName: sticker.asset?.asset_name || 'N/A',
              qrCode: sticker.qr_code || ''
            }))

          if (stickerData.length === 0) {
            setError('No stickers found for the selected assets.')
          } else {
            setLabels(stickerData)
          }
        } else {
          throw new Error(response.data.message || 'Failed to fetch stickers')
        }
      } catch (err) {
        console.error('Error fetching stickers:', err.response?.data || err.message)
        setError(err.message || 'Error loading stickers. Please try again.')
        setLabels([])
      } finally {
        setLoading(false)
      }
    }

    fetchStickers()
  }, [searchParams])

  const handlePrint = () => {
    if (printRef.current) {
      const printContent = printRef.current.innerHTML
      const win = window.open('', '', 'width=800,height=600')

      if (win) {
        win.document.write('<html><head><title>Print</title></head><body>')
        win.document.write(printContent)
        win.document.write('</body></html>')
        win.document.close()
        win.print()
      }
    }
  }

  if (loading) {
    return (
      <Card>
        <CardContent>
          <Typography variant='body1'>Loading stickers...</Typography>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardContent>
        <div className='flex justify-between items-center px-6 pt-4'>
          <Typography variant='h5' fontWeight={600} gutterBottom>
            Print Labels/Stickers
          </Typography>
        </div>
        <Divider sx={{ mb: 4 }} />

        {error && (
          <Alert severity='error' sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <div
          ref={printRef}
          style={{
            maxHeight: '400px',
            overflowY: 'auto',
            padding: 0,
            borderRadius: '8px',
            background: '#fff'
          }}
        >
          {labels.map((item, index) => (
            <Box
              key={index}
              display='flex'
              flexDirection='column'
              justifyContent='flex-start'
              alignItems='flex-start'
              padding='20px'
              boxSizing='border-box'
            >
              <Box
                sx={{
                  boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.2)',
                  borderRadius: '8px',
                  padding: '8px',
                  backgroundColor: '#fff'
                }}
              >
                <QRCode value={item.qrCode} size={120} />
              </Box>
              <Typography variant='body2' mt={2}>
                <strong>Asset Code:</strong> {item.assetCode}
              </Typography>
              <Typography variant='body2'>
                <strong>Asset Name:</strong> {item.assetName}
              </Typography>
            </Box>
          ))}
        </div>

        <Box display='flex' justifyContent='flex-end' mt={4} gap={2}>
          <Button variant='contained' color='primary' onClick={handlePrint} disabled={labels.length === 0}>
            Print
          </Button>
          <Button variant='outlined' color='secondary' onClick={() => router.push('/en/asset-managements/asset-list')}>
            Cancel
          </Button>
        </Box>
      </CardContent>
    </Card>
  )
}
