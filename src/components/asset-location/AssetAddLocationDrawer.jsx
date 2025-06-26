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

// const AssetAddLocationDrawer = props => {
//   // Props
//   const { open, handleClose, setData, customerData } = props

//   // States
//   const [formData, setFormData] = useState(initialData)
//   const [status, setStatus] = useState('')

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
//       country: '',
//       latitude: '',
//       longitude: ''
//     }
//   })

//   const onSubmit = data => {
//     const newData = {
//       id: (customerData?.length && customerData?.length + 1) || 1,
//       customer: data.fullName,
//       customerId: customerData?.[Math.floor(Math.random() * 100) + 1].customerId ?? '1',
//       email: data.email,
//       country: `${country[data.country]?.country || ''}`,
//       countryCode: 'st',
//       countryFlag: `/images/cards/${data.country}.png`,
//       order: Math.floor(Math.random() * 1000) + 1,
//       totalSpent: Math.floor(Math.random() * (1000000 - 100) + 100) / 100,
//       avatar: `/images/avatars/${Math.floor(Math.random() * 8) + 1}.png`,
//       latitude: data.latitude,
//       longitude: data.longitude,
//       status: status
//     }

//     setData([...(customerData ?? []), newData])
//     resetForm({
//       fullName: '',
//       email: '',
//       country: '',
//       latitude: '',
//       longitude: ''
//     })
//     setFormData(initialData)
//     setStatus('')
//     handleClose()
//   }

//   const handleReset = () => {
//     handleClose()
//     resetForm({
//       fullName: '',
//       email: '',
//       country: '',
//       latitude: '',
//       longitude: ''
//     })
//     setFormData(initialData)
//     setStatus('')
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
//         <Typography variant='h5'>Add Location</Typography>
//         <IconButton size='small' onClick={handleReset}>
//           <i className='ri-close-line text-2xl' />
//         </IconButton>
//       </div>
//       <Divider />
//       <PerfectScrollbar options={{ wheelPropagation: false, suppressScrollX: true }}>
//         <div className='p-5'>
//           <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-5'>
//             <Controller
//               name='fullName'
//               control={control}
//               rules={{ required: true }}
//               render={({ field }) => (
//                 <TextField
//                   {...field}
//                   fullWidth
//                   label='Location'
//                   {...(errors.fullName && { error: true, helperText: 'This field is required.' })}
//                 />
//               )}
//             />

//             <FormControl fullWidth>
//               <InputLabel id='category-select'>Parent Location</InputLabel>
//               <Controller
//                 name='country'
//                 control={control}
//                 rules={{ required: true }}
//                 render={({ field }) => (
//                   <Select label='Parent Location' {...field} error={Boolean(errors.country)}>
//                     <MenuItem value=''>Select Location</MenuItem>
//                     <MenuItem value='Accessories'>Accessories</MenuItem>
//                     <MenuItem value='Home Decor'>Home Decor</MenuItem>
//                     <MenuItem value='Electronics'>Electronics</MenuItem>
//                     <MenuItem value='Shoes'>Shoes</MenuItem>
//                     <MenuItem value='Office'>Office</MenuItem>
//                   </Select>
//                 )}
//               />
//               {errors.country && <FormHelperText error>This field is required.</FormHelperText>}
//             </FormControl>

//             <FormControl fullWidth>
//               <InputLabel id='status-select'>Status</InputLabel>
//               <Select
//                 fullWidth
//                 id='select-status'
//                 label='Status'
//                 value={status}
//                 onChange={e => setStatus(e.target.value)}
//                 labelId='status-select'
//               >
//                 <MenuItem value=''>Select Status</MenuItem>
//                 <MenuItem value='Scheduled'>Scheduled</MenuItem>
//                 <MenuItem value='Published'>Published</MenuItem>
//                 <MenuItem value='Inactive'>Inactive</MenuItem>
//               </Select>
//             </FormControl>

//             {/* Latitude Field */}
//             <Controller
//               name='latitude'
//               control={control}
//               rules={{ required: true }}
//               render={({ field }) => (
//                 <TextField
//                   {...field}
//                   fullWidth
//                   label='Latitude'
//                   placeholder='Enter latitude'
//                   {...(errors.latitude && { error: true, helperText: 'Latitude is required.' })}
//                 />
//               )}
//             />

