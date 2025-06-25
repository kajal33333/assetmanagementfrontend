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

import { DemoContainer } from '@mui/x-date-pickers/internals/demo'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { DateField } from '@mui/x-date-pickers/DateField'

// Third-party Imports
import PerfectScrollbar from 'react-perfect-scrollbar'
import { useForm, Controller } from 'react-hook-form'
import dayjs from 'dayjs'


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

const AssetViewVendorDrawer = props => {
  const [status, setStatus] = useState('')
  const [parentCategory, setParentCategory] = useState('')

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
        <Typography variant='h5'>View Vendor</Typography>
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
            <TextField disabled id='outlined-disabled' label='Vendor Name' defaultValue='Hello World' />
            <TextField disabled id='' label='Vendor Code' defaultValue='2034' />
            <TextField disabled id='' label='Email' defaultValue='abc@gmail.com' />
            <TextField disabled id='' label='Contact Person Name' defaultValue='Rahul' />
            <TextField disabled id='' label='Contact Person Mobile' defaultValue='+91 8989898989' />
            <TextField disabled id='' label='Address' defaultValue='Noida A block sector 59' />
            <FormControl fullWidth>
              <InputLabel id='country' error={Boolean(errors.country)}></InputLabel>
              <FormControl fullWidth variant='outlined' className=''>
                <InputLabel id='chip-select-label' shrink>
                  City
                </InputLabel>
                <Select
                  labelId='chip-select-label'
                  id='parent-category-select'
                  value={parentCategory}
                  onChange={e => setParentCategory(e.target.value)}
                  label='Status'
                  displayEmpty
                  disabled
                >
                  <MenuItem value=''>
                    <span>Noida</span>
                  </MenuItem>
                  <MenuItem value='Intel'>Intel</MenuItem>
                  <MenuItem value='AMD'>AMD</MenuItem>
                  <MenuItem value='Apple'>Apple Silicon</MenuItem>
                </Select>
              </FormControl>
              <FormControl fullWidth>
                <InputLabel id='country' error={Boolean(errors.country)}></InputLabel>
                <FormControl fullWidth variant='outlined' className='mt-5'>
                  <InputLabel id='chip-select-label' shrink>
                    State
                  </InputLabel>
                  <Select
                    labelId='chip-select-label'
                    id='parent-category-select'
                    value={parentCategory}
                    onChange={e => setParentCategory(e.target.value)}
                    label='Status'
                    displayEmpty
                    disabled
                  >
                    <MenuItem value=''>
                      <span>U.P</span>
                    </MenuItem>
                    <MenuItem value='Intel'>Intel</MenuItem>
                    <MenuItem value='AMD'>AMD</MenuItem>
                    <MenuItem value='Apple'>Apple Silicon</MenuItem>
                  </Select>
                </FormControl>
              </FormControl>
              <TextField disabled id='' label='Pincode' defaultValue='201301' className='mt-5' />

              <FormControl fullWidth>
                <InputLabel id='country' error={Boolean(errors.country)}></InputLabel>
                <FormControl fullWidth variant='outlined' className='mt-5'>
                  <InputLabel id='chip-select-label' shrink>
                    Country
                  </InputLabel>
                  <Select
                    labelId='chip-select-label'
                    id='parent-category-select'
                    value={parentCategory}
                    onChange={e => setParentCategory(e.target.value)}
                    label='Status'
                    displayEmpty
                    disabled
                  >
                    <MenuItem value=''>
                      <span>India</span>
                    </MenuItem>
                    <MenuItem value='Intel'>Intel</MenuItem>
                    <MenuItem value='AMD'>AMD</MenuItem>
                    <MenuItem value='Apple'>Apple Silicon</MenuItem>
                  </Select>
                </FormControl>
              </FormControl>

              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DemoContainer components={['DateField', 'DateField']}>
                  <DateField
                    className='mt-5'
                    id='outlined-disabled'
                    label='Created date'
                    fullWidth
                    disabled
                    defaultValue={dayjs('2022-04-17')}
                    format='MM-DD-YYYY'
                  />
                </DemoContainer>
              </LocalizationProvider>

              <TextField
                disabled
                id='outlined-disabled'
                label='Created by'
                defaultValue='Sohan'
                className='mt-[22px]'
              />
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DemoContainer components={['DateField', 'DateField']}>
                  <DateField
                    className='mt-5'
                    id='outlined-disabled'
                    label='Updated date'
                    fullWidth
                    disabled
                    defaultValue={dayjs('2022-04-17')}
                    format='MM-DD-YYYY'
                  />
                </DemoContainer>
              </LocalizationProvider>

              <FormControl fullWidth variant='outlined' className='mt-5'>
                <InputLabel id='chip-select-label' shrink>
                  Status
                </InputLabel>
                <Select
                  labelId='chip-select-label'
                  id='chip-select'
                  value={status}
                  onChange={e => setStatus(e.target.value)}
                  label='Status'
                  displayEmpty
                  disabled
                >
                  <MenuItem value=''>
                    <span>Select Status</span>
                  </MenuItem>
                  <MenuItem value='Intel'>Intel</MenuItem>
                  <MenuItem value='AMD'>AMD</MenuItem>
                  <MenuItem value='Apple'>Apple Silicon</MenuItem>
                </Select>
              </FormControl>
              {/* <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DemoContainer components={['DateField', 'DateField']}>
                  <DateField
                    className='mt-5'
                    label='Created by'
                    fullWidth
                    disabled
                    defaultValue={dayjs('2022-04-17')}
                    format='MM-DD-YYYY'
                  />
                </DemoContainer>
              </LocalizationProvider> */}

              {/* <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DemoContainer components={['DateField', 'DateField']}>
                  <DateField
                    className='mt-5'
                    label='Created by'
                    fullWidth
                    disabled={true}
                    defaultValue={dayjs('2022-04-17')}
                    format='MM-DD-YYYY'
                  />
                </DemoContainer>
              </LocalizationProvider> */}
              {/*
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DemoContainer components={['DateField', 'DateField']}>
                  <DateField
                    className='mt-5'
                    label='Updated by'
                    fullWidth
                    disabled
                    defaultValue={dayjs('2022-04-17')}
                    format='MM-DD-YYYY'
                  />
                </DemoContainer>
              </LocalizationProvider> */}

              {errors.country && <FormHelperText error>This field is required.</FormHelperText>}
            </FormControl>

            <div className='flex items-center gap-4'>
              <Button variant='contained' type='submit' disabled>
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

export default AssetViewVendorDrawer
