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

// import { DemoContainer } from '@mui/x-date-pickers/internals/demo'
// import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
// import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
// import { DateField } from '@mui/x-date-pickers/DateField'

// // Third-party Imports
// import PerfectScrollbar from 'react-perfect-scrollbar'
// import { useForm, Controller } from 'react-hook-form'
// import dayjs from 'dayjs'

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

// const LocationViewDrawer = props => {
//   const [status, setStatus] = useState('')
//   const [parentCategory, setParentCategory] = useState('')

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
//         <Typography variant='h5'>View Location</Typography>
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
//             <TextField disabled id='outlined-disabled' label='Location' defaultValue='Hello World' />
//             <FormControl fullWidth>
//               <InputLabel id='country' error={Boolean(errors.country)}></InputLabel>
//               <FormControl fullWidth variant='outlined' className=''>
//                 <InputLabel id='chip-select-label' shrink>
//                   Parent Location
//                 </InputLabel>
//                 <Select
//                   labelId='chip-select-label'
//                   id='parent-category-select'
//                   value={parentCategory}
//                   onChange={e => setParentCategory(e.target.value)}
//                   label='Status'
//                   displayEmpty
//                   disabled
//                 >
//                   <MenuItem value=''>
//                     <span>Electronic</span>
//                   </MenuItem>
//                   <MenuItem value='Intel'>Intel</MenuItem>
//                   <MenuItem value='AMD'>AMD</MenuItem>
//                   <MenuItem value='Apple'>Apple Silicon</MenuItem>
//                 </Select>
//               </FormControl>

//               <FormControl fullWidth variant='outlined' className='mt-5'>
//                 <InputLabel id='chip-select-label' shrink>
//                   Status
//                 </InputLabel>
//                 <Select
//                   labelId='chip-select-label'
//                   id='chip-select'
//                   value={status}
//                   onChange={e => setStatus(e.target.value)}
//                   label='Status'
//                   displayEmpty
//                   disabled
//                 >
//                   <MenuItem value=''>
//                     <span>Select Status</span>
//                   </MenuItem>
//                   <MenuItem value='Intel'>Intel</MenuItem>
//                   <MenuItem value='AMD'>AMD</MenuItem>
//                   <MenuItem value='Apple'>Apple Silicon</MenuItem>
//                 </Select>
//               </FormControl>

//               <LocalizationProvider dateAdapter={AdapterDayjs}>
//                 <DemoContainer components={['DateField', 'DateField']}>
//                   <DateField
//                     className='mt-5'
//                     id='outlined-disabled'
//                     label='Created date'
//                     fullWidth
//                     disabled
//                     defaultValue={dayjs('2022-04-17')}
//                     format='MM-DD-YYYY'
//                   />
//                 </DemoContainer>
//               </LocalizationProvider>
//               <LocalizationProvider dateAdapter={AdapterDayjs}>
//                 <DemoContainer components={['DateField', 'DateField']}>
//                   <DateField
//                     className='mt-5'
//                     id='outlined-disabled'
//                     label='Updated date'
//                     fullWidth
//                     disabled
//                     defaultValue={dayjs('2022-04-17')}
//                     format='MM-DD-YYYY'
//                   />
//                 </DemoContainer>
//               </LocalizationProvider>

//               <TextField
//                 disabled
//                 id='outlined-disabled'
//                 label='Created by'
//                 defaultValue='Sohan'
//                 className='mt-[22px]'
//               />
//               {/* <LocalizationProvider dateAdapter={AdapterDayjs}>
//                 <DemoContainer components={['DateField', 'DateField']}>
//                   <DateField
//                     className='mt-5'
//                     label='Created by'
//                     fullWidth
//                     disabled
//                     defaultValue={dayjs('2022-04-17')}
//                     format='MM-DD-YYYY'
//                   />
//                 </DemoContainer>
//               </LocalizationProvider> */}

//               {/* <TextField
//                 disabled
//                 id='outlined-disabled'
//                 label='Updated by'
//                 defaultValue='Rohan'
//                 className='mt-[22px]'
//               /> */}

//               {/* <LocalizationProvider dateAdapter={AdapterDayjs}>
//                 <DemoContainer components={['DateField', 'DateField']}>
//                   <DateField
//                     className='mt-5'
//                     label='Created by'
//                     fullWidth
//                     disabled={true}
//                     defaultValue={dayjs('2022-04-17')}
//                     format='MM-DD-YYYY'
//                   />
//                 </DemoContainer>
//               </LocalizationProvider> */}
//               {/*
//               <LocalizationProvider dateAdapter={AdapterDayjs}>
//                 <DemoContainer components={['DateField', 'DateField']}>
//                   <DateField
//                     className='mt-5'
//                     label='Updated by'
//                     fullWidth
//                     disabled
//                     defaultValue={dayjs('2022-04-17')}
//                     format='MM-DD-YYYY'
//                   />
//                 </DemoContainer>
//               </LocalizationProvider> */}

//               {errors.country && <FormHelperText error>This field is required.</FormHelperText>}
//             </FormControl>