//             {/* Longitude Field */}
//             <Controller
//               name='longitude'
//               control={control}
//               rules={{ required: true }}
//               render={({ field }) => (
//                 <TextField
//                   {...field}
//                   fullWidth
//                   label='Longitude'
//                   placeholder='Enter longitude'
//                   {...(errors.longitude && { error: true, helperText: 'Longitude is required.' })}
//                 />
//               )}
//             />

//             <div className='flex items-center gap-4'>
//               <Button variant='contained' type='submit'>
//                 Submit
//               </Button>
//             </div>
//           </form>
//         </div>
//       </PerfectScrollbar>
//     </Drawer>
//   )
// }

// export default AssetAddLocationDrawer
'use client'

// React Imports
import { useState, useEffect } from 'react'

// MUI Imports
import Button from '@mui/material/Button'
import Drawer from '@mui/material/Drawer'
import Divider from '@mui/material/Divider'
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import MenuItem from '@mui/material/MenuItem'
import Select from '@mui/material/Select'
import TextField from '@mui/material/TextField'
import FormHelperText from '@mui/material/FormHelperText'
import Typography from '@mui/material/Typography'
import IconButton from '@mui/material/IconButton'
import CircularProgress from '@mui/material/CircularProgress'

// Third-party Imports
import PerfectScrollbar from 'react-perfect-scrollbar'
import { useForm, Controller } from 'react-hook-form'
import { toast } from 'react-toastify'
import axiosInstance from '@/utils/axiosinstance'

// Vars
const initialData = {
  location: '',
  parentLocationId: '',
  status: '',
  location_lat: '',
  location_lng: ''
}

