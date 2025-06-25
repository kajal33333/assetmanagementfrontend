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

const AssetAddVendorDrawer = props => {
  // Props
  const { open, handleClose, setData, customerData } = props

  // States
  const [formData, setFormData] = useState(initialData)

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
      country: ''
    }
  })

  const onSubmit = data => {
    const newData = {
      id: (customerData?.length && customerData?.length + 1) || 1,
      customer: data.fullName,
      customerId: customerData?.[Math.floor(Math.random() * 100) + 1].customerId ?? '1',
      email: data.email,
      country: `${country[data.country].country}`,
      countryCode: 'st',
      countryFlag: `/images/cards/${data.country}.png`,
      order: Math.floor(Math.random() * 1000) + 1,
      totalSpent: Math.floor(Math.random() * (1000000 - 100) + 100) / 100,
      avatar: `/images/avatars/${Math.floor(Math.random() * 8) + 1}.png`
    }

    setData([...(customerData ?? []), newData])
    resetForm({ fullName: '', email: '', country: '' })
    setFormData(initialData)
    handleClose()
  }

  const handleReset = () => {
    handleClose()
    resetForm({ fullName: '', email: '', country: '' })
    setFormData(initialData)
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
        <Typography variant='h5'>Add Vendor</Typography>
        <IconButton size='small' onClick={handleReset}>
          <i className='ri-close-line text-2xl' />
        </IconButton>
      </div>
      <Divider />
      <PerfectScrollbar options={{ wheelPropagation: false, suppressScrollX: true }}>
        <div className='p-5'>
          <form onSubmit={handleSubmit(data => onSubmit(data))} className='flex flex-col gap-5'>
            {/* <Typography color='text.primary' className='font-medium'>
              Basic Information
            </Typography> */}
            <Controller
              name=''
              control={control}
              rules={{ required: true }}
              render={({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  label='Vendor Name'
                  placeholder=''
                  {...(errors.fullName && { error: true, helperText: 'This field is required.' })}
                />
              )}
            />
            <Controller
              name=''
              control={control}
              rules={{ required: true }}
              render={({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  label='Vendor Code'
                  placeholder=''
                  {...(errors.fullName && { error: true, helperText: 'This field is required.' })}
                />
              )}
            />
            <Controller
              name=''
              control={control}
              rules={{ required: true }}
              render={({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  label='Contact Person Name'
                  placeholder=''
                  {...(errors.fullName && { error: true, helperText: 'This field is required.' })}
                />
              )}
            />
            <Controller
              name=''
              control={control}
              rules={{ required: true }}
              render={({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  label='Contact Person Mobile'
                  placeholder=''
                  {...(errors.fullName && { error: true, helperText: 'This field is required.' })}
                />
              )}
            />
            <Controller
              name=''
              control={control}
              rules={{ required: true }}
              render={({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  label='Address'
                  placeholder=''
                  {...(errors.fullName && { error: true, helperText: 'This field is required.' })}
                />
              )}
            />

            <FormControl fullWidth>
              <InputLabel id='brand' error={Boolean(errors.country)}></InputLabel>
              <Controller
                name=''
                control={control}
                rules={{ required: true }}
                render={({ field }) => (
                  <FormControl fullWidth>
                    <InputLabel id='category-select'>City</InputLabel>
                    <Select label='Parent Category*' {...field} error={Boolean(errors.country)}>
                      <MenuItem value=''>Select Category</MenuItem>
                      <MenuItem value='Accessories'>Accessories</MenuItem>
                      <MenuItem value='Home Decor'>Home Decor</MenuItem>
                      <MenuItem value='Electronics'>Electronics</MenuItem>
                      <MenuItem value='Shoes'>Shoes</MenuItem>
                      <MenuItem value='Office'>Office</MenuItem>
                    </Select>
                  </FormControl>
                )}
              />
              <FormControl fullWidth className='mt-5'>
                <InputLabel id='status-select'>State</InputLabel>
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
                  <MenuItem value='Published'>Publish</MenuItem>
                  <MenuItem value='Inactive'>Inactive</MenuItem>
                </Select>
              </FormControl>
              <Controller
                name=''
                control={control}
                rules={{ required: true }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label='Piccode'
                    className='my-5'
                    placeholder=''
                    {...(errors.fullName && { error: true, helperText: 'This field is required.' })}
                  />
                )}
              />
              <FormControl fullWidth className=''>
                <InputLabel id='status-select'>Status</InputLabel>
                <Select
                  fullWidth
                  id='select-status'
                  label='Country'
                  value={status}
                  onChange={e => setStatus(e.target.value)}
                  labelId='status-select'
                >
                  <MenuItem value=''>Select Status</MenuItem>
                  <MenuItem value='Scheduled'>Scheduled</MenuItem>
                  <MenuItem value='Published'>Publish</MenuItem>
                  <MenuItem value='Inactive'>Inactive</MenuItem>
                </Select>
              </FormControl>
              {errors.country && <FormHelperText error>This field is required.</FormHelperText>}
            </FormControl>
            {errors.country && <FormHelperText error>This field is required.</FormHelperText>}

            <div className='flex items-center gap-4'>
              <Button variant='contained' type='submit'>
                Submit
              </Button>
              {/* <Button variant='outlined' color='error' type='reset' onClick={handleReset}>
                Discard
              </Button> */}
            </div>
          </form>
        </div>
      </PerfectScrollbar>
    </Drawer>
  )
}

export default AssetAddVendorDrawer
