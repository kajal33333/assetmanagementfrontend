'use client'

import {
  Drawer,
  IconButton,
  Typography,
  TextField,
  Button,
  MenuItem,
  FormControl,
  InputLabel,
  Select
} from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'

import { useState, useEffect } from 'react'

import axios from 'axios'
import { toast, ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const initialValues = {
  vendor_name: '',
  vendor_code: '',
  email: '',
  contact_person_name: '',
  contact_person_mobile: '',
  address: '',
  city: '',
  state: '',
  pincode: '',
  country: '',
  status: 'Active'
}

const AssetAddVendorDrawer = ({ open, handleClose, setData, customerData }) => {
  const [formData, setFormData] = useState(initialValues)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (!open) {
      setFormData(initialValues)
      setErrors({})
    }
  }, [open])

  const validateField = (name, value) => {
    const errs = {}

    if (name === 'vendor_name') {
      if (!value.trim()) errs.vendor_name = 'Vendor name is required'
      else if (value.length > 100) errs.vendor_name = 'Vendor name must be at most 100 characters'
    }

    // if (name === 'vendor_code' && !value.trim()) {
    //   errs.vendor_code = 'Vendor code is required'
    // }

    if (name === 'email') {
      if (!value.trim()) errs.email = 'Email is required'
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        errs.email = "Email must include '@' and a valid domain"
      } else if (value.length > 250) errs.email = 'Email must be at most 250 characters'
    }

    if (name === 'contact_person_name') {
      if (!value.trim()) errs.contact_person_name = 'Contact person name is required'
      else if (value.length > 50) errs.contact_person_name = 'Must be at most 50 characters'
    }

    if (name === 'contact_person_mobile') {
      if (!value.trim()) errs.contact_person_mobile = 'Mobile number is required'
      else if (!/^\d{10}$/.test(value)) {
        errs.contact_person_mobile = 'Mobile number must be exactly 10 digits'
      }
    }

    if (name === 'pincode' && value && !/^\d{6}$/.test(value)) {
      errs.pincode = 'Pincode must be exactly 6 digits'
    }

    if (name === 'status' && !value) {
      errs.status = 'Status is required'
    }

    return errs
  }

  const validate = () => {
    const errs = {}
    Object.keys(formData).forEach(key => {
      const fieldErrors = validateField(key, formData[key])
      Object.assign(errs, fieldErrors)
    })
    return errs
  }

  const handleSubmit = async e => {
    e.preventDefault()
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      toast.error('Please fix validation errors.')
      return
    }

    try {
      const response = await axios.post('http://192.168.1.6:5000/api/vendor', {
        ...formData,
        status: formData.status === 'Active'
      })

      if (response.data?.status === 200) {
        const newVendor = response.data?.data
       setData([
  {
    id: newVendor?._id,
    categoryName: newVendor?.vendor_name,
    parentCategory: newVendor?.vendor_code,
    email: newVendor?.email,
    contact_person_name: newVendor?.contact_person_name,
    contact_person_mobile: newVendor?.contact_person_mobile,
    address: newVendor?.address,
    city: newVendor?.city,
    state: newVendor?.state,
    pincode: newVendor?.pincode,
    country: newVendor?.country,
    status: newVendor?.status?.toString(),
    createdBy: newVendor?.created_by?.user_name || 'Unknown',
    createdDate: newVendor?.created_date
  },
  ...customerData
])

      
        toast.success('Vendor added successfully!')
        setFormData(initialValues)
        handleClose()
      } else {
        toast.error(response.data?.message || 'Failed to add vendor.')
      }
    } catch (error) {
      console.error('Error creating vendor:', error)
      toast.error(error.response?.data?.message || 'Something went wrong while adding the vendor.')
    }
  }

  const handleChange = e => {
    const { name, value } = e.target

    if (name === 'contact_person_mobile') {
      const numeric = value.replace(/\D/g, '')
      if (numeric.length <= 10) {
        setFormData(prev => ({ ...prev, [name]: numeric }))
        setErrors(prev => ({ ...prev, [name]: validateField(name, numeric)[name] || '' }))
      }
      return
    }

    if (name === 'pincode') {
      const numeric = value.replace(/\D/g, '')
      if (numeric.length <= 6) {
        setFormData(prev => ({ ...prev, [name]: numeric }))
        setErrors(prev => ({ ...prev, [name]: validateField(name, numeric)[name] || '' }))
      }
      return
    }

    setFormData(prev => ({ ...prev, [name]: value }))
    setErrors(prev => ({ ...prev, [name]: validateField(name, value)[name] || '' }))
  }

  return (
    <>
      <Drawer anchor='right' open={open} onClose={handleClose}>
        <div className='w-[400px] p-5 flex flex-col gap-4'>
          <div className='flex justify-between items-center mb-2'>
            <Typography variant='h6'>Add Vendor</Typography>
            <IconButton onClick={handleClose}>
              <CloseIcon />
            </IconButton>
          </div>

          <form onSubmit={handleSubmit} className='flex flex-col gap-4'>
            {[
              { name: 'vendor_name', label: 'Vendor Name' },
             // { name: 'vendor_code', label: 'Vendor Code' },
              { name: 'email', label: 'Email' },
              { name: 'contact_person_name', label: 'Contact Person Name' },
              { name: 'contact_person_mobile', label: 'Mobile No.' },
              { name: 'address', label: 'Address', optional: true },
              { name: 'city', label: 'City', optional: true },
              { name: 'state', label: 'State', optional: true },
              { name: 'pincode', label: 'Pincode', optional: true },
              { name: 'country', label: 'Country', optional: true }
            ].map(({ name, label }) => (
              <TextField
                key={name}
                name={name}
                label={label}
                value={formData[name]}
                onChange={handleChange}
                fullWidth
                error={!!errors[name]}
                helperText={errors[name]}
                inputProps={{
                  ...(name === 'contact_person_mobile' ? { maxLength: 10, type: 'text', inputMode: 'numeric' } : {}),
                  ...(name === 'pincode' ? { maxLength: 6, type: 'text', inputMode: 'numeric' } : {})
                }}
              />
            ))}

            <FormControl fullWidth error={!!errors.status}>
              <InputLabel>Status</InputLabel>
              <Select name='status' label='Status' value={formData.status} onChange={handleChange}>
                <MenuItem value='Active'>Active</MenuItem>
                <MenuItem value='Inactive'>Inactive</MenuItem>
              </Select>
              {errors.status && (
                <Typography variant='caption' color='error'>
                  {errors.status}
                </Typography>
              )}
            </FormControl>

            <div className='flex justify-end gap-2 mt-4'>
              <Button onClick={handleClose} variant='outlined'>
                Cancel
              </Button>
              <Button type='submit' variant='contained' color='primary'>
                Submit
              </Button>
            </div>
          </form>
        </div>
      </Drawer>

      <ToastContainer position='top-right' autoClose={3000} hideProgressBar />
    </>
  )
}

export default AssetAddVendorDrawer
