
// 'use client'

// import { useEffect, useState } from 'react'
// import {
//   Button,
//   Drawer,
//   Divider,
//   IconButton,
//   TextField,
//   Typography,
//   CircularProgress,
//   FormControl,
//   InputLabel,
//   Select,
//   MenuItem,
//   FormHelperText
// } from '@mui/material'
// import PerfectScrollbar from 'react-perfect-scrollbar'
// import { useForm, Controller } from 'react-hook-form'
// import axiosInstance from '@/utils/axiosinstance'
// import { toast, ToastContainer } from 'react-toastify'
// import 'react-toastify/dist/ReactToastify.css'

// const DepartmentEditDrawer = ({ open, handleClose, setData, customerData, categoryId }) => {
//   const [loading, setLoading] = useState(false)

//   const {
//     control,
//     reset: resetForm,
//     handleSubmit,
//     formState: { errors },
//     setValue
//   } = useForm({
//     defaultValues: {
//       departmentName: '',
//       status: ''
//     }
//   })

//   // Load current data on open
//   useEffect(() => {
//     if (categoryId && customerData?.length) {
//       const department = customerData.find(item => item.id === categoryId)
//       if (department) {
//         setValue('departmentName', department.departmentName)

//         const normalizedStatus =
//           department.status === 'true' || department.status === true ? 'Active' : 'Inactive'
//         setValue('status', normalizedStatus)
//       }
//     } else {
//       resetForm()
//     }
//   }, [categoryId, customerData, setValue, resetForm])

//   const onSubmit = async data => {
//     if (!data.departmentName || !data.status) {
//       toast.error('Department name and status are required.')
//       return
//     }

//      if (
//           originalData &&
//           data.categoryName === originalData.categoryName &&
//           (data.parentCategory || '') === (originalData.parentCategory || '') &&
//           data.status === originalData.status
//         ) {
//           toast.info('No fields to update')
//           return
//         }
//     setLoading(true)

//     try {
//       const payload = {
//         department: data.departmentName.trim(),
//         status: data.status === 'Active'
//       }

//       const response = await axiosInstance.put(`/dept/${categoryId}`, payload)

//       if (response.data?.status === 200) {
//         const updatedDepartment = {
//           id: response.data.data._id,
//           department: response.data.data.department,
//           status: response.data.data.status.toString(),
//           createdBy: response.data.data.created_by?.user_name || 'Unknown',
//           createdDate: response.data.data.created_date,
//           updatedDate: response.data.data.updated_date
//         }

//         setData(updatedDepartment)
//         toast.success('Department updated successfully!')
//         resetForm()
//         handleClose()
//       } else {
//         toast.error('Failed to update department. Please try again.')
//       }
//     } catch (error) {
//       console.error('Error updating department:', error)
//       toast.error(error.response?.data?.message || 'An error occurred while updating the department.')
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
//       <Drawer
//         open={open}
//         anchor='right'
//         variant='temporary'
//         onClose={handleReset}
//         ModalProps={{ keepMounted: true }}
//         sx={{ '& .MuiDrawer-paper': { width: { xs: 300, sm: 400 } } }}
//       >
//         <div className='flex items-center justify-between p-5'>
//           <Typography variant='h5'>Edit Department</Typography>
//           <IconButton size='small' onClick={handleReset}>
//             <i className='ri-close-line text-2xl' />
//           </IconButton>
//         </div>
//         <Divider />
//         <PerfectScrollbar options={{ wheelPropagation: false, suppressScrollX: true }}>
//           <div className='p-5'>
//             <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-5'>
//               <Controller
//                 name='departmentName'
//                 control={control}
//                 rules={{
//                   required: 'This field is required.',
//                   maxLength: { value: 50, message: 'Cannot exceed 50 characters.' }
//                 }}
//                 render={({ field }) => (
//                   <TextField
//                     {...field}
//                     fullWidth
//                     label='Department Name'
//                     placeholder='Enter department name'
//                     error={Boolean(errors.departmentName)}
//                     helperText={errors.departmentName?.message}
//                   />
//                 )}
//               />

