// React Imports
import { useState } from 'react'

// MUI Imports
import Button from '@mui/material/Button'
import Drawer from '@mui/material/Drawer'
import Divider from '@mui/material/Divider'
import FormControl from '@mui/material/FormControl'
import IconButton from '@mui/material/IconButton'
import InputLabel from '@mui/material/InputLabel'
import MenuItem from '@mui/material/MenuItem'
import Select from '@mui/material/Select'
import Switch from '@mui/material/Switch'
import TextField from '@mui/material/TextField'
import FormHelperText from '@mui/material/FormHelperText'
import Typography from '@mui/material/Typography'

// Third-party Imports
import PerfectScrollbar from 'react-perfect-scrollbar'
import { useForm, Controller } from 'react-hook-form'

export const country = {
  india: { country: 'India' },
  australia: { country: 'Australia' },
  france: { country: 'France' },
  brazil: { country: 'Brazil' },
  us: { country: 'United States' },
  china: { country: 'China' }
}

// Vars
const initialData = {
  contact: '',
  address1: '',
  address2: '',
  town: '',
  state: '',
  postcode: ''
}

const AssetAddLocationDrawer = props => {
  // Props
  const { open, handleClose, setData, customerData } = props

  // States
  const [formData, setFormData] = useState(initialData)
  const [status, setStatus] = useState('')

  // Hooks
  const {
    control,
    reset: resetForm,
    handleSubmit,
    formState: { errors }
  } = useForm({
    defaultValues: {
      fullName: '',
      email: '',
      country: '',
      latitude: '',
      longitude: ''
    }
  })

  const onSubmit = data => {
    const newData = {
      id: (customerData?.length && customerData?.length + 1) || 1,
      customer: data.fullName,
      customerId: customerData?.[Math.floor(Math.random() * 100) + 1].customerId ?? '1',
      email: data.email,
      country: `${country[data.country]?.country || ''}`,
      countryCode: 'st',
      countryFlag: `/images/cards/${data.country}.png`,
      order: Math.floor(Math.random() * 1000) + 1,
      totalSpent: Math.floor(Math.random() * (1000000 - 100) + 100) / 100,
      avatar: `/images/avatars/${Math.floor(Math.random() * 8) + 1}.png`,
      latitude: data.latitude,
      longitude: data.longitude,
      status: status
    }

    setData([...(customerData ?? []), newData])
    resetForm({
      fullName: '',
      email: '',
      country: '',
      latitude: '',
      longitude: ''
    })
    setFormData(initialData)
    setStatus('')
    handleClose()
  }

  const handleReset = () => {
    handleClose()
    resetForm({
      fullName: '',
      email: '',
      country: '',
      latitude: '',
      longitude: ''
    })
    setFormData(initialData)
    setStatus('')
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
        <Typography variant='h5'>Add Location</Typography>
        <IconButton size='small' onClick={handleReset}>
          <i className='ri-close-line text-2xl' />
        </IconButton>
      </div>
      <Divider />
      <PerfectScrollbar options={{ wheelPropagation: false, suppressScrollX: true }}>
        <div className='p-5'>
          <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-5'>
            <Controller
              name='fullName'
              control={control}
              rules={{ required: true }}
              render={({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  label='Location'
                  {...(errors.fullName && { error: true, helperText: 'This field is required.' })}
                />
              )}
            />

            <FormControl fullWidth>
              <InputLabel id='category-select'>Parent Location</InputLabel>
              <Controller
                name='country'
                control={control}
                rules={{ required: true }}
                render={({ field }) => (
                  <Select label='Parent Location' {...field} error={Boolean(errors.country)}>
                    <MenuItem value=''>Select Location</MenuItem>
                    <MenuItem value='Accessories'>Accessories</MenuItem>
                    <MenuItem value='Home Decor'>Home Decor</MenuItem>
                    <MenuItem value='Electronics'>Electronics</MenuItem>
                    <MenuItem value='Shoes'>Shoes</MenuItem>
                    <MenuItem value='Office'>Office</MenuItem>
                  </Select>
                )}
              />
              {errors.country && <FormHelperText error>This field is required.</FormHelperText>}
            </FormControl>

            <FormControl fullWidth>
              <InputLabel id='status-select'>Status</InputLabel>
              <Select
                fullWidth
                id='select-status'
                label='Status'
                value={status}
                onChange={e => setStatus(e.target.value)}
                labelId='status-select'
              >
                <MenuItem value=''>Select Status</MenuItem>
                <MenuItem value='Scheduled'>Scheduled</MenuItem>
                <MenuItem value='Published'>Published</MenuItem>
                <MenuItem value='Inactive'>Inactive</MenuItem>
              </Select>
            </FormControl>

            {/* Latitude Field */}
            <Controller
              name='latitude'
              control={control}
              rules={{ required: true }}
              render={({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  label='Latitude'
                  placeholder='Enter latitude'
                  {...(errors.latitude && { error: true, helperText: 'Latitude is required.' })}
                />
              )}
            />

            {/* Longitude Field */}
            <Controller
              name='longitude'
              control={control}
              rules={{ required: true }}
              render={({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  label='Longitude'
                  placeholder='Enter longitude'
                  {...(errors.longitude && { error: true, helperText: 'Longitude is required.' })}
                />
              )}
            />

            <div className='flex items-center gap-4'>
              <Button variant='contained' type='submit'>
                Submit
              </Button>
            </div>
          </form>
        </div>
      </PerfectScrollbar>
    </Drawer>
  )
}

export default AssetAddLocationDrawer
