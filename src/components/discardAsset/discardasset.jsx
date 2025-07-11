'use client'

import { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { toast, ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import {
  Accordion,
  AccordionSummary,
  Card,
  Grid,
  Button,
  Select,
  Divider,
  MenuItem,
  TextField,
  Typography,
  CardContent,
  CardActions,
  FormControl,
  InputLabel,
  Box,
  Alert
} from '@mui/material'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import { CloudUpload } from 'lucide-react'
import AppReactDatepicker from '@/libs/styles/AppReactDatepicker'
import axiosInstance from '@/utils/axiosinstance'
import moment from 'moment/moment'

const AssetSellForm = () => {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [expandedIndex, setExpandedIndex] = useState(0)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)
  const [submittedCount, setSubmittedCount] = useState(0)

  const initialFormData = {
    id: '',
    assetCode: '',
    assetName: '',
    soldValue: '',
    purchasePrice: '',
    priceDifference: '',
    discardDate: null,
    vendorName: '',
    remarks2: '',
    file: null,
    location: ''
  }

  const [formList, setFormList] = useState([initialFormData])
  const [vendorOptions, setVendorOptions] = useState([])
  const [locationOptions, setLocationOptions] = useState([])

  useEffect(() => {
    const fetchVendors = async () => {
      try {
        const res = await axiosInstance.get('/vendor/all')
        if (res.data.status === 200) {
          setVendorOptions(res.data.data.map(v => ({ id: v._id, name: v.vendor_name })))
        }
      } catch {
        setError('Failed to load vendors.')
      }
    }

    const fetchLocations = async () => {
      try {
        const res = await axiosInstance.get('/location/all')
        if (res.data.status === 200) {
          setLocationOptions(res.data.data.map(loc => ({ id: loc._id, name: loc.location })))
        }
      } catch {
        setError('Failed to load locations.')
      }
    }

    const fetchAssets = async () => {
      const rawIds = searchParams.get('ids')
      const ids = rawIds?.split(',').filter(id => id.trim()) || []

      if (!ids.length) {
        setError('No asset IDs provided.')
        setFormList([initialFormData])
        setLoading(false)
        return
      }

      const endpoints = ['/asset/fetch']
      const payloads = [{ ids }, { data: ids }, { assetIds: ids }, { asset_ids: ids }, ids]
      let response = null
      let success = false

      for (let endpoint of endpoints) {
        for (let payload of payloads) {
          try {
            response = await axiosInstance.post(endpoint, payload)
            if (response.data.status === 200) {
              success = true
              break
            }
          } catch {
            continue
          }
        }
        if (success) break
      }

      if (!success) {
        setError('Failed to fetch asset data.')
        setFormList([initialFormData])
        setLoading(false)
        return
      }

      const assets = response.data.data.map(asset => ({
        id: asset._id,
        assetCode: asset.asset_code || '',
        assetName: asset.asset_name || '',
        purchasePrice: asset.purchase_price || '',
        priceDifference: '',
        discardDate: null,

        remarks2: '',
        file: null
      }))

      setFormList(assets.length ? assets : [initialFormData])
      setExpandedIndex(0)
      setLoading(false)
    }

    fetchVendors()
    fetchLocations()
    fetchAssets()
  }, [searchParams])

  const handleChange = (idx, field, value) => {
    const updated = [...formList]
    updated[idx][field] = value

    if (['soldValue', 'purchasePrice'].includes(field)) {
      const sold = parseFloat(updated[idx].soldValue) || 0
      const purchase = parseFloat(updated[idx].purchasePrice) || 0
      updated[idx].priceDifference = (sold - purchase).toFixed(2)
    }

    setFormList(updated)
  }

  const handleFileChange = (e, idx) => {
    const file = e.target.files?.[0]
    if (file) {
      const maxSize = 5 * 1024 * 1024
      if (file.size > maxSize) {
        toast.error('File size exceeds 5 MB limit, Please choose a smaller file')
        return
      }

      const updated = [...formList]
      updated[idx].file = file
      setFormList(updated)
    }
  }

  const handleSubmit = async (e, idx) => {
    e.preventDefault()

    try {
      const fd = new FormData()
      const data = formList[idx]

      fd.append('asset', data.id)
      fd.append('sold_value', data.soldValue || '')
      fd.append('purchase_value', data.id)
      fd.append('reason', data.remarks2 || '')
      fd.append('location', data.location || '')

      fd.append('discard_date', data?.discardDate ? moment(data?.discardDate).format('YYYY-MM-DD') : '')

      const selectedVendor = vendorOptions.find(v => v.name === data.vendorName)
      if (selectedVendor) {
        fd.append('vendor', selectedVendor.id)
      }

      if (data.file && data.file instanceof File) {
        fd.append('file_attached', data.file)
      }

      const res = await axiosInstance.post('/sell', fd, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })

      if (res.data.status === 200) {
        toast.success(res.data.message || 'Asset submitted successfully')

        const updatedList = formList.filter((_, i) => i !== idx)
        setFormList(updatedList)
        setSubmittedCount(prev => prev + 1)

        if (updatedList.length === 0) {
          setTimeout(() => {
            router.push(`/${searchParams.get('lang') || 'en'}/asset-managements/asset-list`)
          }, 1500)
        } else {
          setExpandedIndex(0)
        }
      } else {
        throw new Error(res.data.message || 'Submission failed')
      }
    } catch (err) {
      console.error('Submit Error:', err)
      toast.error(err.message || 'Failed to submit asset. Please check form values.')
    }
  }

  if (loading) {
    return (
      <Card className='flex items-center justify-center p-10'>
        <Typography variant='body1'>Loading asset data...</Typography>
      </Card>
    )
  }

  return (
    <div>
      <ToastContainer
        position='top-right'
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />

      {error && (
        <Alert severity='error' sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}
      {formList.length === 0 ? (
        <Card className='flex items-center justify-center p-10'>
          <Typography variant='body1'>All assets have been submitted. Redirecting...</Typography>
        </Card>
      ) : (
        formList.map((formData, idx) => (
          <Box key={idx} mb={3}>
            <Accordion
              expanded={expandedIndex === idx}
              onChange={() => setExpandedIndex(prev => (prev === idx ? null : idx))}
            >
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography variant='h6'>{formData.assetCode || 'No Code'}</Typography>
              </AccordionSummary>
            </Accordion>

            {expandedIndex === idx && (
              <Card>
                <form onSubmit={e => handleSubmit(e, idx)}>
                  <Typography variant='h6' className='m-4'>
                    Discard OR Sell
                  </Typography>
                  <Divider sx={{ my: 2 }} />
                  <CardContent sx={{ maxHeight: '40vh', overflowY: 'auto' }}>
                    <Grid container spacing={5}>
                      <Grid item xs={12}>
                        <Typography fontWeight={600}>Asset Info</Typography>
                      </Grid>
                      <Grid item xs={12} sm={4}>
                        <TextField fullWidth label='Asset Code' value={formData.assetCode} disabled />
                      </Grid>
                      <Grid item xs={12} sm={4}>
                        <TextField fullWidth label='Asset Name' value={formData.assetName} disabled />
                      </Grid>
                      <Grid item xs={12} sm={4}>
                        <TextField
                          fullWidth
                          label='Sold Value'
                          type='number'
                          value={formData.soldValue}
                          onChange={e => handleChange(idx, 'soldValue', e.target.value)}
                        />
                      </Grid>
                      <Grid item xs={12} sm={4}>
                        <TextField
                          fullWidth
                          label='Purchase Price'
                          type='number'
                          value={formData.purchasePrice}
                          disabled
                        />
                      </Grid>
                      <Grid item xs={12} sm={4}>
                        <TextField fullWidth label='Price Difference' value={formData.priceDifference} disabled />
                      </Grid>

                      <Grid item xs={12}>
                        <Divider />
                      </Grid>

                      <Grid item xs={12}>
                        <Typography fontWeight={600}>Discard Info</Typography>
                      </Grid>

                      <Grid item xs={12} sm={4}>
                        <AppReactDatepicker
                          selected={formData.discardDate}
                          showYearDropdown
                          showMonthDropdown
                          dateFormat='dd-MM-yyyy'
                          onChange={date => handleChange(idx, 'discardDate', date)}
                          placeholderText='DD/MM/YYYY'
                          customInput={<TextField fullWidth label='Discard Date' />}
                        />
                      </Grid>

                      <Grid item xs={12} sm={4}>
                        <FormControl fullWidth>
                          <InputLabel>Vendor Name</InputLabel>
                          <Select
                            label='Vendor Name'
                            value={formData.vendorName}
                            onChange={e => handleChange(idx, 'vendorName', e.target.value)}
                          >
                            <MenuItem value='' disabled>
                                                      Select Vendor
                                                    </MenuItem>
                            {vendorOptions.map(v => (
                              <MenuItem key={v.id} value={v.name}>
                                {v.name}
                              </MenuItem>
                            ))}
                          </Select>
                        </FormControl>
                      </Grid>

                      <Grid item xs={12} sm={4}>
                        <TextField
                          fullWidth
                          label='Reason'
                          value={formData.remarks2}
                          onChange={e => handleChange(idx, 'remarks2', e.target.value)}
                        />
                      </Grid>

                      <Grid item xs={12} sm={4}>
                        <FormControl fullWidth>
                          <InputLabel>Location</InputLabel>
                          <Select
                            label='Location'
                            value={formData.location}
                            onChange={e => handleChange(idx, 'location', e.target.value)}
                          >
                            <MenuItem value='' disabled>
                                                      Select location
                                                    </MenuItem>
                            {locationOptions.map(loc => (
                              <MenuItem key={loc.id} value={loc.id}>
                                {loc.name}
                              </MenuItem>
                            ))}
                          </Select>
                        </FormControl>
                      </Grid>

                      <Grid item xs={12} sm={4}>
                        <Button
                          variant='outlined'
                          component='label'
                          fullWidth
                          sx={{ height: '56px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}
                        >
                          <CloudUpload className='text-gray-500' /> Attach File
                          <input type='file' hidden onChange={e => handleFileChange(e, idx)} />
                        </Button>
                        {formData.file && (
                          <Typography variant='body2' mt={1}>
                            {formData.file.name}
                          </Typography>
                        )}
                      </Grid>
                    </Grid>
                  </CardContent>
                  <Divider />
                  <CardActions sx={{ p: 2 }}>
                    <Button type='submit' variant='contained'>
                      Submit
                    </Button>
                    <Button variant='outlined' onClick={() => router.back()}>
                      Cancel
                    </Button>
                  </CardActions>
                </form>
              </Card>
            )}
          </Box>
        ))
      )}
    </div>
  )
}

export default AssetSellForm
