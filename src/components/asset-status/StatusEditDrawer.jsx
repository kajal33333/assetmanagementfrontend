
// // // // 'use client'

// // // // import { useState, useEffect } from 'react'
// // // // import {
// // // //   Button,
// // // //   Drawer,
// // // //   Divider,
// // // //   IconButton,
// // // //   Typography,
// // // //   CircularProgress,
// // // //   FormControl,
// // // //   InputLabel,
// // // //   Select,
// // // //   MenuItem,
// // // //   FormHelperText
// // // // } from '@mui/material'
// // // // import PerfectScrollbar from 'react-perfect-scrollbar'
// // // // import { useForm, Controller } from 'react-hook-form'
// // // // import axiosInstance from '@/utils/axiosinstance'

// // // // const StatusEditDrawer = ({ open, handleClose, setData, statusData, statusId }) => {
// // // //   const [loading, setLoading] = useState(false)
// // // //   const [apiError, setApiError] = useState(null)

// // // //   const {
// // // //     control,
// // // //     reset,
// // // //     handleSubmit,
// // // //     formState: { errors }
// // // //   } = useForm({
// // // //     defaultValues: {
// // // //       status: ''
// // // //     }
// // // //   })

// // // //   useEffect(() => {
// // // //     if (statusId && statusData?.length) {
// // // //       const statusItem = statusData.find(item => item._id === statusId)
// // // //       if (statusItem) {
// // // //         reset({
// // // //           status: statusItem.status === true ? 'Active' : 'Inactive'
// // // //         })
// // // //       } else {
// // // //         reset({ status: '' })
// // // //       }
// // // //     } else {
// // // //       reset({ status: '' })
// // // //     }
// // // //   }, [statusId, statusData, reset])

// // // //   const onSubmit = async data => {
// // // //     if (!data.status) {
// // // //       setApiError('Status is required.')
// // // //       return
// // // //     }

// // // //     setLoading(true)
// // // //     setApiError(null)

// // // //     const payload = {
// // // //       status: data.status === 'Active'
// // // //     }

// // // //     try {
// // // //       let response

// // // //       if (statusId) {
// // // //         response = await axiosInstance.put(`/status/${statusId}`, payload)
// // // //       } else {
// // // //         response = await axiosInstance.post('/status', payload)
// // // //       }

// // // //       const resData = response.data?.data

// // // //       if (response.status === 200 || response.data?.success) {
// // // //         const updatedStatus = {
// // // //           _id: resData._id,
// // // //           status: resData.status,
// // // //           created_by: resData.created_by,
// // // //           created_date: resData.created_date
// // // //         }

// // // //         setData(prev =>
// // // //           statusId
// // // //             ? prev.map(item => (item._id === updatedStatus._id ? updatedStatus : item))
// // // //             : [...prev, updatedStatus]
// // // //         )

// // // //         reset({ status: '' })
// // // //         handleClose()
// // // //       } else {
// // // //         setApiError('Failed to save status. Please try again.')
// // // //       }
// // // //     } catch (error) {
// // // //       console.error('Error saving status:', error)
// // // //       setApiError(error.response?.data?.message || 'An error occurred while saving the status.')
// // // //     } finally {
// // // //       setLoading(false)
// // // //     }
// // // //   }

// // // //   const handleReset = () => {
// // // //     reset({ status: '' })
// // // //     setApiError(null)
// // // //     handleClose()
// // // //   }

// // // //   return (
// // // //     <Drawer
// // // //       open={open}
// // // //       anchor='right'
// // // //       variant='temporary'
// // // //       onClose={handleReset}
// // // //       ModalProps={{ keepMounted: true }}
// // // //       sx={{ '& .MuiDrawer-paper': { width: { xs: 300, sm: 400 } } }}
// // // //     >
// // // //       <div className='flex items-center justify-between p-5'>
// // // //         <Typography variant='h5'>{statusId ? 'Edit Status' : 'Add Status'}</Typography>
// // // //         <IconButton size='small' onClick={handleReset}>
// // // //           <i className='ri-close-line text-2xl' />
// // // //         </IconButton>
// // // //       </div>
// // // //       <Divider />
// // // //       <PerfectScrollbar options={{ wheelPropagation: false, suppressScrollX: true }}>
// // // //         <div className='p-5'>
// // // //           <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-5'>
// // // //             <FormControl fullWidth error={!!errors.status}>
// // // //               <InputLabel>Status</InputLabel>
// // // //               <Controller
// // // //                 name='status'
// // // //                 control={control}
// // // //                 rules={{ required: 'Status is required' }}
// // // //                 render={({ field }) => (
// // // //                   <Select label='Status' {...field}>
// // // //                     <MenuItem value='Active'>Active</MenuItem>
// // // //                     <MenuItem value='Inactive'>Inactive</MenuItem>
// // // //                   </Select>
// // // //                 )}
// // // //               />
// // // //               <FormHelperText>{errors.status?.message}</FormHelperText>
// // // //             </FormControl>

