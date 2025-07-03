'use client'

import { useState } from 'react'
import {
  Button,
  Drawer,
  Divider,
  FormControl,
  IconButton,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  FormHelperText,
  Typography,
  CircularProgress
} from '@mui/material'

import PerfectScrollbar from 'react-perfect-scrollbar'
import { useForm, Controller } from 'react-hook-form'
import { toast } from 'react-toastify'

import axiosInstance from '@/utils/axiosinstance'

const AssetAddCustomerDrawer = ({ open, handleClose, setData, customerData }) => {
  const [loading, setLoading] = useState(false)
  const [apiError, setApiError] = useState(null)

  const {
    control,
    reset: resetForm,
    handleSubmit,
    formState: { errors }
  } = useForm({
    defaultValues: {
      categoryName: '',
      parentCategory: '',
      status: ''
    }
  })

  const onSubmit = async data => {
    if (!data.categoryName || !data.status) {
      toast.error('Category name and status are required.')
      return
    }

    if (loading) return // Prevent multiple submissions

    setLoading(true)
    setApiError(null)

    try {
      const payload = {
        category_name: data.categoryName,
        parent_category: data.parentCategory || null,
        status: data.status === 'Published'
      }

      console.log('Payload sent to API:', payload)
      const response = await axiosInstance.post(`/category`, payload)
      console.log('API Response:', response.data)

      if (response.data?.status === 200) {
        const res = response.data.data

        // Resolve parent category name from customerData
        const parentCategoryData = customerData?.find(category => category.id === res.parent_category) || null

        const newCategory = {
          id: res._id,
          categoryName: res.category_name,
          parentCategory: parentCategoryData?.categoryName || 'None',
          parentCategoryId: res.parent_category || null,
          status: res.status.toString(),
          createdBy: res.created_by?.user_name || 'Unknown',
          createdDate: res.created_date
        }

        setData(prev => [newCategory, ...(prev || [])])
        toast.success(response.data.message)

        resetForm()
        handleClose()
      } else {
        const errorMsg = response.data.message || 'Category name already exists'
        toast.error(errorMsg)
        setApiError(errorMsg)
      }
    } catch (error) {
      console.error('Error adding category:', error)
      const errorMsg = error.response?.data?.message || 'An error occurred while adding the category.'
      toast.error(errorMsg)
      setApiError(errorMsg)
    } finally {
      setLoading(false)
    }
  }
  const handleReset = () => {
    handleClose()
    resetForm()
    setApiError(null)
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
          <Typography variant='h5'>Add Category</Typography>
          <IconButton size='small' onClick={handleReset}>
            <i className='ri-close-line text-2xl' />
          </IconButton>
        </div>
        <Divider />
        <PerfectScrollbar options={{ wheelPropagation: false, suppressScrollX: true }}>
          <div className='p-5'>
            <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-5'>
              {/* Category Name */}
              <Controller
                name='categoryName'
                control={control}
                rules={{ required: true }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label='Category Name'
                    placeholder='Enter category name'
                    error={Boolean(errors.categoryName)}
                    helperText={errors.categoryName ? 'This field is required.' : ''}
                  />
                )}
              />

              {/* Parent Category */}
              <FormControl fullWidth error={Boolean(errors.parentCategory)}>
                <InputLabel id='category-select'>Parent Category</InputLabel>
                <Controller
                  name='parentCategory'
                  control={control}
                  render={({ field }) => (
                    <Select {...field} labelId='category-select' label='Parent Category' value={field.value || ''}>
                      <MenuItem value='' disabled>
                        Select Parent Category
                      </MenuItem>
                      {customerData
                        ?.filter(item => item.status === 'true')
                        .map(category => (
                          <MenuItem key={category.id} value={category.id}>
                            {category.categoryName}
                          </MenuItem>
                        ))}
                    </Select>
                  )}
                />
              </FormControl>

              {/* Status */}
              <FormControl fullWidth error={Boolean(errors.status)}>
                <InputLabel id='status-select'>Status</InputLabel>
                <Controller
                  name='status'
                  control={control}
                  rules={{ required: true }}
                  render={({ field }) => (
                    <Select {...field} labelId='status-select' label='Status' value={field.value || ''}>
                      <MenuItem value='' disabled>
                        Select Status
                      </MenuItem>
                      <MenuItem value='Published'>Active</MenuItem>
                      <MenuItem value='Inactive'>Inactive</MenuItem>
                    </Select>
                  )}
                />
                {errors.status && <FormHelperText>Status cannot be empty</FormHelperText>}
              </FormControl>

              {/* API Error Message */}
              {apiError && (
                <Typography color='error' variant='body2'>
                  {apiError}
                </Typography>
              )}

              {/* Submit Button */}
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
    </>
  )
}

export default AssetAddCustomerDrawer
