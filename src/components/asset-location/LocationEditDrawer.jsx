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

// const LocationEditDrawer = props => {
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
//         <Typography variant='h5'>Edit Location</Typography>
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
//                   label='Location'
//                   placeholder=''
//                   {...(errors.fullName && { error: true, helperText: 'This field is required.' })}
//                 />
//               )}
//             />

//             <FormControl fullWidth>
//               <InputLabel id='country' error={Boolean(errors.country)}></InputLabel>
//               <Controller
//                 name=''
//                 control={control}
//                 rules={{ required: true }}
//                 render={({ field }) => (
//                   <FormControl fullWidth>
//                     <InputLabel id='category-select'> Parent Location</InputLabel>
//                     <Select label='Parent Category*' {...field} error={Boolean(errors.country)}>
//                       <MenuItem value=''>Select Location</MenuItem>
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

// export default LocationEditDrawer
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
  locationName: '',
  parentLocationId: '',
  status: '',
  location_lat: '',
  location_lng: ''
}

const LocationEditDrawer = ({ open, handleClose, setData, customerData, categoryId }) => {
  // States
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isFetching, setIsFetching] = useState(false)
  const [parentLocations, setParentLocations] = useState([])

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

  // Fetch location details for editing
  useEffect(() => {
    if (open && categoryId) {
      const fetchLocation = async () => {
        setIsFetching(true)
        try {
          const response = await axiosInstance.get(`location/${categoryId}`)
          if (response.status === 200 && response.data?.data) {
            const location = response.data.data
            setValue('locationName', location.location || '')
            setValue('parentLocationId', location.parent_location?._id || '')
            setValue('status', location.status ? 'Active' : 'Inactive')
            setValue(
              'location_lat',
              location.location_lat != null && !isNaN(location.location_lat) ? location.location_lat.toString() : ''
            )
            setValue(
              'location_lng',
              location.location_lng != null && !isNaN(location.location_lng) ? location.location_lng.toString() : ''
            )
          } else {
            toast.error('Failed to fetch location details')
            reset(initialData)
          }
        } catch (error) {
          console.error('Error fetching location:', {
            message: error.response?.data?.message || error.message || 'Unknown error',
            status: error.response?.status,
            response: error.response?.data
          })
          if (error.response?.status === 401) {
            toast.error('Session expired. Please log in again.')
          } else {
            toast.error(
              `Failed to fetch location: ${error.response?.data?.message || error.message || 'Unknown error'}`
            )
          }
          reset(initialData)
        } finally {
          setIsFetching(false)
        }
      }
      fetchLocation()
    }
  }, [open, categoryId, setValue, reset])

  const onSubmit = async data => {
    if (!categoryId) {
      toast.error('Invalid location ID')
      return
    }

    // Client-side validation for duplicate location
    const isDuplicate = customerData?.some(
      loc => loc.locationName.toLowerCase() === data.locationName.toLowerCase() && loc.id !== categoryId
    )
    if (isDuplicate) {
      toast.error('Location already exists')
      return
    }

    setIsSubmitting(true)
    const payload = {
      location: data.locationName,
      parent_location: data.parentLocationId || null,
      status: data.status === 'Active',
      location_lat: parseFloat(data.location_lat) || 0,
      location_lng: parseFloat(data.location_lng) || 0
    }

    try {
      const response = await axiosInstance.put(`location/${categoryId}`, payload)
      if (response.status === 200) {
        const responseData = response.data.data || response.data
        const parentLocationObj = data.parentLocationId
          ? parentLocations.find(item => item._id === data.parentLocationId)
          : null

        const updatedLocation = {
          id: categoryId,
          locationName: responseData.location || data.locationName || 'N/A',
          parentLocation: parentLocationObj?.location || responseData.parent_location?.location || 'None',
          parentLocationId: data.parentLocationId || responseData.parent_location?._id || null,
          status: responseData.status != null ? (responseData.status ? 'Active' : 'Inactive') : data.status,
          createdBy:
            responseData.created_by?.user_name ||
            customerData?.find(item => item.id === categoryId)?.createdBy ||
            'Unknown',
          createdDate:
            responseData.created_date ||
            customerData?.find(item => item.id === categoryId)?.createdDate ||
            new Date().toISOString(),
          location_lat:
            responseData.location_lat != null ? Number(responseData.location_lat) : parseFloat(data.location_lat) || 0,
          location_lng:
            responseData.location_lng != null ? Number(responseData.location_lng) : parseFloat(data.location_lng) || 0
        }

        setData(prevData => prevData.map(item => (item.id === categoryId ? updatedLocation : item)))
        toast.success(response.data.message)
        handleReset()
      } else {
        toast.error(response.data.message)
      }
    } catch (error) {
      const errorMessage = error.response?.data?.message || error.message || 'Unknown error'
      console.error('Error updating location:', {
        message: errorMessage,
        status: error.response?.status,
        response: error.response?.data
      })
      if (error.response?.status === 400 && errorMessage === 'Location already exists') {
        toast.error('Location already exists')
      } else if (error.response?.status === 401) {
        toast.error('Session expired. Please log in again.')
      } else {
        toast.error(`Failed to update location: ${errorMessage}`)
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
        <Typography variant='h6'>Edit Location</Typography>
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
                name='locationName'
                control={control}
                rules={{ required: 'Location name is required' }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label='Location Name'
                    placeholder='e.g., Delhi'
                    error={Boolean(errors.locationName)}
                    helperText={errors.locationName?.message}
                    aria-describedby={errors.locationName ? 'locationName-error' : undefined}
                    id='locationName'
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
                    placeholder='e.g., 28.7041'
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
                    placeholder='e.g., 77.1025'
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
                  {isSubmitting ? 'Updating...' : 'Update'}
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

export default LocationEditDrawer