// // // //             {apiError && (
// // // //               <Typography color='error' variant='body2'>
// // // //                 {apiError}
// // // //               </Typography>
// // // //             )}

// // // //             <div className='flex items-center gap-4'>
// // // //               <Button variant='contained' type='submit' disabled={loading}>
// // // //                 {loading ? <CircularProgress size={24} /> : 'Submit'}
// // // //               </Button>
// // // //               <Button variant='outlined' color='secondary' onClick={handleReset}>
// // // //                 Cancel
// // // //               </Button>
// // // //             </div>
// // // //           </form>
// // // //         </div>
// // // //       </PerfectScrollbar>
// // // //     </Drawer>
// // // //   )
// // // // }

// // // // export default StatusEditDrawer
// // // 'use client'

// // // import { useState, useEffect } from 'react'
// // // import {
// // //   Button,
// // //   Drawer,
// // //   Divider,
// // //   FormControl,
// // //   IconButton,
// // //   InputLabel,
// // //   MenuItem,
// // //   Select,
// // //   TextField,
// // //   FormHelperText,
// // //   Typography,
// // //   CircularProgress
// // // } from '@mui/material'
// // // import PerfectScrollbar from 'react-perfect-scrollbar'
// // // import { useForm, Controller } from 'react-hook-form'
// // // import axiosInstance from '@/utils/axiosinstance'

// // // const StatusEditDrawer = ({ open, handleClose, setData, customerData, categoryId }) => {
// // //   const [loading, setLoading] = useState(false)
// // //   const [apiError, setApiError] = useState(null)

// // //   const {
// // //     control,
// // //     reset: resetForm,
// // //     handleSubmit,
// // //     formState: { errors },
// // //     setValue
// // //   } = useForm({
// // //     defaultValues: {
// // //       categoryName: '',
// // //       parentCategory: '',
// // //       status: ''
// // //     }
// // //   })

// // //   useEffect(() => {
// // //     if (categoryId && customerData?.length) {
// // //       const category = customerData.find(item => item.id === categoryId)
// // //       if (category) {
// // //         setValue('categoryName', category.categoryName)
// // //         setValue('parentCategory', category.parentCategoryId || '')
// // //         setValue('status', category.status === 'true' ? 'Published' : 'Inactive')
// // //       }
// // //     } else {
// // //       resetForm()
// // //     }
// // //   }, [categoryId, customerData, setValue, resetForm])

// // //   const onSubmit = async data => {
// // //     if (!data.categoryName || !data.status) {
// // //       setApiError('Category name and status are required.')
// // //       return
// // //     }

// // //     setLoading(true)
// // //     setApiError(null)

// // //     try {
// // //       const payload = {
// // //         category_name: data.status,
       
// // //       }

// // //       let response
// // //       if (categoryId) {
// // //         response = await axiosInstance.put(`/status/${categoryId}`, payload)
// // //       } else {
// // //         response = await axiosInstance.post('/status', payload)
// // //       }

// // //       const resData = response.data?.data

// // //       if (response.status === 200 || response.data?.success) {
// // //         const updatedCategory = {
// // //           id: resData._id,
// // //           categoryName: resData.status,
// // //           parentCategory: resData.parent_category?.category_name || 'None',
// // //           parentCategoryId: resData.parent_category?._id || null,
// // //           status: resData.status.toString(),
// // //           createdBy: resData.created_by?.user_name || 'Unknown',
// // //           createdDate: resData.created_date
// // //         }

// // //         setData(prev =>
// // //           categoryId
// // //             ? prev.map(item => (item.id === updatedCategory.id ? updatedCategory : item))
// // //             : [...prev, updatedCategory]
// // //         )

// // //         resetForm()
// // //         handleClose()
// // //       } else {
// // //         setApiError('Failed to save category. Please try again.')
// // //       }
// // //     } catch (error) {
// // //       console.error('Error saving category:', error)
// // //       setApiError(error.response?.data?.message || 'An error occurred while saving the category.')
// // //     } finally {
// // //       setLoading(false)
// // //     }
// // //   }

// // //   const handleReset = () => {
// // //     resetForm()
// // //     setApiError(null)
// // //     handleClose()
// // //   }

