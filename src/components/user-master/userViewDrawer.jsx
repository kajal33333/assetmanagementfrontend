
// 'use client'

// // React Imports
// import { useEffect, useState } from 'react'

// // MUI Imports
// import Button from '@mui/material/Button'
// import Drawer from '@mui/material/Drawer'
// import Divider from '@mui/material/Divider'
// import FormControl from '@mui/material/FormControl'
// import IconButton from '@mui/material/IconButton'
// import InputLabel from '@mui/material/InputLabel'
// import MenuItem from '@mui/material/MenuItem'
// import Select from '@mui/material/Select'
// import TextField from '@mui/material/TextField'
// import Typography from '@mui/material/Typography'
// import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
// import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
// import { DateField } from '@mui/x-date-pickers/DateField'

// // Third-party Imports
// import PerfectScrollbar from 'react-perfect-scrollbar'
// import dayjs from 'dayjs'

// const UserViewDrawer = ({ open, handleClose, roleData }) => {
//   // Format dates for display
//   const formatDate = dateString => {
//     if (!dateString) return null
//     try {
//       return dayjs(new Date(dateString))
//     } catch (e) {
//       console.error('Error formatting date:', e)
//       return null
//     }
//   }

//   const createdDate = formatDate(roleData?.createdDate)
//   const updatedDate = formatDate(roleData?.updatedDate)

//   return (
//     <Drawer
//       open={open}
//       anchor='right'
//       variant='temporary'
//       onClose={handleClose}
//       ModalProps={{ keepMounted: true }}
//       sx={{ '& .MuiDrawer-paper': { width: { xs: 300, sm: 400 } } }}
//     >
//       <div className='flex items-center justify-between p-5'>
//         <Typography variant='h5'>View Role Details</Typography>
//         <IconButton size='small' onClick={handleClose}>
//           <i className='ri-close-line text-2xl' />
//         </IconButton>
//       </div>
//       <Divider />
//       <PerfectScrollbar options={{ wheelPropagation: false, suppressScrollX: true }}>
//         <div className='p-5'>
//           <form className='flex flex-col gap-5'>
//             <TextField disabled label='Role Name' value={roleData?.roleName || ''} fullWidth />

//             <FormControl fullWidth variant='outlined'>
//               <InputLabel shrink>Status</InputLabel>
//               <Select
//                 value={roleData?.status === 'true' || roleData?.status === true ? 'Active' : 'Inactive'}
//                 label='Status'
//                 disabled
//               >
//                 <MenuItem value='Active'>Active</MenuItem>
//                 <MenuItem value='Inactive'>Inactive</MenuItem>
//               </Select>
//             </FormControl>

//             <LocalizationProvider dateAdapter={AdapterDayjs}>
//               <DateField label='Created Date' fullWidth disabled value={createdDate} format='MM-DD-YYYY' />
//               <DateField label='Updated Date' fullWidth disabled value={updatedDate} format='MM-DD-YYYY' />
//             </LocalizationProvider>

//             <TextField disabled label='Created By' value={roleData?.createdBy || ''} fullWidth />

//             <div className='flex justify-end'>
//               <Button variant='contained' onClick={handleClose}>
//                 Close
//               </Button>
//             </div>
//           </form>
//         </div>
//       </PerfectScrollbar>
//     </Drawer>
//   )
// }

// export default UserViewDrawer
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
import Typography from '@mui/material/Typography'
import IconButton from '@mui/material/IconButton'
import CircularProgress from '@mui/material/CircularProgress'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { DateField } from '@mui/x-date-pickers/DateField'

// Third-party Imports
import PerfectScrollbar from 'react-perfect-scrollbar'
import { useForm, Controller } from 'react-hook-form'
import { toast } from 'react-toastify'
import axiosInstance from '@/utils/axiosinstance'
import dayjs from 'dayjs'

