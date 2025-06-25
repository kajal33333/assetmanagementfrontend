'use client'

import { useEffect, useRef, useState } from 'react'

import {
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton
} from '@mui/material'

import { Html5Qrcode } from 'html5-qrcode'
//import { ShieldCloseIcon } from 'lucide-react'
import CloseIcon from '@mui/icons-material/Close'
const QrScan = ({ open, onClose, onScan }) => {
  const qrCodeRegionId = 'html5qr-code-full-region'
  const scannerRef = useRef(null)
  const [cameraStarted, setCameraStarted] = useState(false)

  // Start scanner when dialog opens
  useEffect(() => {
    const startScanner = async () => {
      await new Promise(res => setTimeout(res, 300)) // wait for modal DOM

      const element = document.getElementById(qrCodeRegionId)

      if (!element) {
        console.error('QR container element not found.')

        return
      }

      if (!scannerRef.current) {
        scannerRef.current = new Html5Qrcode(qrCodeRegionId)
      }

      try {
        const devices = await Html5Qrcode.getCameras()

        if (devices && devices.length) {
          const cameraId = devices[0].id

          await scannerRef.current.start(
            cameraId,
            {
              fps: 10,
              qrbox: { width: 250, height: 250 }
            },
            qrCodeMessage => {
              try {
                const trimmed = qrCodeMessage.trim()
                const isLikelyJSON = trimmed.startsWith('{') || trimmed.startsWith('[')
                const parsed = isLikelyJSON ? JSON.parse(trimmed) : trimmed
                
                onScan(parsed)
              } catch (e) {
                onScan(qrCodeMessage)
              }
            },
            error => {
              // optional error callback
            }
          )
          setCameraStarted(true)
        }
      } catch (err) {
        console.error('Error starting camera:', err)
      }
    }

    if (open) {
      startScanner()
    } else {
      // Stop scanner immediately when dialog closes
      if (scannerRef.current && cameraStarted) {
        scannerRef.current
          .stop()
          .then(() => {
            scannerRef.current.clear()
            scannerRef.current = null
            setCameraStarted(false)
          })
          .catch(err => console.error('Failed to stop camera:', err))
      }
    }

    // Cleanup on unmount
    return () => {
      if (scannerRef.current && cameraStarted) {
        scannerRef.current
          .stop()
          .then(() => {
            scannerRef.current.clear()
            scannerRef.current = null
            setCameraStarted(false)
          })
          .catch(err => console.error('Cleanup: Failed to stop camera:', err))
      }
    }
  }, [open])

  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
      <DialogTitle>
        Scan QR Code
        <IconButton
          aria-label="close"
          onClick={onClose}
          sx={{ position: 'absolute', right: 8, top: 8 }}
        >
               <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent>
        <div
          id={qrCodeRegionId}
          style={{ width: '100%', minHeight: '300px' }}
        />
      </DialogContent>
    </Dialog>
  )
}

export default QrScan
