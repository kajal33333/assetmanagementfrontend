'use client'

import {
  Button,
  TextField,
  Typography,
  Box,
  CircularProgress
} from '@mui/material'
import { useState, useEffect } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { toast } from 'react-toastify'
import axiosInstance from '@/utils/axiosinstance'

const initialValues = {
  asset_code: '',
  asset_name: '',
  brand: '',
  model: '',
  serial_no: '',
  remark: ''
}

const initialChecks = {
  asset_code: false,
  asset_name: false,
  brand: false,
  model: false,
  serial_no: false
}

const Confirm = () => {
  const [formData, setFormData] = useState(initialValues)
  const [checks, setChecks] = useState(initialChecks)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const searchParams = useSearchParams()
const router = useRouter()
  // Fetch asset data based on qr_code
  useEffect(() => {
    const qrCode = searchParams.get('qr_code')
    if (qrCode) {
      const qrParts = qrCode.split('-')
      if (qrParts.length < 2) {
        toast.error('Invalid QR code format.')
        return
      }

      const assetCode = qrParts[1] // Extract ASSET00000040

      const fetchAssetData = async () => {
        try {
          const response = await axiosInstance.get(`/asset/code/${assetCode}`)
          const assetData = response.data?.data
          if (assetData) {
            setFormData({
              asset_code: assetData.asset_code || '',
              asset_name: assetData.asset_name || '',
              brand: assetData.brand?.name || '',
              model: assetData.model?.model_name || '',
              serial_no: assetData.serial_no || '',
              remark: ''
            })
          } else {
            toast.error(response.data?.message || 'No asset data found.')
          }
        } catch (error) {
          console.error('Error fetching asset data:', error)
          toast.error(error.response?.data?.message || 'Failed to fetch asset data.')
        }
      }

      fetchAssetData()
    } else {
      toast.error('No QR code provided.')
    }
  }, [searchParams])

  const validateField = (name, value) => {
    // Skip validation for remark (optional field)
    if (name === 'remark') return ''
    if (!String(value).trim()) {
      return `${name.replace('_', ' ').replace(/\b\w/g, c => c.toUpperCase())} is required`
    }
    return ''
  }

  const validate = () => {
    const errs = {}
    Object.keys(formData).forEach(key => {
      const error = validateField(key, formData[key])
      if (error) errs[key] = error
    })
    return errs
  }

  const allChecked = () => {
    return Object.values(checks).every(check => check)
  }

  const handleChange = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }))
    const error = validateField(name, value)
    setErrors(prev => ({ ...prev, [name]: error }))
  }

  const handleCheck = (name, checked) => {
    setChecks(prev => ({ ...prev, [name]: checked }))
  }

  const handleSubmit = async e => {
    e.preventDefault()
    const validationErrors = validate()

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      toast.error('Please fill all required fields')
      return
    }

    if (!allChecked()) {
      toast.error('Please confirm all required fields by toggling all switches')
      return
    }

    if (loading) return

    setLoading(true)

    try {
      const qrCode = searchParams.get('qr_code')
      const payload = {
        qr_code: qrCode || '',
        remark: formData.remark || ''
      }
      const response = await axiosInstance.post('/audit', payload)
      if (response.data?.status === 200) {
        toast.success(response.data.message || 'Audit submitted successfully')
        setFormData(initialValues)
        setChecks(initialChecks)
        setErrors({})
        router.push(`/en/assetAudit/audit-config`)
      } else {
        toast.error(response.data?.message || 'Failed to submit audit')
      }
    } catch (error) {
      console.error('Error submitting audit:', error)
      toast.error(error.response?.data?.message || 'An error occurred while submitting the audit')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <style jsx>{`
        body { padding: 30px; }

        .can-toggle {
          position: relative;
        }
        .can-toggle *, .can-toggle *:before, .can-toggle *:after {
          box-sizing: border-box;
        }
        .can-toggle input[type="checkbox"] {
          opacity: 0;
          position: absolute;
          top: 0;
          left: 0;
        }
        .can-toggle input[type="checkbox"][disabled] ~ label {
          pointer-events: none;
        }
        .can-toggle input[type="checkbox"][disabled] ~ label .can-toggle__switch {
          opacity: 0.4;
        }
        .can-toggle input[type="checkbox"]:checked ~ label .can-toggle__switch:before {
          content: attr(data-unchecked);
          left: 0;
        }
        .can-toggle input[type="checkbox"]:checked ~ label .can-toggle__switch:after {
          content: attr(data-checked);
        }
        .can-toggle input[type="checkbox"]:focus ~ label .can-toggle__switch,
        .can-toggle input[type="checkbox"]:hover ~ label .can-toggle__switch {
          background-color: #ea0030;
        }
        .can-toggle input[type="checkbox"]:focus ~ label .can-toggle__switch:after,
        .can-toggle input[type="checkbox"]:hover ~ label .can-toggle__switch:after {
          color: #c70029;
        }
        .can-toggle input[type="checkbox"]:hover ~ label {
          color: #de002d;
        }
        .can-toggle input[type="checkbox"]:checked ~ label:hover {
          color: #5bb94f;
        }
        .can-toggle input[type="checkbox"]:checked ~ label .can-toggle__switch {
          background-color: #65c15a;
        }
        .can-toggle input[type="checkbox"]:checked ~ label .can-toggle__switch:after {
          color: #5bb94f;
        }
        .can-toggle input[type="checkbox"]:checked:focus ~ label .can-toggle__switch,
        .can-toggle input[type="checkbox"]:checked:hover ~ label .can-toggle__switch {
          background-color: #5fc054;
        }
        .can-toggle input[type="checkbox"]:checked:focus ~ label .can-toggle__switch:after,
        .can-toggle input[type="checkbox"]:checked:hover ~ label .can-toggle__switch:after {
          color: #5bb94f;
        }
        .can-toggle label {
          user-select: none;
          position: relative;
          display: flex;
          align-items: center;
          font-size: 14px;
        }
        .can-toggle label .can-toggle__label-text {
          flex: 1;
          padding-left: 32px;
        }
        .can-toggle label .can-toggle__switch {
          position: relative;
          transition: background-color 0.3s cubic-bezier(0, 1, 0.5, 1);
          background: #f00032;
          height: 36px;
          flex: 0 0 134px;
          border-radius: 4px;
        }
        .can-toggle label .can-toggle__switch:before {
          content: attr(data-checked);
          position: absolute;
          top: 0;
          text-transform: uppercase;
          text-align: center;
          color: rgba(255, 255, 255, 0.5);
          left: 67px;
          font-size: 12px;
          line-height: 36px;
          width: 67px;
          padding: 0 12px;
        }
        .can-toggle label .can-toggle__switch:after {
          content: attr(data-unchecked);
          position: absolute;
          z-index: 5;
          text-transform: uppercase;
          text-align: center;
          background: white;
          transform: translate3d(0, 0, 0);
          color: #ea0030;
          -webkit-transition: -webkit-transform 0.3s cubic-bezier(0, 1, 0.5, 1);
          transition: transform 0.3s cubic-bezier(0, 1, 0.5, 1);
          top: 2px;
          left: 2px;
          border-radius: 2px;
          width: 65px;
          line-height: 32px;
          font-size: 12px;
        }
        .can-toggle label .can-toggle__switch:hover:after {
          box-shadow: 0 3px 3px rgba(0, 0, 0, 0.4);
        }
        .can-toggle input[type="checkbox"]:focus ~ label .can-toggle__switch:after,
        .can-toggle input[type="checkbox"]:hover ~ label .can-toggle__switch:after {
          box-shadow: 0 3px 3px rgba(0, 0, 0, 0.4);
        }
        .can-toggle input[type="checkbox"]:checked ~ label .can-toggle__switch:after {
          transform: translate3d(67px, 0, 0);
        }
        .can-toggle input[type="checkbox"]:checked:focus ~ label .can-toggle__switch:after,
        .can-toggle input[type="checkbox"]:checked:hover ~ label .can-toggle__switch:after {
          box-shadow: 0 3px 3px rgba(0, 0, 0, 0.4);
        }
        .can-toggle input[type="checkbox"][disabled] ~ label {
          color: rgba(234, 0, 48, 0.5);
        }
        .can-toggle.can-toggle--size-small {
          input[type="checkbox"]:focus ~ label .can-toggle__switch:after,
          input[type="checkbox"]:hover ~ label .can-toggle__switch:after {
            box-shadow: 0 2px 2px rgba(0, 0, 0, 0.4);
          }
          input[type="checkbox"]:checked ~ label .can-toggle__switch:after {
            transform: translate3d(44px, 0, 0);
          }
          input[type="checkbox"]:checked:focus ~ label .can-toggle__switch:after,
          input[type="checkbox"]:checked:hover ~ label .can-toggle__switch:after {
            box-shadow: 0 2px 2px rgba(0, 0, 0, 0.4);
          }
          label {
            font-size: 13px;
          }
          label .can-toggle__switch {
            height: 28px;
            flex: 0 0 90px;
            border-radius: 2px;
          }
          label .can-toggle__switch:before {
            left: 45px;
            font-size: 10px;
            line-height: 28px;
            width: 45px;
            padding: 0 12px;
          }
          label .can-toggle__switch:after {
            top: 1px;
            left: 1px;
            border-radius: 1px;
            width: 44px;
            line-height: 26px;
            font-size: 10px;
          }
          label .can-toggle__switch:hover:after {
            box-shadow: 0 2px 2px rgba(0, 0, 0, 0.4);
          }
        }
      `}</style>
      <Box sx={{ maxWidth: 600, mx: 'auto', p: 3 }}>
        <Typography variant="h5" gutterBottom>
          Asset Submission Form
        </Typography>
        <form onSubmit={handleSubmit} noValidate>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Typography variant="subtitle1" sx={{ textAlign: 'right', pr: 10 }}>
                Confirm
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <TextField
                  name="asset_code"
                  label="Asset Code"
                  value={formData.asset_code}
                  onChange={e => handleChange('asset_code', e.target.value)}
                  fullWidth
                  error={!!errors.asset_code}
                  helperText={errors.asset_code}
                  required
                  disabled={loading}
                />
                <div className="can-toggle can-toggle--size-small">
                  <input
                    id="asset_code_toggle"
                    type="checkbox"
                    checked={checks.asset_code}
                    onChange={e => handleCheck('asset_code', e.target.checked)}
                    disabled={loading}
                  />
                  <label htmlFor="asset_code_toggle">
                    <div
                      className="can-toggle__switch"
                      data-checked="Yes"
                      data-unchecked="No"
                    ></div>
                  </label>
                </div>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <TextField
                  name="asset_name"
                  label="Asset Name"
                  value={formData.asset_name}
                  onChange={e => handleChange('asset_name', e.target.value)}
                  fullWidth
                  error={!!errors.asset_name}
                  helperText={errors.asset_name}
                  required
                  disabled={loading}
                />
                <div className="can-toggle can-toggle--size-small">
                  <input
                    id="asset_name_toggle"
                    type="checkbox"
                    checked={checks.asset_name}
                    onChange={e => handleCheck('asset_name', e.target.checked)}
                    disabled={loading}
                  />
                  <label htmlFor="asset_name_toggle">
                    <div
                      className="can-toggle__switch"
                      data-checked="Yes"
                      data-unchecked="No"
                    ></div>
                  </label>
                </div>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <TextField
                  name="brand"
                  label="Brand"
                  value={formData.brand}
                  onChange={e => handleChange('brand', e.target.value)}
                  fullWidth
                  error={!!errors.brand}
                  helperText={errors.brand}
                  required
                  disabled={loading}
                />
                <div className="can-toggle can-toggle--size-small">
                  <input
                    id="brand_toggle"
                    type="checkbox"
                    checked={checks.brand}
                    onChange={e => handleCheck('brand', e.target.checked)}
                    disabled={loading}
                  />
                  <label htmlFor="brand_toggle">
                    <div
                      className="can-toggle__switch"
                      data-checked="Yes"
                      data-unchecked="No"
                    ></div>
                  </label>
                </div>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <TextField
                  name="model"
                  label="Model"
                  value={formData.model}
                  onChange={e => handleChange('model', e.target.value)}
                  fullWidth
                  error={!!errors.model}
                  helperText={errors.model}
                  required
                  disabled={loading}
                />
                <div className="can-toggle can-toggle--size-small">
                  <input
                    id="model_toggle"
                    type="checkbox"
                    checked={checks.model}
                    onChange={e => handleCheck('model', e.target.checked)}
                    disabled={loading}
                  />
                  <label htmlFor="model_toggle">
                    <div
                      className="can-toggle__switch"
                      data-checked="Yes"
                      data-unchecked="No"
                    ></div>
                  </label>
                </div>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <TextField
                  name="serial_no"
                  label="Serial Number"
                  value={formData.serial_no}
                  onChange={e => handleChange('serial_no', e.target.value)}
                  fullWidth
                  error={!!errors.serial_no}
                  helperText={errors.serial_no}
                  required
                  disabled={loading}
                />
                <div className="can-toggle can-toggle--size-small">
                  <input
                    id="serial_no_toggle"
                    type="checkbox"
                    checked={checks.serial_no}
                    onChange={e => handleCheck('serial_no', e.target.checked)}
                    disabled={loading}
                  />
                  <label htmlFor="serial_no_toggle">
                    <div
                      className="can-toggle__switch"
                      data-checked="Yes"
                      data-unchecked="No"
                    ></div>
                  </label>
                </div>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <TextField
                  name="remark"
                  label="Remark"
                  value={formData.remark}
                  onChange={e => handleChange('remark', e.target.value)}
                  fullWidth
                  error={!!errors.remark}
                  helperText={errors.remark}
                  disabled={loading}
                />
              </Box>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
              <Button
                type="submit"
                variant="contained"
                color="primary"
                disabled={loading || !allChecked()}
                startIcon={loading ? <CircularProgress size={20} /> : null}
              >
                {loading ? 'Submitting...' : 'Submit'}
              </Button>
            </Box>
          </Box>
        </form>
      </Box>
    </>
  )
}

export default Confirm
