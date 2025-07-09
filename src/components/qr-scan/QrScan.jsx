// 'use client'

// import { useEffect, useRef, useState } from 'react'

// import {
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   IconButton
// } from '@mui/material'

// import { Html5Qrcode } from 'html5-qrcode'

// import CloseIcon from '@mui/icons-material/Close'
// const QrScan = ({ open, onClose, onScan }) => {
//   const qrCodeRegionId = 'html5qr-code-full-region'
//   const scannerRef = useRef(null)
//   const [cameraStarted, setCameraStarted] = useState(false)


//   useEffect(() => {
//     const startScanner = async () => {
//       await new Promise(res => setTimeout(res, 300)) // wait for modal DOM

//       const element = document.getElementById(qrCodeRegionId)

//       if (!element) {
//         console.error('QR container element not found.')

//         return
//       }

//       if (!scannerRef.current) {
//         scannerRef.current = new Html5Qrcode(qrCodeRegionId)
//       }

//       try {
//         const devices = await Html5Qrcode.getCameras()

//         if (devices && devices.length) {
//           const cameraId = devices[0].id

//           await scannerRef.current.start(
//             cameraId,
//             {
//               fps: 10,
//               qrbox: { width: 250, height: 250 }
//             },
//             qrCodeMessage => {
//               try {
//                 const trimmed = qrCodeMessage.trim()
//                 const isLikelyJSON = trimmed.startsWith('{') || trimmed.startsWith('[')
//                 const parsed = isLikelyJSON ? JSON.parse(trimmed) : trimmed

//                 onScan(parsed)
//               } catch (e) {
//                 onScan(qrCodeMessage)
//               }
//             },
//             error => {

//             }
//           )
//           setCameraStarted(true)
//         }
//       } catch (err) {
//         console.error('Error starting camera:', err)
//       }
//     }

//     if (open) {
//       startScanner()
//     } else {

//       if (scannerRef.current && cameraStarted) {
//         scannerRef.current
//           .stop()
//           .then(() => {
//             scannerRef.current.clear()
//             scannerRef.current = null
//             setCameraStarted(false)
//           })
//           .catch(err => console.error('Failed to stop camera:', err))
//       }
//     }


//     return () => {
//       if (scannerRef.current && cameraStarted) {
//         scannerRef.current
//           .stop()
//           .then(() => {
//             scannerRef.current.clear()
//             scannerRef.current = null
//             setCameraStarted(false)
//           })
//           .catch(err => console.error('Cleanup: Failed to stop camera:', err))
//       }
//     }
//   }, [open])

//   return (
//     <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
//       <DialogTitle>
//         Scan QR Code
//         <IconButton
//           aria-label="close"
//           onClick={onClose}
//           sx={{ position: 'absolute', right: 8, top: 8 }}
//         >
//                <CloseIcon />
//         </IconButton>
//       </DialogTitle>
//       <DialogContent>
//         <div
//           id={qrCodeRegionId}
//           style={{ width: '100%', minHeight: '300px' }}
//         />
//       </DialogContent>
//     </Dialog>
//   )
// }

// export default QrScan
'use client'

import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Dialog, DialogTitle, DialogContent, IconButton, Alert } from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'
import { Html5Qrcode, Html5QrcodeScannerState } from 'html5-qrcode'
import { toast, ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import axiosInstance from '@/utils/axiosinstance'

const QrScan = ({ open, onClose }) => {
  const qrCodeRegionId = 'html5qr-code-full-region'
  const scannerRef = useRef(null)
  const [error, setError] = useState(null)
  const [qrCode, setQrCode] = useState(null)
  const router = useRouter()

  // Stop and clear scanner safely
  const stopAndClearScanner = async () => {
    if (scannerRef.current) {
      try {
        const scannerState = scannerRef.current.getState()
        if (
          scannerState === Html5QrcodeScannerState.SCANNING ||
          scannerState === Html5QrcodeScannerState.PAUSED
        ) {
          await scannerRef.current.stop()
        }
        await scannerRef.current.clear()
        scannerRef.current = null
      } catch (err) {
        console.error('Failed to stop or clear scanner:', err)
        // toast.error('Failed to stop QR scanner.')
      }
    }
  }

  // Start scanner when dialog opens
  useEffect(() => {
    const startScanner = async () => {
      await new Promise(res => setTimeout(res, 300)) // Wait for modal DOM

      const element = document.getElementById(qrCodeRegionId)
      if (!element) {
        setError('QR scanner initialization failed.')
        // toast.error('QR scanner initialization failed.')
        return
      }

      if (!scannerRef.current) {
        scannerRef.current = new Html5Qrcode(qrCodeRegionId)
      }

      if (
        scannerRef.current.getState() === Html5QrcodeScannerState.SCANNING ||
        scannerRef.current.getState() === Html5QrcodeScannerState.PAUSED
      ) {
        return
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
            async qrCodeMessage => {
              try {
                setError(null)
                const trimmed = qrCodeMessage.trim()
                setQrCode(trimmed) // Store QR code in state

                // Call /sticker/check API with stored qrCode
                const response = await axiosInstance.post('/sticker/check', {
                  qr_code: trimmed
                })

                if (response.status === 200) {
                  await stopAndClearScanner()
                  toast.success(response.data.message || 'QR code validated successfully!')

                  // Close dialog and redirect
                  onClose()
                  const queryParams = new URLSearchParams({
                    qr_code: trimmed
                  }).toString()
                  router.push(`/en/auditConfirmation/audit-confirm?${queryParams}`)
                } else {
                  throw new Error(response.data.message || 'Invalid QR code or audit not found.')
                }
              } catch (e) {
                setError(e.message || 'Failed to validate QR code. Please try again.')
                toast.error(e.data.message || 'Failed to validate QR code. Please try again.')
              }
            }
          )
        } else {
          setError('No cameras found on this device.')
          // toast.error('No cameras found on this device.')
        }
      } catch (err) {
        setError('Failed to start QR scanner. Please check camera permissions.')
        // toast.error('Failed to start QR scanner. Please check camera permissions.')
      }
    }

    if (open) {
      startScanner()
    } else {
      stopAndClearScanner()
    }

    return () => {
      stopAndClearScanner()
    }
  }, [open, onClose])

  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} closeOnClick pauseOnHover />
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
          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}
          <div
            id={qrCodeRegionId}
            style={{ width: '100%', minHeight: '300px' }}
          />
        </DialogContent>
      </Dialog>
    </>
  )
}

export default QrScan

 