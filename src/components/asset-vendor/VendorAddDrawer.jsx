// 'use client'

// import {
//   Drawer,
//   IconButton,
//   Typography,
//   TextField,
//   Button,
//   MenuItem,
//   FormControl,
//   InputLabel,
//   Select
// } from '@mui/material'
// import CloseIcon from '@mui/icons-material/Close'
// import { CloudUpload } from 'lucide-react'
// import { useState, useEffect, useRef } from 'react'
// import { toast, ToastContainer } from 'react-toastify'
// import 'react-toastify/dist/ReactToastify.css'
// import axiosInstance from '@/utils/axiosinstance'

// const initialValues = {
//   vendor_name: '',
//   vendor_code: '',
//   email: '',
//   contact_person_name: '',
//   contact_person_mobile: '',
//   address: '',
//   city: '',
//   state: '',
//   pincode: '',
//   country: '',
//   file_attached: null,
//   status: true
// }

// const AssetAddVendorDrawer = ({ open, handleClose, setData, customerData }) => {
//   const [formData, setFormData] = useState(initialValues)
//   const [errors, setErrors] = useState({})
//   const fileInputRef = useRef(null)

//   useEffect(() => {
//     if (!open) {
//       setFormData(initialValues)
//       setErrors({})
//       if (fileInputRef.current) fileInputRef.current.value = ''
//     }
//   }, [open])

//   const validateField = (name, value) => {
//     const errs = {}

//     if (name === 'vendor_name' && !value.trim()) errs.vendor_name = 'Vendor name is required'


//     if (name === 'email') {
//       if (!value.trim()) errs.email = 'Email is required'
//       else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) errs.email = 'Invalid email format'
//     }

//     if (name === 'contact_person_name' && !value.trim()) errs.contact_person_name = 'Contact person name is required'
//     if (name === 'contact_person_mobile' && !/^\d{10}$/.test(value)) {
//       errs.contact_person_mobile = 'Mobile number must be 10 digits'
//     }
//     if (name === 'pincode' && value && !/^\d{6}$/.test(value)) errs.pincode = 'Pincode must be 6 digits'

//     if (name === 'file_attached' && !value) errs.file_attached = 'Registration certificate is required'
//     return errs
//   }

//   const validate = () => {
//     const errs = {}
//     Object.keys(formData).forEach(key => {
//       if (!['address', 'city', 'state', 'pincode', 'country'].includes(key)) {
//         Object.assign(errs, validateField(key, formData[key]))
//       }
//     })
//     return errs
//   }

//   const handleFileChange = e => {
//     if (e.target.files && e.target.files.length > 0) {
//       const file = e.target.files[0]
//       if (file && (file.type === 'image/jpeg' || file.type === 'image/png' || file.type === 'application/pdf')) {
//         if (file.size > 5 * 1024 * 1024) {
//           setErrors(prev => ({ ...prev, file_attached: 'File size must be less than 5MB' }))
//           return
//         }
//         setFormData(prev => ({ ...prev, file_attached: file }))
//         setErrors(prev => ({ ...prev, file_attached: '' }))
//       } else {
//         setFormData(prev => ({ ...prev, file_attached: null }))
//         setErrors(prev => ({
//           ...prev,
//           file_attached: 'Please upload a valid JPEG, PNG, or PDF file'
//         }))
//         if (fileInputRef.current) fileInputRef.current.value = ''
//       }
//     }
//   }

//   const handleSubmit = async e => {
//     e.preventDefault()
//     const validationErrors = validate()
//     if (Object.keys(validationErrors).length > 0) {
//       setErrors(validationErrors)
//       toast.error('Please fill all required fields correctly')
//       return
//     }

//     try {
//       const formDataToSend = new FormData()
//       // Append all fields
//       formDataToSend.append('vendor_name', formData.vendor_name)
//       formDataToSend.append('vendor_code', formData.vendor_code)
//       formDataToSend.append('email', formData.email)
//       formDataToSend.append('contact_person_name', formData.contact_person_name)
//       formDataToSend.append('contact_person_mobile', formData.contact_person_mobile)
//       formDataToSend.append('address', formData.address || '')
//       formDataToSend.append('city', formData.city || '')
//       formDataToSend.append('state', formData.state || '')
//       formDataToSend.append('pincode', formData.pincode || '')
//       formDataToSend.append('country', formData.country || '')
//       formDataToSend.append('reg_certificate', formData.file_attached)
//       formDataToSend.append('status', formData.status)