const AssetAddLocationDrawer = ({ open, handleClose, setData, customerData, refreshData }) => {
  // States
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isFetching, setIsFetching] = useState(false)
  const [parentLocations, setParentLocations] = useState([])

  // Hooks
  const {
    control,
    reset,
    handleSubmit,
    formState: { errors }
  } = useForm({
    defaultValues: initialData
  })
  // const instance = axiosInstance()
  // Fetch parent locations
  useEffect(() => {
    const fetchParentLocations = async () => {
      setIsFetching(true)
      try {
        const response = await axiosInstance.get('location/all')
        if (response.status === 200 && Array.isArray(response.data?.data)) {
          setParentLocations(response.data.data)
        } else {
          toast.error('Failed to fetch parent locations')
        }
      } catch (error) {
        console.error('Error fetching parent locations:', {
          message: error.response?.data?.message || error.message || 'Unknown error',
          status: error.response?.status,
          response: error.response?.data
        })
        if (error.response?.status === 401) {
          toast.error('Session expired. Please log in again.')
        } else {
          toast.error(
            `Failed to fetch parent locations: ${error.response?.data?.message || error.message || 'Unknown error'}`
          )
        }
      } finally {
        setIsFetching(false)
      }
    }

    if (open) {
      fetchParentLocations()
    }
  }, [open])

  const onSubmit = async data => {
    // Client-side validation for duplicate location
    const isDuplicate = customerData?.some(loc => loc.locationName.toLowerCase() === data.location.toLowerCase())
    if (isDuplicate) {
      toast.error('Location Already Exists')
      return
    }

    setIsSubmitting(true)
    const payload = {
      location: data.location,
      parent_location: data.parentLocationId || null,
      status: data.status === 'Active',
      location_lat: parseFloat(data.location_lat) || 0,
      location_lng: parseFloat(data.location_lng) || 0
    }

    try {
      const response = await axiosInstance.post('location', payload)
      if (response.data.status === 200) {
        const responseData = response.data.data || response.data
        const parentLocationObj = data.parentLocationId
          ? parentLocations.find(loc => loc._id === data.parentLocationId)
          : null

        refreshData() // Refresh parent component's data

        // Update parent component's data
        // setData(prevData => [...prevData, newLocation])

        // Add new location to parent locations dropdown
        setParentLocations(prevLocations => [
          ...prevLocations,
          {
            _id: responseData._id || 'N/A',
            location: responseData.location || data.location || 'N/A',
            parent_location: responseData.parent_location || null,
            status: responseData.status ?? data.status === 'Active',
            location_lat: (responseData.location_lat ?? parseFloat(data.location_lat)) || 0,
            location_lng: (responseData.location_lng ?? parseFloat(data.location_lng)) || 0,
            created_by: responseData.created_by || null,
            created_date: responseData.created_date || new Date().toISOString(),
            updated_date: responseData.updated_date || responseData.created_date || new Date().toISOString()
          }
        ])

        toast.success(response.data.message)
        handleReset()
      } else {
        toast.error(response.data.message)
      }
    } catch (error) {
      const errorMessage = error.response?.data?.message || error.message || 'Unknown error'
      console.error('Error creating location:', {
        message: errorMessage,
        status: error.response?.status,
        response: error.response?.data
      })
      if (error.response?.status === 400 && errorMessage === 'Location already exists') {
        toast.error(response.data.message)
      } else if (error.response?.status === 401) {
        toast.error('Session expired. Please log in again.')
      } else {
        toast.error(`Failed to create location: ${errorMessage}`)
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleReset = () => {
    reset(initialData)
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
        <Typography variant='h6'>Add Location</Typography>
        <IconButton onClick={handleReset} aria-label='Close drawer'>
          <i className='ri-close-line text-2xl' />
        </IconButton>
      </div>
      <Divider />
      <PerfectScrollbar options={{ wheelPropagation: false, suppressScrollX: true }}>
        {isFetching ? (
          <div className='flex justify-center items-center h-64'>
            <CircularProgress />
          </div>
        ) : (
          <div className='p-5'>
            <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-6'>
              <Controller
                name='location'
                control={control}
                rules={{ required: 'Location name is required' }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label='Location Name'
                    placeholder='e.g., Rajasthan'
                    error={Boolean(errors.location)}
                    helperText={errors.location?.message}
                    aria-describedby={errors.location ? 'location-error' : undefined}
                    id='location'
                  />
                )}
              />
              <Controller
                name='parentLocationId'
                control={control}
                render={({ field }) => (
                  <FormControl fullWidth error={Boolean(errors.parentLocationId)}>
                    <InputLabel id='parent-location-label'>Parent Location</InputLabel>
                    <Select
                      {...field}
                      labelId='parent-location-label'
                      id='parent-location-select'
                      label='Parent Location'
                      aria-describedby={errors.parentLocationId ? 'parentLocationId-error' : undefined}
                    >
                      <MenuItem value=''>None</MenuItem>
                      {parentLocations.map(loc => (
                        <MenuItem key={loc._id} value={loc._id}>
                          {loc.location || 'N/A'}
                        </MenuItem>
                      ))}
                    </Select>
                    {errors.parentLocationId && (
                      <FormHelperText id='parentLocationId-error'>{errors.parentLocationId.message}</FormHelperText>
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
                    <InputLabel id='status-label'>Status</InputLabel>
                    <Select
                      {...field}
                      labelId='status-label'
                      id='status-select'
                      label='Status'
                      aria-describedby={errors.status ? 'status-error' : undefined}
                    >
                      <MenuItem value='Active'>Active</MenuItem>
                      <MenuItem value='Inactive'>Inactive</MenuItem>
                    </Select>
                    {errors.status && <FormHelperText id='status-error'>{errors.status.message}</FormHelperText>}
                  </FormControl>
                )}
              />
              <Controller
                name='location_lat'
                control={control}
                rules={{
                  required: 'Latitude is required',
                  pattern: { value: /^-?\d*\.?\d+$/, message: 'Enter a valid number' }
                }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label='Latitude'
                    placeholder='e.g., 26.9124'
                    error={Boolean(errors.location_lat)}
                    helperText={errors.location_lat?.message}
                    aria-describedby={errors.location_lat ? 'location_lat-error' : undefined}
                    id='location_lat'
                  />
                )}
              />
              <Controller
                name='location_lng'
                control={control}
                rules={{
                  required: 'Longitude is required',
                  pattern: { value: /^-?\d*\.?\d+$/, message: 'Enter a valid number' }
                }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label='Longitude'
                    placeholder='e.g., 75.7873'
                    error={Boolean(errors.location_lng)}
                    helperText={errors.location_lng?.message}
                    aria-describedby={errors.location_lng ? 'location_lng-error' : undefined}
                    id='location_lng'
                  />
                )}
              />
              <div className='flex items-center gap-4'>
                <Button
                  variant='contained'
                  type='submit'
                  disabled={isSubmitting || isFetching}
                  aria-label='Submit location'
                >
                  {isSubmitting ? 'Submitting...' : 'Submit'}
                </Button>
                <Button
                  variant='outlined'
                  color='error'
                  onClick={handleReset}
                  disabled={isSubmitting || isFetching}
                  aria-label='Cancel'
                >
                  Cancel
                </Button>
              </div>
            </form>
          </div>
        )}
      </PerfectScrollbar>
    </Drawer>
  )
}

export default AssetAddLocationDrawer