//               <FormControl fullWidth error={Boolean(errors.status)}>
//                 <InputLabel id='status-label'>Status</InputLabel>
//                 <Controller
//                   name='status'
//                   control={control}
//                   rules={{ required: 'Status is required.' }}
//                   render={({ field }) => (
//                     <Select {...field} labelId='status-label' label='Status'>
//                       <MenuItem value='Active'>Active</MenuItem>
//                       <MenuItem value='Inactive'>Inactive</MenuItem>
//                     </Select>
//                   )}
//                 />
//                 {errors.status && <FormHelperText>{errors.status?.message}</FormHelperText>}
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

//       {/* Toast Notification */}
//       <ToastContainer position='top-right' autoClose={3000} hideProgressBar={false} />
//     </>
//   )
// }

// export default DepartmentEditDrawer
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
import axiosInstance from '@/utils/axiosinstance'
import { toast, ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const DepartmentEditDrawer = ({ open, handleClose, setData, customerData, categoryId }) => {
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
      departmentName: '',
      status: ''
    }
  })

  useEffect(() => {
    if (categoryId && customerData?.length) {
      const department = customerData.find(item => item.id === categoryId)
      if (department) {
        const normalizedStatus = department.status === 'true' || department.status === true ? 'Active' : 'Inactive'

        setOriginalData({
          departmentName: department.departmentName,
          status: normalizedStatus
        })

        setValue('departmentName', department.departmentName)
        setValue('status', normalizedStatus)
      }
    } else {
      resetForm()
      setOriginalData(null)
    }
  }, [categoryId, customerData, setValue, resetForm])

  const onSubmit = async data => {
    if (!data.departmentName || !data.status) {
      toast.error('Department name and status are required.')
      return
    }

    if (
      originalData &&
      data.departmentName.trim() === originalData.departmentName.trim() &&
      data.status === originalData.status
    ) {
      toast.info('No fields to update')
      return
    }

    setLoading(true)

    try {
      const payload = {
        department: data.departmentName.trim(),
        status: data.status === 'Active'
      }

      const response = await axiosInstance.put(`/dept/${categoryId}`, payload)

      if (response.data?.status === 200) {
        const updatedDepartment = {
          id: response.data.data._id,
          department: response.data.data.department,
          status: response.data.data.status.toString(),
          createdBy: response.data.data.created_by?.user_name || 'Unknown',
          createdDate: response.data.data.created_date,
          updatedDate: response.data.data.updated_date
        }

        setData(updatedDepartment)
        toast.success('Department updated successfully!')
        resetForm()
        handleClose()
      } else {
        toast.error('Failed to update department. Please try again.')
      }
    } catch (error) {
      console.error('Error updating department:', error)
      toast.error(error.response?.data?.message || 'An error occurred while updating the department.')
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
      <Drawer
        open={open}
        anchor='right'
        variant='temporary'
        onClose={handleReset}
        ModalProps={{ keepMounted: true }}
        sx={{ '& .MuiDrawer-paper': { width: { xs: 300, sm: 400 } } }}
      >
        <div className='flex items-center justify-between p-5'>
          <Typography variant='h5'>Edit Department</Typography>
          <IconButton size='small' onClick={handleReset}>
            <i className='ri-close-line text-2xl' />
          </IconButton>
        </div>
        <Divider />
        <PerfectScrollbar options={{ wheelPropagation: false, suppressScrollX: true }}>
          <div className='p-5'>
            <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-5'>
              <Controller
                name='departmentName'
                control={control}
                rules={{
                  required: 'This field is required.',
                  maxLength: { value: 50, message: 'Cannot exceed 50 characters.' }
                }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label='Department Name'
                    placeholder='Enter department name'
                    error={Boolean(errors.departmentName)}
                    helperText={errors.departmentName?.message}
                  />
                )}
              />

              <FormControl fullWidth error={Boolean(errors.status)}>
                <InputLabel id='status-label'>Status</InputLabel>
                <Controller
                  name='status'
                  control={control}
                  rules={{ required: 'Status is required.' }}
                  render={({ field }) => (
                    <Select {...field} labelId='status-label' label='Status'>
                      <MenuItem value='Active'>Active</MenuItem>
                      <MenuItem value='Inactive'>Inactive</MenuItem>
                    </Select>
                  )}
                />
                {errors.status && <FormHelperText>{errors.status?.message}</FormHelperText>}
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

      <ToastContainer position='top-right' autoClose={3000} hideProgressBar={false} />
    </>
  )
}

export default DepartmentEditDrawer
