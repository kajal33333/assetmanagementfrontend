// // React Imports
// import { useState } from 'react'

// // MUI Imports
// import Button from '@mui/material/Button'
// import Drawer from '@mui/material/Drawer'
// import Divider from '@mui/material/Divider'
// import FormControl from '@mui/material/FormControl'
// import IconButton from '@mui/material/IconButton'
// import InputLabel from '@mui/material/InputLabel'
// import MenuItem from '@mui/material/MenuItem'
// import Select from '@mui/material/Select'
// import Switch from '@mui/material/Switch'
// import TextField from '@mui/material/TextField'
// import FormHelperText from '@mui/material/FormHelperText'
// import Typography from '@mui/material/Typography'

// // Third-party Imports
// import PerfectScrollbar from 'react-perfect-scrollbar'
// import { useForm, Controller } from 'react-hook-form'

// export const country = {
//   india: { country: 'India' },
//   australia: { country: 'Australia' },
//   france: { country: 'France' },
//   brazil: { country: 'Brazil' },
//   us: { country: 'United States' },
//   china: { country: 'China' }
// }

// // Vars
// const initialData = {
//   contact: '',
//   address1: '',
//   address2: '',
//   town: '',
//   state: '',
//   postcode: ''
// }

// const ConditionEditDrawer = props => {
//   const [status, setStatus] = useState('');

//   const { open, handleClose, setData, customerData } = props

//   // States
//   const [formData, setFormData] = useState(initialData)

//   // Hooks
//   const {
//     control,
//     reset: resetForm,
//     handleSubmit,
//     formState: { errors }
//   } = useForm({
//     defaultValues: {
//       fullName: '',
//       email: '',
//       country: ''
//     }
//   })

//   const onSubmit = data => {
//     const newData = {
//       id: (customerData?.length && customerData?.length + 1) || 1,
//       customer: data.fullName,
//       customerId: customerData?.[Math.floor(Math.random() * 100) + 1].customerId ?? '1',
//       email: data.email,
//       country: `${country[data.country].country}`,
//       countryCode: 'st',
//       countryFlag: `/images/cards/${data.country}.png`,
//       order: Math.floor(Math.random() * 1000) + 1,
//       totalSpent: Math.floor(Math.random() * (1000000 - 100) + 100) / 100,
//       avatar: `/images/avatars/${Math.floor(Math.random() * 8) + 1}.png`
//     }

//     setData([...(customerData ?? []), newData])
//     resetForm({ fullName: '', email: '', country: '' })
//     setFormData(initialData)
//     handleClose()
//   }

//   const handleReset = () => {
//     handleClose()
//     resetForm({ fullName: '', email: '', country: '' })
//     setFormData(initialData)
//   }

//   return (
//     <Drawer
//       open={open}
//       anchor='right'
//       variant='temporary'
//       onClose={handleReset}
//       ModalProps={{ keepMounted: true }}
//       sx={{ '& .MuiDrawer-paper': { width: { xs: 300, sm: 400 } } }}
//     >
//       <div className='flex items-center justify-between p-5'>
//         <Typography variant='h5'>Edit Condition</Typography>
//         <IconButton size='small' onClick={handleReset}>
//           <i className='ri-close-line text-2xl' />
//         </IconButton>
//       </div>
//       <Divider />
//       <PerfectScrollbar options={{ wheelPropagation: false, suppressScrollX: true }}>
//         <div className='p-5'>
//           <form onSubmit={handleSubmit(data => onSubmit(data))} className='flex flex-col gap-5'>

//             <Controller
//               name='fullName'
//               control={control}
//               rules={{ required: true }}
//               render={({ field }) => (
//                 <TextField
//                   {...field}
//                   fullWidth
//                   label='Condition Name'
//                   placeholder=''
//                   {...(errors.fullName && { error: true, helperText: 'This field is required.' })}
//                 />
//               )}
//             />

//             <FormControl fullWidth>
//               <InputLabel id='country' error={Boolean(errors.country)}></InputLabel>

//               <FormControl fullWidth className=''>
//                 <InputLabel id='status-select'>Status</InputLabel>
//                 <Select
//                   fullWidth
//                   id='select-status'
//                   label='Status'
//                   value={status}
//                   onChange={e => setStatus(e.target.value)}
//                   labelId='status-select'
//                 >
//                   <MenuItem value=''>Select Status</MenuItem>
//                   <MenuItem value='Scheduled'>Scheduled</MenuItem>
//                   <MenuItem value='Published'>Publish</MenuItem>
//                   <MenuItem value='Inactive'>Inactive</MenuItem>
//                 </Select>
//               </FormControl>
//               {errors.country && <FormHelperText error>This field is required.</FormHelperText>}
//             </FormControl>

//             <div className='flex items-center gap-4'>
//               <Button variant='contained' type='submit'>
//                 Submit
//               </Button>
//               {/* <Button variant='outlined' color='error' type='reset' onClick={handleReset}>
//                 Discard
//               </Button> */}
//             </div>
//           </form>
//         </div>
//       </PerfectScrollbar>
//     </Drawer>
//   )
// }

// export default ConditionEditDrawer
'use client'

// React Imports
import { useEffect, useState } from 'react'

// MUI Imports
import Button from '@mui/material/Button'
import Drawer from '@mui/material/Drawer'
import Divider from '@mui/material/Divider'
import FormControl from '@mui/material/FormControl'
import IconButton from '@mui/material/IconButton'
import InputLabel from '@mui/material/InputLabel'
import MenuItem from '@mui/material/MenuItem'
import Select from '@mui/material/Select'
import TextField from '@mui/material/TextField'
import FormHelperText from '@mui/material/FormHelperText'
import Typography from '@mui/material/Typography'

