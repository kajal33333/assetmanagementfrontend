// React Imports
import { useState } from 'react'

// MUI Imports
import Button from '@mui/material/Button'
import Drawer from '@mui/material/Drawer'
import Divider from '@mui/material/Divider'
import IconButton from '@mui/material/IconButton'
import Select from '@mui/material/Select'
import MenuItem from '@mui/material/MenuItem'
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import Typography from '@mui/material/Typography'

// Third-party Imports
import PerfectScrollbar from 'react-perfect-scrollbar'
import { useForm, Controller } from 'react-hook-form'

const StatusEditDrawer = props => {
  const { open, handleClose, setData, customerData } = props

  const {
    control,
    handleSubmit,
    reset: resetForm,
    formState: { errors }
  } = useForm({
    defaultValues: {
      status: ''
    }
  })

  const onSubmit = data => {
    // Example handling: update customer status
    const updatedData = {
      ...customerData,
      status: data.status
    }

    setData(updatedData)
    resetForm({ status: '' })
    handleClose()
  }

  const handleReset = () => {
    resetForm({ status: '' })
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
        <Typography variant='h5'>Edit Status</Typography>
        <IconButton size='small' onClick={handleReset}>
          <i className='ri-close-line text-2xl' />
        </IconButton>
      </div>
      <Divider />
      <PerfectScrollbar options={{ wheelPropagation: false, suppressScrollX: true }}>
        <div className='p-5'>
          <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-5'>
            <FormControl fullWidth error={Boolean(errors.status)}>
              <InputLabel id='status-select'>Status</InputLabel>
              <Controller
                name='status'
                control={control}
                rules={{ required: true }}
                render={({ field }) => (
                  <Select {...field} label='Status' labelId='status-select'>
                    <MenuItem value=''>Select Status</MenuItem>
                    <MenuItem value='Scheduled'>Scheduled</MenuItem>
                    <MenuItem value='Published'>Publish</MenuItem>
                    <MenuItem value='Inactive'>Inactive</MenuItem>
                  </Select>
                )}
              />
              {errors.status && (
                <Typography variant='caption' color='error'>
                  This field is required.
                </Typography>
              )}
            </FormControl>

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

export default StatusEditDrawer
