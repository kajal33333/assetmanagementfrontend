// // 'use client'

// import { useState, useEffect } from 'react'
// import {
//   Button,
//   Drawer,
//   Divider,
//   FormControl,
//   IconButton,
//   InputLabel,
//   MenuItem,
//   Select,
//   TextField,
//   FormHelperText,
//   Typography,
//   CircularProgress
// } from '@mui/material'
// import PerfectScrollbar from 'react-perfect-scrollbar'
// import { useForm, Controller } from 'react-hook-form'
// import { toast, ToastContainer } from 'react-toastify'
// import 'react-toastify/dist/ReactToastify.css'
// import axiosInstance from '@/utils/axiosinstance'

// const BrandEditDrawer = ({ open, handleClose, setData, customerData, categoryId }) => {
//   const [loading, setLoading] = useState(false)

//   const {
//     control,
//     reset: resetForm,
//     handleSubmit,
//     formState: { errors },
//     setValue
//   } = useForm({
//     defaultValues: {
//       name: '',
//       status: ''
//     }
//   })

//   useEffect(() => {
//     if (categoryId && customerData?.length) {
//       const brand = customerData.find(item => item.id === categoryId)
//       if (brand) {
//         setValue('name', brand.categoryName || '')
//         setValue('status', brand.status === 'true' ? 'Active' : 'Inactive')
//       } else {
//         resetForm()
//       }
//     } else {
//       resetForm()
//     }
//   }, [categoryId, customerData, setValue, resetForm])

//   const onSubmit = async data => {
//     if (!data.name || !data.status) return

//     setLoading(true)

//     const payload = {
//       name: data.name,
//       status: data.status === 'Active'
//     }

//     try {
//       const response = await axiosInstance.put(`/brand/${categoryId}`, payload)
//       const resData = response.data?.data

//       if (response.status === 200 && resData) {
//         const updatedBrand = {
//           id: resData._id,
//           categoryName: resData.name,
//           status: resData.status.toString(),
//           createdBy: resData.created_by?.user_name || 'Unknown',
//           createdDate: resData.created_date
//         }

//         setData(updatedBrand)
//         toast.success('Brand updated successfully!')
//         resetForm()
//         handleClose()
//       } else {
//         toast.error(response.data?.message || 'Failed to update brand.')
//       }
//     } catch (error) {
//       console.error('Error updating brand:', error)
//       toast.error(error?.response?.data?.message || 'Something went wrong while updating.')
//     } finally {
//       setLoading(false)
//     }
//   }

//   const handleReset = () => {
//     resetForm()
//     handleClose()
//   }

//   return (
//     <>
//       <ToastContainer position='top-right' autoClose={3000} hideProgressBar />
//       <Drawer
//         open={open}
//         anchor='right'
//         variant='temporary'
//         onClose={handleReset}
//         ModalProps={{ keepMounted: true }}
//         sx={{ '& .MuiDrawer-paper': { width: { xs: 300, sm: 400 } } }}
//       >
//         <div className='flex items-center justify-between p-5'>
//           <Typography variant='h5'>Edit Brand</Typography>
//           <IconButton size='small' onClick={handleReset}>
//             <i className='ri-close-line text-2xl' />
//           </IconButton>
//         </div>
//         <Divider />
//         <PerfectScrollbar options={{ wheelPropagation: false, suppressScrollX: true }}>
//           <div className='p-5'>
//             <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-5'>
//               <Controller
//                 name='name'
//                 control={control}
//                 rules={{
//                   required: 'Brand name is required',
//                   maxLength: {
//                     value: 50,
//                     message: 'Brand name must not exceed 50 characters'
//                   }
//                 }}
//                 render={({ field }) => (
//                   <TextField
//                     {...field}
//                     fullWidth
//                     label='Brand Name'
//                     placeholder='Enter brand name'
//                     error={Boolean(errors.name)}
//                     helperText={errors.name?.message}
//                   />
//                 )}
//               />

//               <FormControl fullWidth error={Boolean(errors.status)}>
//                 <InputLabel id='status-label'>Status</InputLabel>
//                 <Controller
//                   name='status'
//                   control={control}
//                   rules={{ required: 'Status is required' }}
//                   render={({ field }) => (
//                     <Select {...field} labelId='status-label' label='Status' value={field.value || ''}>
//                       <MenuItem value='Active'>Active</MenuItem>
//                       <MenuItem value='Inactive'>Inactive</MenuItem>
//                     </Select>
//                   )}
//                 />
//                 {errors.status && <FormHelperText>{errors.status.message}</FormHelperText>}
//               </FormControl>

//               <div className='flex items-center gap-4'>
//                 <Button variant='contained' type='submit' disabled={loading}>
//                   {loading ? <CircularProgress size={24} /> : 'Update'}
//                 </Button>
//                 <Button variant='outlined' color='secondary' onClick={handleReset}>
//                   Cancel
//                 </Button>
//               </div>
//             </form>
//           </div>
//         </PerfectScrollbar>
//       </Drawer>
//     </>
//   )
// }