//       console.log('FormData contents:')
//       for (let [key, value] of formDataToSend.entries()) {
//         console.log(key, value instanceof File ? `${value.name} (${value.size} bytes)` : value)
//       }

//       const response = await axiosInstance.post('/vendor', formDataToSend, {
//         headers: {
//           'Content-Type': 'multipart/form-data'
//         }
//       })

//       if (response.data?.status === 200) {
//         const newVendor = response.data?.data
//         setData(prevData => [
//           {
//             id: newVendor?._id || '',
//             vendor_name: newVendor?.vendor_name || '',
//             vendor_code: newVendor?.vendor_code || '',
//             email: newVendor?.email || '',
//             contact_person_name: newVendor?.contact_person_name || '',
//             contact_person_mobile: newVendor?.contact_person_mobile || '',
//             address: newVendor?.address || '',
//             city: newVendor?.city || '',
//             state: newVendor?.state || '',
//             pincode: newVendor?.pincode || '',
//             country: newVendor?.country || '',
//             reg_certificate: newVendor?.reg_certificate || '',
//             status: newVendor?.status ? 'Active' : 'Inactive',
//             createdBy: newVendor?.created_by?.user_name || 'Unknown',
//             createdDate: newVendor?.created_date || new Date().toISOString()
//           },
//           ...prevData
//         ])
//         toast.success(response.data.message || 'Vendor added successfully')
//         setFormData(initialValues)
//         if (fileInputRef.current) fileInputRef.current.value = ''
//         handleClose()
//       } else {
//         toast.error(response.data?.message || 'Failed to add vendor.')
//       }
//     } catch (error) {
//       console.error('Detailed error:', error)
//       if (error.response) {
//         console.error('Response data:', error.response.data)
//         console.error('Response status:', error.response.status)
//         console.error('Response headers:', error.response.headers)
//       }
//       toast.error(
//         error.response?.data?.message ||
//           (error.code === 'ERR_NETWORK'
//             ? 'Network error: Please check your connection.'
//             : 'Failed to add vendor.')
//       )
//     }
//   }

//   const handleChange = e => {
//     const { name, value } = e.target

//     if (name === 'contact_person_mobile' || name === 'pincode') {
//       const numeric = value.replace(/\D/g, '')
//       const maxLength = name === 'contact_person_mobile' ? 10 : 6
//       if (numeric.length <= maxLength) {
//         setFormData(prev => ({ ...prev, [name]: numeric }))
//         setErrors(prev => ({ ...prev, [name]: validateField(name, numeric)[name] || '' }))
//       }
//       return
//     }

//     if (name === 'status') {
//       const statusValue = value === 'Active'
//       setFormData(prev => ({ ...prev, [name]: statusValue }))
//       setErrors(prev => ({ ...prev, [name]: '' }))
//       return
//     }

//     setFormData(prev => ({ ...prev, [name]: value }))
//     setErrors(prev => ({ ...prev, [name]: validateField(name, value)[name] || '' }))
//   }