// Third-party Imports
import PerfectScrollbar from 'react-perfect-scrollbar'
import { useForm, Controller } from 'react-hook-form'
import { toast } from 'react-toastify'
import axiosInstance from '@/utils/axiosinstance'

// Initial Data
const initialData = {
  conditionName: '',
  status: ''
}

const ConditionEditDrawer = ({ open, handleClose, setData, customerData, categoryId, refreshData }) => {
  // States
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Hooks
  const {
    control,
    reset: resetForm,
    handleSubmit,
    formState: { errors },
    setValue
  } = useForm({
    defaultValues: initialData
  })
  const instance = axiosInstance()
  // Pre-populate form with existing condition data
  useEffect(() => {
    if (categoryId && customerData) {
      const conditionData = customerData.find(item => item.id === categoryId)
      if (conditionData) {
        setValue('conditionName', conditionData.conditionName || 'N/A')
        setValue('status', conditionData.status ? 'Active' : 'Inactive')
      } else {
        resetForm(initialData)
      }
    }
  }, [categoryId, customerData, setValue, resetForm])

  const onSubmit = async data => {
    if (!categoryId) {
      toast.error('Invalid condition ID')
      return
    }

    // Client-side validation for duplicate condition
    const isDuplicate = customerData?.some(
      item => item.conditionName.toLowerCase() === data.conditionName.toLowerCase() && item.id !== categoryId
    )
    if (isDuplicate) {
      toast.error('Condition already exists')
      return
    }

    setIsSubmitting(true)
    try {
      // Find existing condition data
      const existingCondition = customerData.find(item => item.id === categoryId) || {}

      // Build payload with only changed fields
      const payload = {}
      if (data.conditionName !== (existingCondition.conditionName || 'N/A')) {
        payload.condition = data.conditionName
      }
      if ((data.status === 'Active') !== existingCondition.status) {
        payload.status = data.status === 'Active'
      }

      // Skip API call if no changes
      if (Object.keys(payload).length === 0) {
        toast.success('Condition updated successfully')
        handleReset()
        return
      }

      const response = await axiosInstance.put(`/condition/${categoryId}`, payload)
      if (response.status === 200) {
        const responseData = response.data.data || response.data
        refreshData()
        toast.success(response.data.message)
        handleReset()
      } else {
        toast.error(response.data.message)
      }
    } catch (error) {
      const errorMessage = error.response?.data?.message || error.message || 'Unknown error'
      console.error('Error updating condition:', {
        message: errorMessage,
        status: error.response?.status,
        response: error.response?.data
      })
      if (error.response?.status === 400 && errorMessage === 'Condition already exists') {
        toast.error(response.data.message)
      } else if (error.response?.status === 401) {
        toast.error(response.data.message)
      } else {
        toast.error(`Failed to update condition: ${errorMessage}`)
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleReset = () => {
    resetForm(initialData)
    handleClose()
  }

  return (
    <Drawer
      open={open}
      anchor='right'
      variant='temporary'
      onClose={handleReset}
      ModalProps={{ keepMounted: true }}
      sx={{ '& .MuiDrawer-paper': { width: { xs: 300, sm: 400 } } }}
    >
      <div className='flex items-center justify-between p-5'>
        <Typography variant='h5'>Edit Condition</Typography>
        <IconButton size='small' onClick={handleReset} aria-label='Close drawer'>
          <i className='ri-close-line text-2xl' />
        </IconButton>
      </div>
      <Divider />
      <PerfectScrollbar options={{ wheelPropagation: false, suppressScrollX: true }}>
        <div className='p-5'>
          <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-5'>
            <Controller
              name='conditionName'
              control={control}
              rules={{ required: 'Condition name is required' }}
              render={({ field }) => (
                <FormControl fullWidth error={Boolean(errors.conditionName)}>
                  <InputLabel id='conditionName-select'>Condition Name</InputLabel>
                  <Select
                    {...field}
                    id='select-conditionName'
                    label='Condition Name'
                    labelId='conditionName-select'
                    aria-describedby={errors.conditionName ? 'conditionName-error' : undefined}
                  >
                    <MenuItem value='good'>Good</MenuItem>
                    <MenuItem value='poor'>Poor</MenuItem>
                    <MenuItem value='new'>New</MenuItem>
                    <MenuItem value='damaged'>Damaged</MenuItem>
                  </Select>
                  {errors.conditionName && (
                    <FormHelperText id='conditionName-error'>{errors.conditionName.message}</FormHelperText>
                  )}
                </FormControl>
              )}
            />
            <Controller
              name='status'
              control={control}
              rules={{ required: 'Status is required' }}
              render={({ field }) => (
                <FormControl fullWidth error={Boolean(errors.status)}>
                  <InputLabel id='status-select'>Status</InputLabel>
                  <Select
                    {...field}
                    id='select-status'
                    label='Status'
                    labelId='status-select'
                    aria-describedby={errors.status ? 'status-error' : undefined}
                  >
                    <MenuItem value='Active'>Active</MenuItem>
                    <MenuItem value='Inactive'>Inactive</MenuItem>
                  </Select>
                  {errors.status && <FormHelperText id='status-error'>{errors.status.message}</FormHelperText>}
                </FormControl>
              )}
            />
            <div className='flex items-center gap-4'>
              <Button variant='contained' type='submit' disabled={isSubmitting} aria-label='Submit condition'>
                {isSubmitting ? 'Updating...' : 'Update'}
              </Button>
              <Button
                variant='outlined'
                color='error'
                onClick={handleReset}
                disabled={isSubmitting}
                aria-label='Discard'
              >
                cancel
              </Button>
            </div>
          </form>
        </div>
      </PerfectScrollbar>
    </Drawer>
  )
}

export default ConditionEditDrawer