// // //   return (
// // //     <Drawer
// // //       open={open}
// // //       anchor='right'
// // //       variant='temporary'
// // //       onClose={handleReset}
// // //       ModalProps={{ keepMounted: true }}
// // //       sx={{ '& .MuiDrawer-paper': { width: { xs: 300, sm: 400 } } }}
// // //     >
// // //       <div className='flex items-center justify-between p-5'>
// // //         <Typography variant='h5'>{categoryId ? 'Edit Status' : 'Add Status'}</Typography>
// // //         <IconButton size='small' onClick={handleReset}>
// // //           <i className='ri-close-line text-2xl' />
// // //         </IconButton>
// // //       </div>
// // //       <Divider />
// // //       <PerfectScrollbar options={{ wheelPropagation: false, suppressScrollX: true }}>
// // //         <div className='p-5'>
// // //           <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-5'>
// // //             <Controller
// // //               name='categoryName'
// // //               control={control}
// // //               rules={{ required: true }}
// // //               render={({ field }) => (
// // //                 <TextField
// // //                   {...field}
// // //                   fullWidth
// // //                   label='Status Name'
// // //                   placeholder='Enter Status name'
// // //                   error={Boolean(errors.categoryName)}
// // //                   helperText={errors.categoryName ? 'This field is required.' : ''}
// // //                 />
// // //               )}
// // //             />

        

         

// // //             {apiError && (
// // //               <Typography color='error' variant='body2'>
// // //                 {apiError}
// // //               </Typography>
// // //             )}

// // //             <div className='flex items-center gap-4'>
// // //               <Button variant='contained' type='submit' disabled={loading}>
// // //                 {loading ? <CircularProgress size={24} /> : 'Submit'}
// // //               </Button>
// // //               <Button variant='outlined' color='secondary' onClick={handleReset}>
// // //                 Cancel
// // //               </Button>
// // //             </div>
// // //           </form>
// // //         </div>
// // //       </PerfectScrollbar>
// // //     </Drawer>
// // //   )
// // // }

// // // export default StatusEditDrawer
// // // 'use client'

// // 'use client'

// // import { useState, useEffect } from 'react'
// // import {
// //   Button,
// //   Drawer,
// //   Divider,
// //   IconButton,
// //   TextField,
// //   Typography,
// //   CircularProgress
// // } from '@mui/material'
// // import PerfectScrollbar from 'react-perfect-scrollbar'
// // import { useForm, Controller } from 'react-hook-form'
// // import axiosInstance from '@/utils/axiosinstance'

// // const StatusEditDrawer = ({ open, handleClose, setData, customerData, categoryId }) => {
// //   const [loading, setLoading] = useState(false)
// //   const [apiError, setApiError] = useState(null)

// //   const {
// //     control,
// //     reset: resetForm,
// //     handleSubmit,
// //     formState: { errors },
// //     setValue
// //   } = useForm({
// //     defaultValues: {
// //       status: ''
// //     }
// //   })

// //   // Prefill form when editing
// //   useEffect(() => {
// //     if (categoryId && customerData?.length) {
// //       const item = customerData.find(entry => entry.id === categoryId)
// //       if (item) {
// //         setValue('status', item.categoryName || '')
// //       }
// //     } else {
// //       resetForm()
// //     }
// //   }, [categoryId, customerData, setValue, resetForm])

// //   const onSubmit = async data => {
// //     if (!data.status) {
// //       setApiError('Status is required.')
// //       return
// //     }

// //     setLoading(true)
// //     setApiError(null)

// //     try {
// //       const payload = { status: data.status }

// //       const response = await axiosInstance.put(`/status/${categoryId}`, payload)
// //       const resData = response.data?.data

// //       if (response.status === 200 && resData) {
// //         // Build updated item (same shape as list expects)
// //         const updatedItem = {
// //           _id: resData._id,
// //           status: resData.status,
// //           parent_category: resData.parent_category || null,
// //           created_by: resData.created_by || { user_name: 'Unknown' },
// //           created_date: resData.updated_date || new Date().toISOString()
// //         }

// //         setData(updatedItem)

// //         resetForm()
// //         handleClose()
// //       } else {
// //         setApiError('Failed to update status. Please try again.')
// //       }
// //     } catch (error) {
// //       console.error('Error updating status:', error)
// //       setApiError(error.response?.data?.message || 'Something went wrong.')
// //     } finally {
// //       setLoading(false)
// //     }
// //   }

// //   const handleReset = () => {
// //     resetForm()
// //     setApiError(null)
// //     handleClose()
// //   }