//   return (
//     <>
//       <Drawer anchor='right' open={open} onClose={handleClose}>
//         <div className='w-full sm:w-[400px] p-5 flex flex-col gap-4'>
//           <div className='flex justify-between items-center mb-2'>
//             <Typography variant='h6'>Add Vendor</Typography>
//             <IconButton onClick={handleClose} aria-label='Close'>
//               <CloseIcon />
//             </IconButton>
//           </div>
//           <form onSubmit={handleSubmit} className='flex flex-col gap-4'>
//             {[
//               { name: 'vendor_name', label: 'Vendor Name', required: true },
//  { name: 'vendor_code', label: 'Vendor Code', required: true },
//               { name: 'email', label: 'Email', required: true },
//               { name: 'contact_person_name', label: 'Contact Person Name', required: true },
//               { name: 'contact_person_mobile', label: 'Mobile No.', required: true },
//               { name: 'address', label: 'Address (Optional)' },
//               { name: 'city', label: 'City (Optional)' },
//               { name: 'state', label: 'State (Optional)' },
//               { name: 'pincode', label: 'Pincode (Optional)' },
//               { name: 'country', label: 'Country (Optional)' }
//             ].map(({ name, label, required }) => (
//               <TextField
//                 key={name}
//                 name={name}
//                 label={label}
//                 value={formData[name]}
//                 onChange={handleChange}
//                 fullWidth
//                 error={!!errors[name]}
//                 helperText={errors[name]}
//                 required={required}
//                 inputProps={{
//                   ...(name === 'contact_person_mobile' ? { maxLength: 10, type: 'text', inputMode: 'numeric' } : {}),
//                   ...(name === 'pincode' ? { maxLength: 6, type: 'text', inputMode: 'numeric' } : {})
//                 }}
//               />
//             ))}

//             <div>
//               <Button
//                 variant='outlined'
//                 component='label'
//                 fullWidth
//                 className='h-[56px] text-gray-500 border-gray-300'
//                 aria-label='Upload Registration Certificate'
//               >
//                 <CloudUpload className='text-gray-500 mr-2' />
//                 Registration Certificate *
//                 <input
//                   type='file'
//                   name='file_attached'
//                   accept='image/jpeg,image/png,application/pdf'
//                   onChange={handleFileChange}
//                   ref={fileInputRef}
//                   hidden
//                   required
//                 />
//               </Button>
//               {formData.file_attached && (
//                 <Typography variant='body2' mt={1}>
//                   {formData.file_attached.name}
//                 </Typography>
//               )}
//               {errors.file_attached && (
//                 <Typography variant='caption' color='error'>
//                   {errors.file_attached}
//                 </Typography>
//               )}
//             </div>

//             <FormControl fullWidth error={!!errors.status}>
//               <InputLabel>Status *</InputLabel>
//               <Select
//                 name='status'
//                 label='Status *'
//                 value={formData.status ? 'Active' : 'Inactive'}
//                 onChange={handleChange}
//                 aria-label='Status'
//               >
//                 <MenuItem value='Active'>Active</MenuItem>
//                 <MenuItem value='Inactive'>Inactive</MenuItem>
//               </Select>
//               {errors.status && (
//                 <Typography variant='caption' color='error'>
//                   {errors.status}
//                 </Typography>
//               )}
//             </FormControl>

//             <div className='flex justify-end gap-2 mt-4'>
//               <Button onClick={handleClose} variant='outlined' aria-label='Cancel'>
//                 Cancel
//               </Button>
//               <Button type='submit' variant='contained' color='primary' aria-label='Submit'>
//                 Submit
//               </Button>
//             </div>
//           </form>
//         </div>
//       </Drawer>
//       <ToastContainer position='top-right' autoClose={3000} hideProgressBar />
//     </>
//   )
// }

// export default AssetAddVendorDrawer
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
  Select,
  CircularProgress
} from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'
import { CloudUpload } from 'lucide-react'
import { useState, useEffect, useRef } from 'react'
import { toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import axiosInstance from '@/utils/axiosinstance'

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
  file_attached: null,
  status: true
}