//             <div className='flex items-center gap-4'>
//               <Button variant='contained' type='submit' disabled>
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

// export default LocationViewDrawer
'use client'

// React Imports
import { useState, useEffect } from 'react'

// MUI Imports
import Drawer from '@mui/material/Drawer'
import Divider from '@mui/material/Divider'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import IconButton from '@mui/material/IconButton'
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import Select from '@mui/material/Select'
import MenuItem from '@mui/material/MenuItem'

// Third-party Imports
import PerfectScrollbar from 'react-perfect-scrollbar'
import { toast } from 'react-toastify'
import axiosInstance from '@/utils/axiosinstance'

// Vars
const initialData = {
  locationName: '',
  parentLocationId: '',
  status: '',
  createdDate: '',
  createdBy: '',
  location_lat: '',
  location_lng: ''
}

const LocationViewDrawer = ({ open, handleClose, customerData, categoryId }) => {
  // States
  const [formData, setFormData] = useState(initialData)
  const [parentLocations, setParentLocations] = useState([])
  const instance = axiosInstance()

  // Fetch parent locations
  useEffect(() => {
    const fetchParentLocations = async () => {
      try {
        const response = await axiosInstance.get('/location/all')
        if (response.status === 200 && Array.isArray(response.data?.data)) {
          setParentLocations(response.data.data)
        } else {
          toast.error('Failed to fetch parent locations')
        }
      } catch (error) {
        console.error('Error fetching parent locations:', error)
        const errorMessage = error.response?.data?.message || error.message || 'Unknown error'
        if (error.response?.status === 401) {
          toast.error('Session expired. Please log in again.')
        } else {
          toast.error(`Failed to fetch parent locations: ${errorMessage}`)
        }
      }
    }

    if (open) {
      fetchParentLocations()
    }
  }, [open, instance])

  // Fetch location details
  useEffect(() => {
    const fetchLocation = async () => {
      if (open && categoryId) {
        try {
          const response = await axiosInstance.get(`location/${categoryId}`)
          if (response.status === 200 && response.data?.data) {
            const location = response.data.data
            setFormData({
              locationName: location.location || 'N/A',
              parentLocationId: location.parent_location?._id || '',
              status: location.status ? 'Published' : 'Inactive',
              createdDate: location.created_date ? new Date(location.created_date).toISOString().split('T')[0] : 'N/A',
              createdBy: location.created_by?.user_name || 'Unknown',
              location_lat:
                location.location_lat != null && !isNaN(location.location_lat) ? location.location_lat.toString() : '0',
              location_lng:
                location.location_lng != null && !isNaN(location.location_lng) ? location.location_lng.toString() : '0'
            })
          } else {
            toast.error('Failed to fetch location details')
            setFormData(initialData)
          }
        } catch (error) {
          console.error('Error fetching location:', error)
          const errorMessage = error.response?.data?.message || error.message || 'Unknown error'
          if (error.response?.status === 401) {
            toast.error('Session expired. Please log in again.')
          } else {
            toast.error(`Failed to fetch location: ${errorMessage}`)
          }
          setFormData(initialData)
        }
      }
    }
    fetchLocation()
  }, [open, categoryId, instance])

  const handleReset = () => {
    setFormData(initialData)
    setParentLocations([])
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
        <Typography variant='h5'>View Location</Typography>
        <IconButton size='small' onClick={handleReset}>
          <i className='ri-close-line text-2xl' />
        </IconButton>
      </div>
      <Divider />
      <PerfectScrollbar options={{ wheelPropagation: false, suppressScrollX: true }}>
        <div className='p-5'>
          <div className='flex flex-col gap-5'>
            <TextField disabled id='location-name' label='Location' value={formData.locationName} fullWidth />
            <FormControl fullWidth>
              <InputLabel id='parent-location-label'>Parent Location</InputLabel>
              <Select
                labelId='parent-location-label'
                id='parent-location-select'
                value={formData.parentLocationId}
                label='Parent Location'
                disabled
              >
                <MenuItem value=''>None</MenuItem>
                {parentLocations.map(loc => (
                  <MenuItem key={loc._id} value={loc._id}>
                    {loc.location || 'N/A'}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <FormControl fullWidth>
              <InputLabel id='status-label'>Status</InputLabel>
              <Select labelId='status-label' id='status-select' value={formData.status} label='Status' disabled>
                <MenuItem value='Published'>Publish</MenuItem>
                <MenuItem value='Inactive'>Inactive</MenuItem>
              </Select>
            </FormControl>
            <TextField disabled id='created-date' label='Created Date' value={formData.createdDate} fullWidth />
            <TextField disabled id='created-by' label='Created By' value={formData.createdBy} fullWidth />
            <TextField disabled id='location-lat' label='Latitude' value={formData.location_lat} fullWidth />
            <TextField disabled id='location-lng' label='Longitude' value={formData.location_lng} fullWidth />
          </div>
        </div>
      </PerfectScrollbar>
    </Drawer>
  )
}

export default LocationViewDrawer
