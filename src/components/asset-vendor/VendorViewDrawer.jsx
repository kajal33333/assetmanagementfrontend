
'use client'

import { useState, useEffect } from 'react'

import Button from '@mui/material/Button'
import Drawer from '@mui/material/Drawer'
import Divider from '@mui/material/Divider'
import FormControl from '@mui/material/FormControl'
import IconButton from '@mui/material/IconButton'
import InputLabel from '@mui/material/InputLabel'
import MenuItem from '@mui/material/MenuItem'
import Select from '@mui/material/Select'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import PerfectScrollbar from 'react-perfect-scrollbar'
import { DemoContainer } from '@mui/x-date-pickers/internals/demo'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { DateField } from '@mui/x-date-pickers/DateField'
import dayjs from 'dayjs'

const AssetViewVendorDrawer = ({ open, handleClose, categoryData }) => {
  const [status, setStatus] = useState(categoryData?.status === 'true' ? 'Active' : 'Inactive')

  useEffect(() => {
    setStatus(categoryData?.status === 'true' ? 'Active' : 'Inactive')
  }, [categoryData])

  const handleReset = () => {
    handleClose()
    setStatus(categoryData?.status === 'true' ? 'Active' : 'Inactive')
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
          <form className='flex flex-col gap-5'>
            <TextField
              disabled
              label='Vendor Name'
              value={categoryData?.categoryName || ''}
            />
            <TextField
              disabled
              label='Vendor Code'
              value={categoryData?.parentCategory || ''}
            />
            <TextField
              disabled
              label='Email'
              value={categoryData?.email || ''}
            />
            <TextField
              disabled
              label='Contact Person Name'
              value={categoryData?.contact_person_name || ''}
            />
            <TextField
              disabled
              label='Contact Person Mobile'
              value={categoryData?.contact_person_mobile || ''}
            />
            <TextField
              disabled
              label='Address'
              value={categoryData?.address || ''}
            />
            <FormControl fullWidth>
              <InputLabel id='city-select-label'>City</InputLabel>
              <Select
                labelId='city-select-label'
                id='city-select'
                value={categoryData?.city || ''}
                label='City'
                disabled
              >
                <MenuItem value={categoryData?.city || ''}>{categoryData?.city || 'No City'}</MenuItem>
              </Select>
            </FormControl>
            <FormControl fullWidth>
              <InputLabel id='state-select-label'>State</InputLabel>
              <Select
                labelId='state-select-label'
                id='state-select'
                value={categoryData?.state || ''}
                label='State'
                disabled
              >
                <MenuItem value={categoryData?.state || ''}>{categoryData?.state || 'No State'}</MenuItem>
              </Select>
            </FormControl>
            <TextField
              disabled
              label='Pincode'
              value={categoryData?.pincode || ''}
            />
            <FormControl fullWidth>
              <InputLabel id='country-select-label'>Country</InputLabel>
              <Select
                labelId='country-select-label'
                id='country-select'
                value={categoryData?.country || ''}
                label='Country'
                disabled
              >
                <MenuItem value={categoryData?.country || ''}>{categoryData?.country || 'No Country'}</MenuItem>
              </Select>
            </FormControl>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DemoContainer components={['DateField']}>
                <DateField
                  label='Created Date'
                  fullWidth
                  disabled
                  value={categoryData?.createdDate ? dayjs(categoryData.createdDate) : null}
                  format='MM-DD-YYYY'
                />
              </DemoContainer>
            </LocalizationProvider>
            <TextField
              disabled
              label='Created By'
              value={categoryData?.createdBy || ''}
            />
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DemoContainer components={['DateField']}>
                <DateField
                  label='Updated Date'
                  fullWidth
                  disabled
                  value={categoryData?.createdDate ? dayjs(categoryData.createdDate) : null}
                  format='MM-DD-YYYY'
                />
              </DemoContainer>
            </LocalizationProvider>
            <FormControl fullWidth>
              <InputLabel id='status-select-label'>Status</InputLabel>
              <Select
                labelId='status-select-label'
                id='status-select'
                value={status}
                label='Status'
                disabled
              >
                <MenuItem value='Active'>Active</MenuItem>
                <MenuItem value='Inactive'>Inactive</MenuItem>
              </Select>
            </FormControl>
            <div className='flex items-center gap-4'>
              <Button variant='contained' onClick={handleReset}>
                Close
              </Button>
            </div>
          </form>
        </div>
      </PerfectScrollbar>
    </Drawer>
  )
}

export default AssetViewVendorDrawer
