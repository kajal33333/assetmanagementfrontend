
'use client'

import { useState } from 'react'
import {
  Button,
  Drawer,
  Divider,
  IconButton,
  TextField,
  Typography,
  CircularProgress
} from '@mui/material'
import PerfectScrollbar from 'react-perfect-scrollbar'
import { useForm, Controller } from 'react-hook-form'
import axiosInstance from '@/utils/axiosinstance'
import { toast, ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const DepartmentAddDrawer = ({ open, handleClose, setData }) => {
  const [loading, setLoading] = useState(false)

  const {
    control,
    reset: resetForm,
    handleSubmit,
    formState: { errors }
  } = useForm({
    defaultValues: {
      departmentName: '',
      status: ''
    }
  })

  const onSubmit = async data => {
    setLoading(true)

    try {
      const payload = {
        department: data.departmentName.trim(),
        status: data.status.trim().toLowerCase() === 'active' // convert to boolean
      }

      const response = await axiosInstance.post(`/dept`, payload)

      if (response.data?.status === 200) {
        const newDepartment = {
          id: response.data.data._id,
          departmentName: response.data.data.department,
          status: response.data.data.status.toString(),
          createdBy: response.data.data.created_by?.user_name || 'Unknown',
          createdDate: response.data.data.created_date
        }

        //setData(prevData => [...(prevData ?? []), newDepartment])
        setData(prev => [newDepartment,...(prev ?? [])])
        toast.success('Department added successfully!')
        resetForm()
        handleClose()
      } else {
        toast.error(response.data?.message || 'Failed to add department. Please try again.')
      }
    } catch (error) {
      console.error('Error adding department:', error)
      toast.error(error.response?.data?.message || 'Something went wrong while adding department.')
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    resetForm()
    handleClose()
  }

  return (
    <>
      <Drawer
        open={open}
        anchor='right'
        variant='temporary'
        onClose={handleReset}
        ModalProps={{ keepMounted: true }}
        sx={{ '& .MuiDrawer-paper': { width: { xs: 300, sm: 400 } } }}
      >
        <div className='flex items-center justify-between p-5'>
          <Typography variant='h5'>Add Department</Typography>
          <IconButton size='small' onClick={handleReset}>
            <i className='ri-close-line text-2xl' />
          </IconButton>
        </div>
        <Divider />
        <PerfectScrollbar options={{ wheelPropagation: false, suppressScrollX: true }}>
          <div className='p-5'>
            <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-5'>
              {/* Department Name */}
              <Controller
                name='departmentName'
                control={control}
                rules={{
                  required: 'Department name is required.',
                  maxLength: {
                    value: 50,
                    message: 'Department name cannot exceed 50 characters.'
                  }
                }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label='Department Name'
                    placeholder='Enter department name'
                    error={Boolean(errors.departmentName)}
                    helperText={errors.departmentName?.message}
                  />
                )}
              />

              {/* Status */}
              <Controller
                name='status'
                control={control}
                rules={{
                  required: 'Status is required.',
                  validate: value =>
                    ['active', 'inactive'].includes(value.trim().toLowerCase()) ||
                    'Status must be "Active" or "Inactive".'
                }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label='Status'
                    placeholder='Enter status (e.g. Active, Inactive)'
                    error={Boolean(errors.status)}
                    helperText={errors.status?.message}
                  />
                )}
              />

              {/* Buttons */}
              <div className='flex items-center gap-4'>
                <Button variant='contained' type='submit' disabled={loading}>
                  {loading ? <CircularProgress size={24} /> : 'Submit'}
                </Button>
                <Button variant='outlined' color='secondary' onClick={handleReset}>
                  Cancel
                </Button>
              </div>
            </form>
          </div>
        </PerfectScrollbar>
      </Drawer>

      {/* Toast container */}
      <ToastContainer position='top-right' autoClose={3000} hideProgressBar={false} />
    </>
  )
}

export default DepartmentAddDrawer