const UserViewDrawer = ({ open, handleClose, taxId }) => {
  // States
  const [isLoading, setIsLoading] = useState(false)
  const [reportedToOptions, setReportedToOptions] = useState([])
  const [roleOptions, setRoleOptions] = useState([])
  const [departmentOptions, setDepartmentOptions] = useState([])

  // Hooks
  const {
    control,
    reset,
    setValue,
    formState: { errors }
  } = useForm({
    defaultValues: {
      user_name: '',
      email: '',
      mobile: '',
      reported_to: '',
      role: '',
      department: '',
      status: '',
      created_by: '',
      created_date: ''
    }
  })

  // Format dates for display
  const formatDate = dateString => {
    if (!dateString) return null
    try {
      return dayjs(new Date(dateString))
    } catch (e) {
      console.error('Error formatting date:', e)
      return null
    }
  }

  // Fetch user, roles, and departments data
  useEffect(() => {
    const fetchData = async () => {
      if (open && taxId) {
        setIsLoading(true)
        try {
          // Fetch user data
          const [userResponse, usersResponse, rolesResponse] = await Promise.all([
            axiosInstance.get(`user/${taxId}`),
            axiosInstance.get('user/all'),
            axiosInstance.get('role/all')
          ])

          // Handle user data
          if (userResponse.status === 200 && userResponse.data?.data) {
            const user = userResponse.data.data
            setValue('user_name', user.user_name || '')
            setValue('email', user.email || '')
            setValue('mobile', user.mobile || '')
            setValue('reported_to', user.reported_to || '')
            setValue('role', user.role?._id || '')
            setValue('department', user.department?._id || '')
            setValue('status', user.status ? 'Active' : 'Inactive')
            setValue('created_by', user.created_by?.user_name || 'Unknown')
            setValue('created_date', user.created_date || '')
          } else {
            toast.error('Failed to fetch user details')
            reset()
          }

          // Handle reported_to and department options
          if (usersResponse.status === 200 && Array.isArray(usersResponse.data?.data)) {
            setReportedToOptions(usersResponse.data.data.map(user => ({
              id: user._id,
              user_name: user.user_name
            })))
            const departments = usersResponse.data.data
              .filter(user => user.department && user.department._id && user.department.department)
              .map(user => ({
                id: user.department._id,
                department: user.department.department
              }))
            const uniqueDepartments = Array.from(
              new Map(departments.map(dept => [dept.id, dept])).values()
            )
            setDepartmentOptions(uniqueDepartments)
          }

          // Handle role options
          if (rolesResponse.status === 200 && Array.isArray(rolesResponse.data?.data)) {
            setRoleOptions(rolesResponse.data.data.map(role => ({
              id: role._id,
              role_name: role.role_name
            })))
          }
        } catch (error) {
          console.error('Error fetching data:', error)
          const errorMessage = error.response?.data?.message || error.message || 'Unknown error'
          if (error.response?.status === 401) {
            toast.error('Session expired. Please log in again.')
          } else {
            toast.error(`Failed to fetch data: ${errorMessage}`)
          }
          reset()
        } finally {
          setIsLoading(false)
        }
      }
    }
    fetchData()
  }, [open, taxId, setValue, reset])

  const handleReset = () => {
    reset()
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
        <Typography variant='h5'>View User Details</Typography>
        <IconButton size='small' onClick={handleReset}>
          <i className='ri-close-line text-2xl' />
        </IconButton>
      </div>
      <Divider />
      <PerfectScrollbar options={{ wheelPropagation: false, suppressScrollX: true }}>
        <div className='p-5'>
          {isLoading ? (
            <div className='flex justify-center items-center h-64'>
              <CircularProgress />
            </div>
          ) : (
            <form className='flex flex-col gap-5'>
              <Controller
                name='user_name'
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label='User Name'
                    disabled
                    error={Boolean(errors.user_name)}
                    helperText={errors.user_name?.message}
                  />
                )}
              />
              <Controller
                name='reported_to'
                control={control}
                render={({ field }) => (
                  <FormControl fullWidth error={Boolean(errors.reported_to)}>
                    <InputLabel id='reported-to-label'>Reported To</InputLabel>
                    <Select
                      {...field}
                      labelId='reported-to-label'
                      id='reported-to-select'
                      label='Reported To'
                      disabled
                    >
                      <MenuItem value=''>None</MenuItem>
                      {reportedToOptions.map(user => (
                        <MenuItem key={user.id} value={user.id}>
                          {user.user_name}
                        </MenuItem>
                      ))}
                    </Select>
                    {errors.reported_to && <FormHelperText>{errors.reported_to.message}</FormHelperText>}
                  </FormControl>
                )}
              />
              <Controller
                name='role'
                control={control}
                render={({ field }) => (
                  <FormControl fullWidth error={Boolean(errors.role)}>
                    <InputLabel id='role-label'>Role</InputLabel>
                    <Select
                      {...field}
                      labelId='role-label'
                      id='role-select'
                      label='Role'
                      disabled
                    >
                      <MenuItem value=''>Select Role</MenuItem>
                      {roleOptions.map(role => (
                        <MenuItem key={role.id} value={role.id}>
                          {role.role_name}
                        </MenuItem>
                      ))}
                    </Select>
                    {errors.role && <FormHelperText>{errors.role.message}</FormHelperText>}
                  </FormControl>
                )}
              />
              <Controller
                name='department'
                control={control}
                render={({ field }) => (
                  <FormControl fullWidth error={Boolean(errors.department)}>
                    <InputLabel id='department-label'>Department</InputLabel>
                    <Select
                      {...field}
                      labelId='department-label'
                      id='department-select'
                      label='Department'
                      disabled
                    >
                      <MenuItem value=''>Select Department</MenuItem>
                      {departmentOptions.map(dept => (
                        <MenuItem key={dept.id} value={dept.id}>
                          {dept.department}
                        </MenuItem>
                      ))}
                    </Select>
                    {errors.department && <FormHelperText>{errors.department.message}</FormHelperText>}
                  </FormControl>
                )}
              />
              <Controller
                name='email'
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label='Email'
                    disabled
                    error={Boolean(errors.email)}
                    helperText={errors.email?.message}
                  />
                )}
              />
              <Controller
                name='mobile'
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label='Mobile'
                    disabled
                    error={Boolean(errors.mobile)}
                    helperText={errors.mobile?.message}
                  />
                )}
              />
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <Controller
                  name='created_date'
                  control={control}
                  render={({ field }) => (
                    <DateField
                      label='Created Date'
                      fullWidth
                      disabled
                      value={formatDate(field.value)}
                      format='MM-DD-YYYY'
                    />
                  )}
                />
              </LocalizationProvider>
              <Controller
                name='created_by'
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label='Created By'
                    disabled
                  />
                )}
              />

<Controller
  name='status'
  control={control}
  render={({ field }) => (
    <FormControl fullWidth error={Boolean(errors.status)}>
      <InputLabel id='status-label'>Status</InputLabel>
      <Select
        {...field}
        labelId='status-label'
        id='status-select'
        label='Status'
        disabled
      >
        <MenuItem value=''>Select Status</MenuItem>
        <MenuItem value='Active'>Active</MenuItem>
        <MenuItem value='Inactive'>Inactive</MenuItem>
      </Select>
      {errors.status && <FormHelperText>{errors.status.message}</FormHelperText>}
    </FormControl>
  )}
/>
<div className='flex justify-end'>
  <Button variant='contained' onClick={handleReset}>
    Close
  </Button>
</div>
</form>
          )}
        </div>
      </PerfectScrollbar>
    </Drawer>
  )
}

export default UserViewDrawer
