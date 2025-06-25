'use client'

import { useRef } from 'react'

import { useRouter } from 'next/navigation';

import QRCode from 'react-qr-code'
import {
  Button,
  Card,
  CardContent,
  Typography,
  Divider,
  Box
} from '@mui/material'

export default function PrintLabelsPage() {
     const router = useRouter();
  const printRef = useRef(null)

 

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

  const labels = Array.from({ length: 7 }, (_, i) => ({
    assetCode: `AST20191466${i + 1}`,
    assetName: `Kitchen Sump ${i + 1}`
  }))

  return (
    <Card>
      <CardContent>
        {/* <Typography variant='h5' fontWeight={600} gutterBottom>
          Print Labels/Stickers
        </Typography> */}
  <div className='flex justify-between items-center px-6 pt-4'>
  <Typography variant='h5' fontWeight={600} gutterBottom >Print Lables/Stickers
  </Typography>
 
</div>
        <Divider sx={{ mb: 4 }} />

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
      <QRCode value={item.assetCode} size={120} />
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
          <Button variant='contained' color='primary' onClick={handlePrint}>
            Print
          </Button>
          <Button variant='outlined' color='secondary' onClick={() => window.history.back()}>
            Cancel
          </Button>
        </Box>
      </CardContent>
    </Card>
  )
}
