
'use client'

import { useEffect, useState } from 'react'
import {
  Button,
  Drawer,
  Divider,
  IconButton,
  TextField,
  Typography,
  CircularProgress,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText
} from '@mui/material'
import PerfectScrollbar from 'react-perfect-scrollbar'
import { useForm, Controller } from 'react-hook-form'
import axios from 'axios'
import { toast, ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const VendorEditDrawer = ({ open, handleClose, setData, vendorId }) => {
  const [loading, setLoading] = useState(false)
  const [fetching, setFetching] = useState(false)
  const [originalData, setOriginalData] = useState(null)

  const {
    control,
    reset,
    getValues,
    handleSubmit,
    formState: { errors }
  } = useForm({
    defaultValues: {
      vendorName: '',
      vendorCode: '',
      email: '',
      contactPerson: '',
      contactNumber: '',
      address: '',
      city: '',
      state: '',
      pincode: '',
      country: '',
      status: ''
    }
  })

  useEffect(() => {
    if (!open || !vendorId) return

    const fetchVendorDetails = async () => {
      setFetching(true)
      try {
        const response = await axios.get(`http://192.168.1.6:5000/api/vendor/${vendorId}`)
        if (response.data?.status === 200) {
          const vendor = response.data.data
          const formData = {
            vendorName: vendor.vendor_name || '',
            vendorCode: vendor.vendor_code || '',
            email: vendor.email || '',
            contactPerson: vendor.contact_person_name || '',
            contactNumber: vendor.contact_person_mobile || '',
            address: vendor.address || '',
            city: vendor.city || '',
            state: vendor.state || '',
            pincode: vendor.pincode || '',
            country: vendor.country || '',
            status: vendor.status ? 'Active' : 'Inactive'
          }

          setOriginalData(formData)
          reset(formData)
        }
      } catch (err) {
        console.error('Failed to fetch vendor data:', err)
        toast.error('Failed to load vendor details')
      } finally {
        setFetching(false)
      }
    }

    fetchVendorDetails()
  }, [open, vendorId, reset])

  const isUnchanged = (data, original) => {
    return (
      data.vendorName.trim() === original.vendorName.trim() &&
      data.vendorCode.trim() === original.vendorCode.trim() &&
      data.email.trim() === original.email.trim() &&
      data.contactPerson.trim() === original.contactPerson.trim() &&
      data.contactNumber.trim() === original.contactNumber.trim() &&
      (data.address?.trim() || '') === (original.address?.trim() || '') &&
      data.city.trim() === original.city.trim() &&
      data.state.trim() === original.state.trim() &&
      String(data.pincode).trim() === String(original.pincode).trim() &&
      data.country.trim() === original.country.trim() &&
      data.status === original.status
    )
  }

  const onSubmit = async (data) => {
    const requiredFields = ['vendorName', 'vendorCode', 'email', 'contactPerson', 'contactNumber', 'city', 'state', 'pincode', 'country', 'status']
    const missingFields = requiredFields.filter(field => !data[field])

    if (missingFields.length > 0) {
      toast.error(`Please fill all required fields: ${missingFields.join(', ')}`)
      return
    }

    if (originalData && isUnchanged(data, originalData)) {
      toast.info('No fields to update')
      return
    }

    setLoading(true)

    try {
      const payload = {
        vendor_name: data.vendorName.trim(),
        vendor_code: data.vendorCode.trim(),
        email: data.email.trim(),
        contact_person_name: data.contactPerson.trim(),
        contact_person_mobile: data.contactNumber.trim(),
        address: data.address?.trim() || '',
        city: data.city.trim(),
        state: data.state.trim(),
        pincode: String(data.pincode).trim(),
        country: data.country.trim(),
        status: data.status === 'Active'
      }

      const response = await axios.put(`http://192.168.1.6:5000/api/vendor/${vendorId}`, payload)

      if (response.data?.status === 200) {
        const updatedVendor = {
          id: response.data.data._id,
          vendorName: response.data.data.vendor_name,
          vendorCode: response.data.data.vendor_code,
          email: response.data.data.email,
          contactPerson: response.data.data.contact_person_name,
          contactNumber: response.data.data.contact_person_mobile,
          address: response.data.data.address,
          city: response.data.data.city,
          state: response.data.data.state,
          pincode: response.data.data.pincode,
          country: response.data.data.country,
          status: response.data.data.status ? 'Active' : 'Inactive',
          createdBy: response.data.data.created_by?.user_name || 'Unknown',
          createdDate: response.data.data.created_date,
          updatedDate: response.data.data.updated_date
        }

        setData(prev => prev.map(item => item.id === vendorId ? updatedVendor : item))
        toast.success('Vendor updated successfully!')
        handleClose()
      } else {
        toast.error(response.data?.message || 'Failed to update vendor')
      }
    } catch (err) {
      console.error('Update error:', err)
      toast.error(err.response?.data?.message || 'An error occurred while updating the vendor.')
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    reset()
    setOriginalData(null)
    handleClose()
  }

  return (
    <>
      <Drawer
        open={open}
        anchor='right'
        variant='temporary'
        onClose={handleReset}
        ModalProps={{ keepMounted: true }}
        sx={{ '& .MuiDrawer-paper': { width: { xs: 300, sm: 400 } } }}
      >
        <div className='flex items-center justify-between p-5'>
          <Typography variant='h5'>Edit Vendor</Typography>
          <IconButton size='small' onClick={handleReset}>
            <i className='ri-close-line text-2xl' />
          </IconButton>
        </div>
        <Divider />
        <PerfectScrollbar options={{ wheelPropagation: false, suppressScrollX: true }}>
          <div className='p-5'>
            {fetching ? (
              <div className='flex justify-center items-center h-64'>
                <CircularProgress />
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-4'>
                <Controller name='vendorName' control={control} rules={{ required: 'Vendor name is required' }}
                  render={({ field }) => <TextField {...field} fullWidth label='Vendor Name' error={!!errors.vendorName} helperText={errors.vendorName?.message} />}
                />

                <Controller name='vendorCode' control={control} rules={{ required: 'Vendor code is required' }}
                  render={({ field }) => <TextField {...field} fullWidth label='Vendor Code' error={!!errors.vendorCode} helperText={errors.vendorCode?.message} />}
                />

                <Controller name='email' control={control}
                  rules={{
                    required: 'Email is required',
                    pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email' },
                    maxLength: { value: 250, message: 'Max 250 chars' }
                  }}
                  render={({ field }) => <TextField {...field} fullWidth label='Email' error={!!errors.email} helperText={errors.email?.message} />}
                />

                <Controller name='contactPerson' control={control} rules={{ required: 'Contact person is required' }}
                  render={({ field }) => <TextField {...field} fullWidth label='Contact Person' error={!!errors.contactPerson} helperText={errors.contactPerson?.message} />}
                />

                <Controller name='contactNumber' control={control}
                  rules={{
                    required: 'Mobile number is required',
                    pattern: { value: /^\d{10}$/, message: 'Must be 10 digits' }
                  }}
                  render={({ field }) => <TextField {...field} fullWidth label='Contact Number' error={!!errors.contactNumber} helperText={errors.contactNumber?.message} />}
                />

                <Controller name='address' control={control}
                  render={({ field }) => <TextField {...field} fullWidth label='Address' multiline  />}
                />

                <Controller name='city' control={control} rules={{ required: 'City is required' }}
                  render={({ field }) => <TextField {...field} fullWidth label='City' error={!!errors.city} helperText={errors.city?.message} />}
                />

                <Controller name='state' control={control} rules={{ required: 'State is required' }}
                  render={({ field }) => <TextField {...field} fullWidth label='State' error={!!errors.state} helperText={errors.state?.message} />}
                />

                <Controller name='pincode' control={control}
                  rules={{
                    required: 'Pincode is required',
                    pattern: { value: /^\d{6}$/, message: 'Must be 6 digits' }
                  }}
                  render={({ field }) => <TextField {...field} fullWidth label='Pincode' error={!!errors.pincode} helperText={errors.pincode?.message} />}
                />

                <Controller name='country' control={control} rules={{ required: 'Country is required' }}
                  render={({ field }) => <TextField {...field} fullWidth label='Country' error={!!errors.country} helperText={errors.country?.message} />}
                />

                <FormControl fullWidth error={!!errors.status}>
                  <InputLabel id='status-label'>Status</InputLabel>
                  <Controller
                    name='status'
                    control={control}
                    rules={{ required: 'Status is required' }}
                    render={({ field }) => (
                      <Select {...field} labelId='status-label' label='Status'>
                        <MenuItem value='Active'>Active</MenuItem>
                        <MenuItem value='Inactive'>Inactive</MenuItem>
                      </Select>
                    )}
                  />
                  {errors.status && <FormHelperText>{errors.status.message}</FormHelperText>}
                </FormControl>

                <div className='flex items-center gap-4 mt-4'>
                  <Button variant='contained' type='submit' disabled={loading}>
                    {loading ? <CircularProgress size={24} /> : 'Update'}
                  </Button>
                  <Button variant='outlined' color='secondary' onClick={handleReset}>
                    Cancel
                  </Button>
                </div>
              </form>
            )}
          </div>
        </PerfectScrollbar>
      </Drawer>

      <ToastContainer position='top-right' autoClose={3000} hideProgressBar={false} />
    </>
  )
}

export default VendorEditDrawer