// //   return (
// //     <Drawer
// //       open={open}
// //       anchor='right'
// //       variant='temporary'
// //       onClose={handleReset}
// //       ModalProps={{ keepMounted: true }}
// //       sx={{ '& .MuiDrawer-paper': { width: { xs: 300, sm: 400 } } }}
// //     >
// //       <div className='flex items-center justify-between p-5'>
// //         <Typography variant='h5'>Edit Status</Typography>
// //         <IconButton size='small' onClick={handleReset}>
// //           <i className='ri-close-line text-2xl' />
// //         </IconButton>
// //       </div>
// //       <Divider />
// //       <PerfectScrollbar options={{ wheelPropagation: false, suppressScrollX: true }}>
// //         <div className='p-5'>
// //           <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-5'>
// //             <Controller
// //               name='status'
// //               control={control}
// //               rules={{ required: true }}
// //               render={({ field }) => (
// //                 <TextField
// //                   {...field}
// //                   fullWidth
// //                   label='Status'
// //                   placeholder='Enter status (e.g. Active, Inactive)'
// //                   error={Boolean(errors.status)}
// //                   helperText={errors.status ? 'This field is required.' : ''}
// //                 />
// //               )}
// //             />

// //             {apiError && (
// //               <Typography color='error' variant='body2'>
// //                 {apiError}
// //               </Typography>
// //             )}

// //             <div className='flex items-center gap-4'>
// //               <Button variant='contained' type='submit' disabled={loading}>
// //                 {loading ? <CircularProgress size={24} /> : 'Submit'}
// //               </Button>
// //               <Button variant='outlined' color='secondary' onClick={handleReset}>
// //                 Cancel
// //               </Button>
// //             </div>
// //           </form>
// //         </div>
// //       </PerfectScrollbar>
// //     </Drawer>
// //   )
// // }

// // export default StatusEditDrawer
// 'use client'

// import { useState, useEffect } from 'react'
// import {
//   Button,
//   Drawer,
//   Divider,
//   IconButton,
//   TextField,
//   Typography,
//   CircularProgress
// } from '@mui/material'
// import PerfectScrollbar from 'react-perfect-scrollbar'
// import { useForm, Controller } from 'react-hook-form'
// import axiosInstance from '@/utils/axiosinstance'
// import { toast, ToastContainer } from 'react-toastify'
// import 'react-toastify/dist/ReactToastify.css'

// const StatusEditDrawer = ({ open, handleClose, setData, customerData, categoryId }) => {
//   const [loading, setLoading] = useState(false)
//   const [apiError, setApiError] = useState(null)

//   const {
//     control,
//     reset: resetForm,
//     handleSubmit,
//     formState: { errors },
//     setValue
//   } = useForm({
//     defaultValues: {
//       status: ''
//     }
//   })

//   useEffect(() => {
//     if (categoryId && customerData?.length) {
//       const item = customerData.find(entry => entry.id === categoryId)
//       if (item) {
//         setValue('status', item.categoryName || '')
//       }
//     } else {
//       resetForm()
//     }
//   }, [categoryId, customerData, setValue, resetForm])

//   const onSubmit = async data => {
//     if (!data.status) {
//       setApiError('Status cannot be empty.')
//       return
//     }

//     setLoading(true)
//     setApiError(null)

//     try {
//       const payload = { status: data.status }

//       const response = await axiosInstance.put(`/status/${categoryId}`, payload)
//       const resData = response.data?.data

//       if (response.status === 200 && resData) {
//         const updatedItem = {
//           _id: resData._id,
//           status: resData.status,
//           parent_category: resData.parent_category || null,
//           created_by: resData.created_by || { user_name: 'Unknown' },
//           created_date: resData.updated_date || new Date().toISOString()
//         }

//         setData(updatedItem)
//         toast.success('Status updated successfully!')
//         resetForm()
//         handleClose()
//       } else {
//         toast.error('Failed to update status. Please try again.')
//       }
//     } catch (error) {
//       console.error('Error updating status:', error)
//       toast.error(error.response?.data?.message || 'Something went wrong while updating.')
//     } finally {
//       setLoading(false)
//     }
//   }

//   const handleReset = () => {
//     resetForm()
//     setApiError(null)
//     handleClose()
//   }

