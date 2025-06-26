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

// const AssetEditModalDrawer = props => {
//   // Props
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
//         <Typography variant='h5'>Edit Category</Typography>
//         <IconButton size='small' onClick={handleReset}>
//           <i className='ri-close-line text-2xl' />
//         </IconButton>
//       </div>
//       <Divider />
//       <PerfectScrollbar options={{ wheelPropagation: false, suppressScrollX: true }}>
//         <div className='p-5'>
//           <form onSubmit={handleSubmit(data => onSubmit(data))} className='flex flex-col gap-5'>
//             {/* <Typography color='text.primary' className='font-medium'>
//               Basic Information
//             </Typography> */}
//             <Controller
//               name='fullName'
//               control={control}
//               rules={{ required: true }}
//               render={({ field }) => (
//                 <TextField
//                   {...field}
//                   fullWidth
//                   label='Modal Name'
//                   placeholder=''
//                   {...(errors.fullName && { error: true, helperText: 'This field is required.' })}
//                 />
//               )}
//             />

//             <FormControl fullWidth>
//               <InputLabel id='brand' error={Boolean(errors.country)}></InputLabel>
//               <Controller
//                 name=''
//                 control={control}
//                 rules={{ required: true }}
//                 render={({ field }) => (
//                   <FormControl fullWidth>
//                     <InputLabel id='category-select'>Brand</InputLabel>
//                     <Select label='Parent Category*' {...field} error={Boolean(errors.country)}>
//                       <MenuItem value=''>Select Category</MenuItem>
//                       <MenuItem value='Accessories'>Accessories</MenuItem>
//                       <MenuItem value='Home Decor'>Home Decor</MenuItem>
//                       <MenuItem value='Electronics'>Electronics</MenuItem>
//                       <MenuItem value='Shoes'>Shoes</MenuItem>
//                       <MenuItem value='Office'>Office</MenuItem>
//                     </Select>
//                   </FormControl>
//                 )}
//               />
//               <FormControl fullWidth className='mt-5'>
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

// export default AssetEditModalDrawer
'use client'

// React Imports
import { useState, useEffect } from 'react'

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

// Vars
const initialData = {
  modelName: '',
  brandId: '',
  status: ''
}

const AssetEditModalDrawer = ({ open, handleClose, setData, customerData, categoryId }) => {
  // States
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [brands, setBrands] = useState([])

  // Hooks
  const {
    control,
    reset,
    handleSubmit,
    setValue,
    formState: { errors }
  } = useForm({
    defaultValues: initialData
  })
  const instance = axiosInstance()
  // Fetch model details and brands
  useEffect(() => {
    const fetchData = async () => {
      if (open && categoryId) {
        try {
          // Fetch model details
          const modelResponse = await axiosInstance.get(`model/${categoryId}`)
          if (modelResponse.status === 200 && modelResponse.data?.data) {
            const model = modelResponse.data.data
            setValue('modelName', model.model_name || '')
            setValue('brandId', model.brand?._id || '')
            setValue('status', model.status ? 'Published' : 'Inactive')
          } else {
            toast.error('Failed to fetch model details')
            reset(initialData)
          }

          // Fetch brands for dropdown
          const brandResponse = await axiosInstance.get('brand/all')
          if (brandResponse.status === 200 && Array.isArray(brandResponse.data?.data)) {
            setBrands(brandResponse.data.data)
          } else {
            toast.error('Failed to fetch brands')
          }
        } catch (error) {
          console.error('Error fetching data:', error)
          const errorMessage = error.response?.data?.message || error.message || 'Unknown error'
          if (error.response?.status === 401) {
            toast.error('Session expired. Please log in again.')
          } else {
            toast.error(`Failed to fetch data: ${errorMessage}`)
          }
          reset(initialData)
        }
      }
    }
    fetchData()
  }, [open, categoryId, setValue, reset])

  const onSubmit = async data => {
    setIsSubmitting(true)
    const payload = {
      model_name: data.modelName,
      brand: data.brandId,
      status: data.status === 'Published'
    }

    try {
      const response = await axiosInstance.put(`/model/${categoryId}`, payload)
      if (response.data.status === 200) {
        const responseData = response.data.data || response.data
        const brandObj = brands.find(b => b._id === data.brandId) || responseData.brand

        const updatedModel = {
          id: responseData._id || categoryId,
          modelName: responseData.model_name || data.modelName,
          brandName: brandObj?.name || responseData.brand?.name || 'N/A',
          status: responseData.status != null ? responseData.status : data.status === 'Published',
          createdBy: responseData.created_by?.user_name || 'Unknown',
          createdDate: responseData.created_date || new Date().toISOString()
        }

        // Update parent component's data
        setData(prevData => prevData.map(item => (item.id === categoryId ? updatedModel : item)))

        toast.success(response.data.message)
        handleReset()
      } else {
        toast.error(response.data.message)
      }
    } catch (error) {
      console.error('Error updating model:', error)
      const errorMessage = error.response?.data?.message || error.message || 'Unknown error'
      if (error.response?.status === 401) {
        toast.error('Session expired. Please log in again.')
      } else {
        toast.error(`Failed to update model: ${errorMessage}`)
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleReset = () => {
    reset(initialData)
    setBrands([])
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
        <Typography variant='h5'>Edit Model</Typography>
        <IconButton size='small' onClick={handleReset}>
          <i className='ri-close-line text-2xl' />
        </IconButton>
      </div>
      <Divider />
      <PerfectScrollbar options={{ wheelPropagation: false, suppressScrollX: true }}>
        <div className='p-5'>
          <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-5'>
            <Controller
              name='modelName'
              control={control}
              rules={{ required: 'Model name is required' }}
              render={({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  label='Model Name'
                  placeholder='e.g., odiai13'
                  error={Boolean(errors.modelName)}
                  helperText={errors.modelName?.message}
                />
              )}
            />
            <Controller
              name='brandId'
              control={control}
              rules={{ required: 'Brand is required' }}
              render={({ field }) => (
                <FormControl fullWidth error={Boolean(errors.brandId)}>
                  <InputLabel id='brand-label'>Brand</InputLabel>
                  <Select {...field} labelId='brand-label' id='brand-select' label='Brand'>
                    <MenuItem value=''>Select Brand</MenuItem>
                    {brands.map(brand => (
                      <MenuItem key={brand._id} value={brand._id}>
                        {brand.name || 'N/A'}
                      </MenuItem>
                    ))}
                  </Select>
                  {errors.brandId && <FormHelperText>{errors.brandId.message}</FormHelperText>}
                </FormControl>
              )}
            />
            <Controller
              name='status'
              control={control}
              rules={{ required: 'Status is required' }}
              render={({ field }) => (
                <FormControl fullWidth error={Boolean(errors.status)}>
                  <InputLabel id='status-label'>Status</InputLabel>
                  <Select {...field} labelId='status-label' id='status-select' label='Status'>
                    <MenuItem value='Published'>Publish</MenuItem>
                    <MenuItem value='Inactive'>Inactive</MenuItem>
                  </Select>
                  {errors.status && <FormHelperText>{errors.status.message}</FormHelperText>}
                </FormControl>
              )}
            />
            <div className='flex items-center gap-4'>
              <Button variant='contained' type='submit' disabled={isSubmitting}>
                {isSubmitting ? 'Updating...' : 'Update'}
              </Button>
              <Button variant='outlined' color='error' onClick={handleReset}>
                Cancel
              </Button>
            </div>
          </form>
        </div>
      </PerfectScrollbar>
    </Drawer>
  )
}

export default AssetEditModalDrawer