// export default BrandEditDrawer
'use client'

import { useState, useEffect } from 'react'
import {
  Button,
  Drawer,
  Divider,
  FormControl,
  IconButton,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  FormHelperText,
  Typography,
  CircularProgress
} from '@mui/material'
import PerfectScrollbar from 'react-perfect-scrollbar'
import { useForm, Controller } from 'react-hook-form'
import { toast, ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import axiosInstance from '@/utils/axiosinstance'

const BrandEditDrawer = ({ open, handleClose, setData, customerData, categoryId }) => {
  const [loading, setLoading] = useState(false)
  const [originalData, setOriginalData] = useState(null)

  const {
    control,
    reset: resetForm,
    handleSubmit,
    formState: { errors },
    setValue
  } = useForm({
    defaultValues: {
      name: '',
      status: ''
    }
  })

  useEffect(() => {
    if (categoryId && customerData?.length) {
      const brand = customerData.find(item => item.id === categoryId)
      if (brand) {
        const name = brand.categoryName || ''
        const status = brand.status === 'true' || brand.status === true ? 'Active' : 'Inactive'

        setValue('name', name)
        setValue('status', status)
        setOriginalData({ name, status })
      } else {
        resetForm()
        setOriginalData(null)
      }
    } else {
      resetForm()
      setOriginalData(null)
    }
  }, [categoryId, customerData, setValue, resetForm])

  const onSubmit = async data => {
    if (!data.name || !data.status) {
      toast.error('Brand name and status are required.')
      return
    }

    // Check if values haven't changed
    if (
      originalData &&
      data.name.trim() === originalData.name.trim() &&
      data.status === originalData.status
    ) {
      toast.info('No fields to update')
      return
    }

    setLoading(true)

    const payload = {
      name: data.name.trim(),
      status: data.status === 'Active'
    }

    try {
      const response = await axiosInstance.put(`/brand/${categoryId}`, payload)
      const resData = response.data?.data

      if (response.status === 200 && resData) {
        const updatedBrand = {
          id: resData._id,
          categoryName: resData.name,
          status: resData.status.toString(),
          createdBy: resData.created_by?.user_name || 'Unknown',
          createdDate: resData.created_date
        }

        setData(updatedBrand)
        toast.success('Brand updated successfully!')
        resetForm()
        setOriginalData(null)
        handleClose()
      } else {
        toast.error(response.data?.message || 'Failed to update brand.')
      }
    } catch (error) {
      console.error('Error updating brand:', error)
      toast.error(error?.response?.data?.message || 'Something went wrong while updating.')
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    resetForm()
    setOriginalData(null)
    handleClose()
  }

  return (
    <>
      <ToastContainer position='top-right' autoClose={3000} hideProgressBar />
      <Drawer
        open={open}
        anchor='right'
        variant='temporary'
        onClose={handleReset}
        ModalProps={{ keepMounted: true }}
        sx={{ '& .MuiDrawer-paper': { width: { xs: 300, sm: 400 } } }}
      >
        <div className='flex items-center justify-between p-5'>
          <Typography variant='h5'>Edit Brand</Typography>
          <IconButton size='small' onClick={handleReset}>
            <i className='ri-close-line text-2xl' />
          </IconButton>
        </div>
        <Divider />
        <PerfectScrollbar options={{ wheelPropagation: false, suppressScrollX: true }}>
          <div className='p-5'>
            <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-5'>
              <Controller
                name='name'
                control={control}
                rules={{
                  required: 'Brand name is required',
                  maxLength: {
                    value: 50,
                    message: 'Brand name must not exceed 50 characters'
                  }
                }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label='Brand Name'
                    placeholder='Enter brand name'
                    error={Boolean(errors.name)}
                    helperText={errors.name?.message}
                  />
                )}
              />

              <FormControl fullWidth error={Boolean(errors.status)}>
                <InputLabel id='status-label'>Status</InputLabel>
                <Controller
                  name='status'
                  control={control}
                  rules={{ required: 'Status is required' }}
                  render={({ field }) => (
                    <Select {...field} labelId='status-label' label='Status' value={field.value || ''}>
                      <MenuItem value='Active'>Active</MenuItem>
                      <MenuItem value='Inactive'>Inactive</MenuItem>
                    </Select>
                  )}
                />
                {errors.status && <FormHelperText>{errors.status.message}</FormHelperText>}
              </FormControl>

              <div className='flex items-center gap-4'>
                <Button variant='contained' type='submit' disabled={loading}>
                  {loading ? <CircularProgress size={24} /> : 'Update'}
                </Button>
                <Button variant='outlined' color='secondary' onClick={handleReset}>
                  Cancel
                </Button>
              </div>
            </form>
          </div>
        </PerfectScrollbar>
      </Drawer>
    </>
  )
}

export default BrandEditDrawer
