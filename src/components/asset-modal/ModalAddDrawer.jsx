
'use client'

// React Imports
import { useState, useEffect } from 'react'

// MUI Imports
import Button from '@mui/material/Button'
import Drawer from '@mui/material/Drawer'
import Divider from '@mui/material/Divider'
import FormControl from '@mui/material/FormControl'
import IconButton from '@mui/material/IconButton'
import InputLabel from '@mui/material/InputLabel'
import MenuItem from '@mui/material/MenuItem'
import Select from '@mui/material/Select'
import TextField from '@mui/material/TextField'
import FormHelperText from '@mui/material/FormHelperText'
import Typography from '@mui/material/Typography'

// Third-party Imports
import PerfectScrollbar from 'react-perfect-scrollbar'
import { useForm, Controller } from 'react-hook-form'
import { toast } from 'react-toastify'
import axiosInstance from '@/utils/axiosinstance'

// Vars
const initialData = {
  modelName: '',
  brandId: '',
  status: ''
}

const AssetAddModalDrawer = ({ open, handleClose, setData, customerData }) => {
  // States
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [brands, setBrands] = useState([])

  // Hooks
  const {
    control,
    reset,
    handleSubmit,
    formState: { errors }
  } = useForm({
    defaultValues: initialData
  })
  //const instance = axiosInstance()
  // Fetch brands for dropdown
  useEffect(() => {
    const fetchBrands = async () => {
      try {
        const response = await axiosInstance.get('brand/all')
        if (response.status === 200 && Array.isArray(response.data?.data)) {
          setBrands(response.data.data)
        } else {
          toast.error('Failed to fetch brands')
        }
      } catch (error) {
        console.error('Error fetching brands:', error)
        const errorMessage = error.response?.data?.message || error.message || 'Unknown error'
        if (error.response?.status === 401) {
          toast.error('Session expired. Please log in again.')
        } else {
          toast.error(`Failed to fetch brands: ${errorMessage}`)
        }
      }
    }

    if (open) {
      fetchBrands()
    }
  }, [open])

  const onSubmit = async data => {
    setIsSubmitting(true)
    const payload = {
      model_name: data.modelName,
      brand: data.brandId,
      status: data.status === 'Published'
    }

    try {
      const response = await axiosInstance.post('/model', payload)
      if (response.data.status === 200) {
        const responseData = response.data.data || response.data
        const brandObj = brands.find(b => b._id === data.brandId) || responseData.brand

        const newModel = {
          id: responseData._id,
          modelName: responseData.model_name || data.modelName,
          brandName: brandObj?.name || responseData.brand?.name || 'N/A',
          status: responseData.status != null ? responseData.status : data.status === 'Published',
          createdBy: responseData.created_by?.user_name || 'Unknown',
          createdDate: responseData.created_date || new Date().toISOString()
        }

        // Update parent component's data

        setData(prevData => [ newModel, ...prevData])

        // newCategory, ...(prev || [])

        toast.success(response.data.message)
        handleReset()
      } else {
        toast.error(response.data.message)
      }
    } catch (error) {
      console.error('Error creating model:', error)
      const errorMessage = error.response?.data?.message || error.message || 'Unknown error'
      if (error.response?.status === 400 && errorMessage === 'Model name already exists') {
        toast.error('Model name already exists')
      } else if (error.response?.status === 401) {
        toast.error('Session expired. Please log in again.')
      } else {
        toast.error(`Failed to create model: ${errorMessage}`)
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleReset = () => {
    reset(initialData)
    setBrands([])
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
        <Typography variant='h5'>Add Model</Typography>
        <IconButton size='small' onClick={handleReset}>
          <i className='ri-close-line text-2xl' />
        </IconButton>
      </div>
      <Divider />
      <PerfectScrollbar options={{ wheelPropagation: false, suppressScrollX: true }}>
        <div className='p-5'>
          <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-5'>
            <Controller
              name='modelName'
              control={control}
              rules={{ required: 'Model name is required' }}
              render={({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  label='Model Name'
                  placeholder='e.g., odiai13'
                  error={Boolean(errors.modelName)}
                  helperText={errors.modelName?.message}
                />
              )}
            />
            <Controller
              name='brandId'
              control={control}
              rules={{ required: 'Brand is required' }}
              render={({ field }) => (
                <FormControl fullWidth error={Boolean(errors.brandId)}>
                  <InputLabel id='brand-label'>Brand</InputLabel>
                  <Select {...field} labelId='brand-label' id='brand-select' label='Brand'>
                    <MenuItem value=''>Select Brand</MenuItem>
                    {brands.map(brand => (
                      <MenuItem key={brand._id} value={brand._id}>
                        {brand.name || 'N/A'}
                      </MenuItem>
                    ))}
                  </Select>
                  {errors.brandId && <FormHelperText>{errors.brandId.message}</FormHelperText>}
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
                  <Select {...field} labelId='status-label' id='status-select' label='Status'>
                     <MenuItem value='' disabled>
                                            Select Status
                                          </MenuItem>
                    <MenuItem value='Published'>Active</MenuItem>
                    <MenuItem value='Inactive'>Inactive</MenuItem>
                  </Select>
                  {errors.status && <FormHelperText>{errors.status.message}</FormHelperText>}
                </FormControl>
              )}
            />
            <div className='flex items-center gap-4'>
              <Button variant='contained' type='submit' disabled={isSubmitting}>
                {isSubmitting ? 'Submitting...' : 'Submit'}
              </Button>
              <Button variant='outlined' color='error' onClick={handleReset}>
                Cancel
              </Button>
            </div>
          </form>
        </div>
      </PerfectScrollbar>
    </Drawer>
  )
}

export default AssetAddModalDrawer