const AssetAddVendorDrawer = ({ open, handleClose, setData, customerData }) => {
  const [formData, setFormData] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const fileInputRef = useRef(null)

  useEffect(() => {
    if (!open) {
      setFormData(initialValues)
      setErrors({})
      if (fileInputRef.current) fileInputRef.current.value = ''
    }
  }, [open])

  const validateField = (name, value) => {
    const errs = {}
    if (name === 'vendor_name' && !value.trim()) errs.vendor_name = 'Vendor name is required'
    if (name === 'email') {
      if (!value.trim()) errs.email = 'Email is required'
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) errs.email = 'Invalid email format'
    }
    if (name === 'contact_person_name' && !value.trim()) errs.contact_person_name = 'Contact person name is required'
    if (name === 'contact_person_mobile' && !/^\d{10}$/.test(value)) {
      errs.contact_person_mobile = 'Mobile number must be 10 digits'
    }
    if (name === 'pincode' && value && !/^\d{6}$/.test(value)) errs.pincode = 'Pincode must be 6 digits'
    if (name === 'file_attached' && !value) errs.file_attached = 'Registration certificate is required'
    return errs
  }

  const validate = () => {
    const errs = {}
    Object.keys(formData).forEach(key => {
      if (!['address', 'city', 'state', 'pincode', 'country'].includes(key)) {
        Object.assign(errs, validateField(key, formData[key]))
      }
    })
    return errs
  }

  const handleFileChange = e => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0]
      if (file && (file.type === 'image/jpeg' || file.type === 'image/png' || file.type === 'application/pdf')) {
        if (file.size > 5 * 1024 * 1024) {
          setErrors(prev => ({ ...prev, file_attached: 'File size must be less than 5MB' }))
          return
        }
        setFormData(prev => ({ ...prev, file_attached: file }))
        setErrors(prev => ({ ...prev, file_attached: '' }))
      } else {
        setFormData(prev => ({ ...prev, file_attached: null }))
        setErrors(prev => ({
          ...prev,
          file_attached: 'Please upload a valid JPEG, PNG, or PDF file'
        }))
        if (fileInputRef.current) fileInputRef.current.value = ''
      }
    }
  }

  const handleSubmit = async e => {
    e.preventDefault()
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      toast.error('Please fill all required fields correctly')
      return
    }

    if (loading) return // Prevent multiple submissions

    setLoading(true)

    try {
      const formDataToSend = new FormData()
      formDataToSend.append('vendor_name', formData.vendor_name)
      formDataToSend.append('vendor_code', formData.vendor_code)
      formDataToSend.append('email', formData.email)
      formDataToSend.append('contact_person_name', formData.contact_person_name)
      formDataToSend.append('contact_person_mobile', formData.contact_person_mobile)
      formDataToSend.append('address', formData.address || '')
      formDataToSend.append('city', formData.city || '')
      formDataToSend.append('state', formData.state || '')
      formDataToSend.append('pincode', formData.pincode || '')
      formDataToSend.append('country', formData.country || '')
      formDataToSend.append('reg_certificate', formData.file_attached)
      formDataToSend.append('status', formData.status)

      console.log('FormData contents:')
      for (let [key, value] of formDataToSend.entries()) {
        console.log(key, value instanceof File ? `${value.name} (${value.size} bytes)` : value)
      }

      const response = await axiosInstance.post('/vendor', formDataToSend, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      })
      console.log('API Response:', response.data)

      if (response.data?.status === 200) {
        const newVendor = response.data.data
        const mappedVendor = {
          id: newVendor._id,
          categoryName: newVendor.vendor_name,
          parentCategory: newVendor.vendor_code || 'None',
          email: newVendor.email,
          contact_person_name: newVendor.contact_person_name,
          contact_person_mobile: newVendor.contact_person_mobile,
          address: newVendor.address || '',
          city: newVendor.city,
          state: newVendor.state,
          pincode: newVendor.pincode,
          country: newVendor.country,
          reg_certificate: newVendor.reg_certificate,
          status: newVendor.status.toString(),
          createdBy: newVendor.created_by?.user_name || 'Unknown',
          createdDate: newVendor.created_date,
          updatedDate: newVendor.updated_date,
          formattedCreatedDate: newVendor.created_date
            ? new Date(newVendor.created_date).toLocaleDateString('en-GB', {
                day: '2-digit',
                month: '2-digit',
                year: 'numeric'
              }).split('/').join('-')
            : 'N/A'
        }

        setData(prevData => {
          const newData = [mappedVendor, ...prevData]
          console.log('Updated data:', newData)
          return newData
        })

        toast.success(response.data.message || 'Vendor added successfully')
        setFormData(initialValues)
        if (fileInputRef.current) fileInputRef.current.value = ''
        handleClose()
      } else {
        toast.error(response.data?.message || 'Failed to add vendor.')
      }
    } catch (error) {
      console.error('Detailed error:', error)
      toast.error(
        error.response?.data?.message ||
          (error.code === 'ERR_NETWORK'
            ? 'Network error: Please check your connection.'
            : 'Failed to add vendor.')
      )
    } finally {
      setLoading(false)
    }
  }

  const handleChange = e => {
    const { name, value } = e.target

    if (name === 'contact_person_mobile' || name === 'pincode') {
      const numeric = value.replace(/\D/g, '')
      const maxLength = name === 'contact_person_mobile' ? 10 : 6
      if (numeric.length <= maxLength) {
        setFormData(prev => ({ ...prev, [name]: numeric }))
        setErrors(prev => ({ ...prev, [name]: validateField(name, numeric)[name] || '' }))
      }
      return
    }

    if (name === 'status') {
      const statusValue = value === 'Active'
      setFormData(prev => ({ ...prev, [name]: statusValue }))
      setErrors(prev => ({ ...prev, [name]: '' }))
      return
    }

    setFormData(prev => ({ ...prev, [name]: value }))
    setErrors(prev => ({ ...prev, [name]: validateField(name, value)[name] || '' }))
  }

  return (
    <>
      <Drawer anchor='right' open={open} onClose={handleClose}>
        <div className='w-full sm:w-[400px] p-5 flex flex-col gap-4'>
          <div className='flex justify-between items-center mb-2'>
            <Typography variant='h6'>Add Vendor</Typography>
            <IconButton onClick={handleClose} aria-label='Close'>
              <CloseIcon />
            </IconButton>
          </div>
          <form onSubmit={handleSubmit} className='flex flex-col gap-4'>
            {[
              { name: 'vendor_name', label: 'Vendor Name', required: true },
              { name: 'vendor_code', label: 'Vendor Code', required: true },
              { name: 'email', label: 'Email', required: true },
              { name: 'contact_person_name', label: 'Contact Person Name', required: true },
              { name: 'contact_person_mobile', label: 'Mobile No.', required: true },
              { name: 'address', label: 'Address (Optional)' },
              { name: 'city', label: 'City (Optional)' },
              { name: 'state', label: 'State (Optional)' },
              { name: 'pincode', label: 'Pincode (Optional)' },
              { name: 'country', label: 'Country (Optional)' }
            ].map(({ name, label, required }) => (
              <TextField
                key={name}
                name={name}
                label={label}
                value={formData[name]}
                onChange={handleChange}
                fullWidth
                error={!!errors[name]}
                helperText={errors[name]}
                required={required}
                inputProps={{
                  ...(name === 'contact_person_mobile' ? { maxLength: 10, type: 'text', inputMode: 'numeric' } : {}),
                  ...(name === 'pincode' ? { maxLength: 6, type: 'text', inputMode: 'numeric' } : {})
                }}
              />
            ))}

            <div>
              <Button
                variant='outlined'
                component='label'
                fullWidth
                className='h-[56px] text-gray-500 border-gray-300'
                aria-label='Upload Registration Certificate'
              >
                <CloudUpload className='text-gray-500 mr-2' />
                Registration Certificate *
                <input
                  type='file'
                  name='file_attached'
                  accept='image/jpeg,image/png,application/pdf'
                  onChange={handleFileChange}
                  ref={fileInputRef}
                  hidden
                  required
                />
              </Button>
              {formData.file_attached && (
                <Typography variant='body2' mt={1}>
                  {formData.file_attached.name}
                </Typography>
              )}
              {errors.file_attached && (
                <Typography variant='caption' color='error'>
                  {errors.file_attached}
                </Typography>
              )}
            </div>

            <FormControl fullWidth error={!!errors.status}>
              <InputLabel>Status *</InputLabel>
              <Select
                name='status'
                label='Status *'
                value={formData.status ? 'Active' : 'Inactive'}
                onChange={handleChange}
                aria-label='Status'
              >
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
              <Button onClick={handleClose} variant='outlined' aria-label='Cancel' disabled={loading}>
                Cancel
              </Button>
              <Button type='submit' variant='contained' color='primary' aria-label='Submit' disabled={loading}>
                {loading ? <CircularProgress size={24} /> : 'Submit'}
              </Button>
            </div>
          </form>
        </div>
      </Drawer>
    </>
  )
}

export default AssetAddVendorDrawer