//   return (
//     <>
//       <Drawer
//         open={open}
//         anchor='right'
//         variant='temporary'
//         onClose={handleReset}
//         ModalProps={{ keepMounted: true }}
//         sx={{ '& .MuiDrawer-paper': { width: { xs: 300, sm: 400 } } }}
//       >
//         <div className='flex items-center justify-between p-5'>
//           <Typography variant='h5'>Edit Status</Typography>
//           <IconButton size='small' onClick={handleReset}>
//             <i className='ri-close-line text-2xl' />
//           </IconButton>
//         </div>
//         <Divider />
//         <PerfectScrollbar options={{ wheelPropagation: false, suppressScrollX: true }}>
//           <div className='p-5'>
//             <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-5'>
//               <Controller
//                 name='status'
//                 control={control}
//                 rules={{
//                   required: 'Status cannot be empty.',
//                   maxLength: {
//                     value: 50,
//                     message: 'Status must not exceed 50 characters.'
//                   }
//                 }}
//                 render={({ field }) => (
//                   <TextField
//                     {...field}
//                     fullWidth
//                     label='Status'
//                     placeholder='Enter status (e.g. Active, Inactive)'
//                     error={Boolean(errors.status)}
//                     helperText={errors.status?.message}
//                   />
//                 )}
//               />

//               {apiError && (
//                 <Typography color='error' variant='body2'>
//                   {apiError}
//                 </Typography>
//               )}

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

//       <ToastContainer position='top-right' autoClose={3000} />
//     </>
//   )
// }

// export default StatusEditDrawer
'use client'

import { useState, useEffect } from 'react'
import {
  Button,
  Drawer,
  Divider,
  IconButton,
  TextField,
  Typography,
  CircularProgress
} from '@mui/material'
import PerfectScrollbar from 'react-perfect-scrollbar'
import { useForm, Controller } from 'react-hook-form'
import axiosInstance from '@/utils/axiosinstance'
import { toast, ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const StatusEditDrawer = ({ open, handleClose, setData, customerData, categoryId }) => {
  const [loading, setLoading] = useState(false)
  const [apiError, setApiError] = useState(null)
  const [originalStatus, setOriginalStatus] = useState('')

  const {
    control,
    reset: resetForm,
    handleSubmit,
    formState: { errors },
    setValue
  } = useForm({
    defaultValues: {
      status: ''
    }
  })

  useEffect(() => {
    if (categoryId && customerData?.length) {
      const item = customerData.find(entry => entry.id === categoryId)
      if (item) {
        setValue('status', item.categoryName || '')
        setOriginalStatus(item.categoryName || '')
      }
    } else {
      resetForm()
      setOriginalStatus('')
    }
  }, [categoryId, customerData, setValue, resetForm])

  const onSubmit = async data => {
    if (!data.status) {
      setApiError('Status cannot be empty.')
      return
    }

    // Check if no changes
    if (data.status.trim() === originalStatus.trim()) {
      toast.info('No fields to update')
      return
    }

    setLoading(true)
    setApiError(null)

    try {
      const payload = { status: data.status.trim() }

      const response = await axiosInstance.put(`/status/${categoryId}`, payload)
      const resData = response.data?.data

      if (response.status === 200 && resData) {
        const updatedItem = {
          _id: resData._id,
          status: resData.status,
          parent_category: resData.parent_category || null,
          created_by: resData.created_by || { user_name: 'Unknown' },
          created_date: resData.updated_date || new Date().toISOString()
        }

        setData(updatedItem)
        toast.success('Status updated successfully!')
        resetForm()
        setOriginalStatus(resData.status)
        handleClose()
      } else {
        toast.error('Failed to update status. Please try again.')
      }
    } catch (error) {
      console.error('Error updating status:', error)
      toast.error(error.response?.data?.message || 'Something went wrong while updating.')
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    resetForm()
    setApiError(null)
    setOriginalStatus('')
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
          <Typography variant='h5'>Edit Status</Typography>
          <IconButton size='small' onClick={handleReset}>
            <i className='ri-close-line text-2xl' />
          </IconButton>
        </div>
        <Divider />
        <PerfectScrollbar options={{ wheelPropagation: false, suppressScrollX: true }}>
          <div className='p-5'>
            <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-5'>
              <Controller
                name='status'
                control={control}
                rules={{
                  required: 'Status cannot be empty.',
                  maxLength: {
                    value: 50,
                    message: 'Status must not exceed 50 characters.'
                  }
                }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label='Status'
                    placeholder='Enter status (e.g. Active, Inactive)'
                    error={Boolean(errors.status)}
                    helperText={errors.status?.message}
                  />
                )}
              />

              {apiError && (
                <Typography color='error' variant='body2'>
                  {apiError}
                </Typography>
              )}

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

      <ToastContainer position='top-right' autoClose={3000} />
    </>
  )
}

export default StatusEditDrawer
