// 'use client'

// import { useEffect, useState } from 'react'
// import {
//   Button,
//   Drawer,
//   Divider,
//   IconButton,
//   TextField,
//   Typography,
//   CircularProgress,
//   FormControl,
//   InputLabel,
//   Select,
//   MenuItem,
//   FormHelperText,
//   Checkbox,
//   FormControlLabel
// } from '@mui/material'
// import PerfectScrollbar from 'react-perfect-scrollbar'
// import { useForm, Controller } from 'react-hook-form'
// import axiosInstance from '@/utils/axiosinstance'
// import { toast, ToastContainer } from 'react-toastify'
// import 'react-toastify/dist/ReactToastify.css'

// const UserEditDrawer = ({ open, handleClose, setData, userData, userId }) => {
//   const [loading, setLoading] = useState(false)
//   const [dropdownLoading, setDropdownLoading] = useState(false)
//   const [roles, setRoles] = useState([])
//   const [departments, setDepartments] = useState([])
//   const [users, setUsers] = useState([])
//   const [originalData, setOriginalData] = useState(null)

//   const {
//     control,
//     reset: resetForm,
//     handleSubmit,
//     formState: { errors },
//     setValue
//   } = useForm({
//     defaultValues: {
//       userName: '',
//       reportedTo: '',
//       roleId: '',
//       departmentId: '',
//       email: '',
//       mobile: '',
//       isAdmin: false,
//       status: 'Active'
//     }
//   })

//   // Fetch dropdown data and user data
//   useEffect(() => {
//     const fetchData = async () => {
//       if (!open || !userId) return

//       try {
//         setDropdownLoading(true)

//         // Fetch dropdown data in parallel
//         const [rolesRes, deptsRes, usersRes, userRes] = await Promise.all([
//           axiosInstance.get('/role/all'),
//           axiosInstance.get('/department/all'),
//           axiosInstance.get('/user/all'),
//           axiosInstance.get(`/user/${userId}`)
//         ])

//         // Set dropdown data
//         if (rolesRes.data?.status === 200) setRoles(rolesRes.data.data || [])
//         if (deptsRes.data?.status === 200) setDepartments(deptsRes.data.data || [])
//         if (usersRes.data?.status === 200) setUsers(usersRes.data.data || [])

//         // Set form data if user data exists
//         if (userRes.data?.status === 200) {
//           const user = userRes.data.data
//           const normalizedStatus = user.status ? 'Active' : 'Inactive'

//           setOriginalData({
//             userName: user.user_name,
//             reportedTo: user.reported_to?._id || '',
//             roleId: user.role?._id || '',
//             departmentId: user.department?._id || '',
//             email: user.email,
//             mobile: user.mobile,
//             isAdmin: user.is_admin,
//             status: normalizedStatus,
//             createdBy: user.created_by?.user_name || 'System',
//             createdDate: user.created_date
//           })

//           // Reset form with new values
//           resetForm({
//             userName: user.user_name,
//             reportedTo: user.reported_to?._id || '',
//             roleId: user.role?._id || '',
//             departmentId: user.department?._id || '',
//             email: user.email,
//             mobile: user.mobile,
//             isAdmin: user.is_admin,
//             status: normalizedStatus
//           })
//         }
//       } catch (error) {
//         console.error('Error fetching data:', error)
//         toast.error(error.response?.data?.message || 'Failed to load data.')
//       } finally {
//         setDropdownLoading(false)
//       }
//     }

//     fetchData()

//     return () => {
//       if (!open) {
//         resetForm()
//         setOriginalData(null)
//       }
//     }
//   }, [open, userId, resetForm])

//   const onSubmit = async data => {
//     setLoading(true)

//     try {
//       const payload = {
//         user_name: data.userName.trim(),
//         reported_to: data.reportedTo || null,
//         role: data.roleId,
//         department: data.departmentId,
//         email: data.email.trim(),
//         mobile: data.mobile.trim(),
//         is_admin: data.isAdmin,
//         status: data.status === 'Active'
//       }

//       const response = await axiosInstance.put(`/user/${userId}`, payload)

//       if (response.data?.status === 200) {
//         // Find the updated role and department
//         const roleObj = roles.find(r => r._id === data.roleId) || { role_name: 'Unknown' }
//         const deptObj = departments.find(d => d._id === data.departmentId) || { department: 'Unknown' }
//         const reportedToUser = data.reportedTo ? users.find(u => u._id === data.reportedTo) : null

//         const updatedUser = {
//           id: response.data.data._id,
//           userName: response.data.data.user_name,
//           roleName: roleObj.role_name,
//           deptName: deptObj.department,
//           email: response.data.data.email,
//           mobile: response.data.data.mobile,
//           status: response.data.data.status.toString(),
//           isAdmin: response.data.data.is_admin,
//           reportedTo: reportedToUser?.user_name || 'N/A',
//           createdBy: originalData?.createdBy || 'System',
//           createdDate: originalData?.createdDate || new Date().toISOString(),
//           updatedDate: new Date().toISOString()
//         }

//         setData(prevData =>
//           prevData.map(user => user.id === userId ? updatedUser : user)
//         )

//         toast.success('User updated successfully')
//         handleClose()
//       } else {
//         toast.error(response.data?.message || 'Failed to update user.')
//       }
//     } catch (error) {
//       console.error('Error updating user:', error)
//       if (error.response?.data?.errors) {
//         error.response.data.errors.forEach(err => {
//           toast.error(`${err.path}: ${err.msg}`)
//         })
//       } else {
//         toast.error(error.response?.data?.message || 'Failed to update user.')
//       }
//     } finally {
//       setLoading(false)
//     }
//   }

//   const handleReset = () => {
//     resetForm()
//     handleClose()
//   }

//   return (
//     <>
//       <Drawer
//         open={open}
//         anchor='right'
//         variant='temporary'
//         onClose={handleReset}
//         ModalProps={{ keepMounted: true }}
//         sx={{ '& .MuiDrawer-paper': { width: { xs: 300, sm: 400 } } }}
//       >
//         <div className='flex items-center justify-between p-5'>
//           <Typography variant='h5'>Edit User</Typography>
//           <IconButton size='small' onClick={handleReset}>
//             <i className='ri-close-line text-2xl' />
//           </IconButton>
//         </div>
//         <Divider />
//         <PerfectScrollbar options={{ wheelPropagation: false, suppressScrollX: true }}>
//           <div className='p-5'>
//             {dropdownLoading ? (
//               <div className='flex justify-center items-center h-64'>
//                 <CircularProgress />
//               </div>
//             ) : (
//               <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-5'>
//                 <Controller
//                   name='userName'
//                   control={control}
//                   rules={{
//                     required: 'User name is required',
//                     maxLength: { value: 50, message: 'Cannot exceed 50 characters' }
//                   }}
//                   render={({ field }) => (
//                     <TextField
//                       {...field}
//                       fullWidth
//                       label='User Name'
//                       placeholder='Enter user name'
//                       error={Boolean(errors.userName)}
//                       helperText={errors.userName?.message}
//                     />
//                   )}
//                 />

//                 <Controller
//                   name='reportedTo'
//                   control={control}
//                   render={({ field }) => (
//                     <FormControl fullWidth>
//                       <InputLabel id='reported-to-label'>Reported To</InputLabel>
//                       <Select
//                         {...field}
//                         labelId='reported-to-label'
//                         id='reported-to-select'
//                         label='Reported To'
//                         value={field.value || ''}
//                       >
//                         <MenuItem value=''>None</MenuItem>
//                         {users.map(user => (
//                           <MenuItem key={user._id} value={user._id}>
//                             {user.user_name}
//                           </MenuItem>
//                         ))}
//                       </Select>
//                     </FormControl>
//                   )}
//                 />

//                 <Controller
//                   name='roleId'
//                   control={control}
//                   rules={{ required: 'Role is required' }}
//                   render={({ field }) => (
//                     <FormControl fullWidth error={Boolean(errors.roleId)}>
//                       <InputLabel id='role-label'>Role</InputLabel>
//                       <Select
//                         {...field}
//                         labelId='role-label'
//                         id='role-select'
//                         label='Role'
//                         required
//                       >
//                         <MenuItem value='' disabled>
//                           Select Role
//                         </MenuItem>
//                         {roles.map(role => (
//                           <MenuItem key={role._id} value={role._id}>
//                             {role.role_name}
//                           </MenuItem>
//                         ))}
//                       </Select>
//                       {errors.roleId && <FormHelperText>{errors.roleId.message}</FormHelperText>}
//                     </FormControl>
//                   )}
//                 />

//                 <Controller
//                   name='departmentId'
//                   control={control}
//                   rules={{ required: 'Department is required' }}
//                   render={({ field }) => (
//                     <FormControl fullWidth error={Boolean(errors.departmentId)}>
//                       <InputLabel id='department-label'>Department</InputLabel>
//                       <Select
//                         {...field}
//                         labelId='department-label'
//                         id='department-select'
//                         label='Department'
//                         required
//                       >
//                         <MenuItem value='' disabled>
//                           Select Department
//                         </MenuItem>
//                         {departments.map(dept => (
//                           <MenuItem key={dept._id} value={dept._id}>
//                             {dept.department}
//                           </MenuItem>
//                         ))}
//                       </Select>
//                       {errors.departmentId && <FormHelperText>{errors.departmentId.message}</FormHelperText>}
//                     </FormControl>
//                   )}
//                 />

//                 <Controller
//                   name='email'
//                   control={control}
//                   rules={{
//                     required: 'Email is required',
//                     pattern: {
//                       value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
//                       message: 'Invalid email address'
//                     }
//                   }}
//                   render={({ field }) => (
//                     <TextField
//                       {...field}
//                       fullWidth
//                       label='Email'
//                       placeholder='Enter email'
//                       error={Boolean(errors.email)}
//                       helperText={errors.email?.message}
//                     />
//                   )}
//                 />

//                 <Controller
//                   name='mobile'
//                   control={control}
//                   rules={{
//                     required: 'Mobile is required',
//                     pattern: {
//                       value: /^\+?[0-9]{10,}$/,
//                       message: 'Invalid mobile number'
//                     }
//                   }}
//                   render={({ field }) => (
//                     <TextField
//                       {...field}
//                       fullWidth
//                       label='Mobile'
//                       placeholder='Enter mobile number'
//                       error={Boolean(errors.mobile)}
//                       helperText={errors.mobile?.message}
//                     />
//                   )}
//                 />

//                 <Controller
//                   name='isAdmin'
//                   control={control}
//                   render={({ field }) => (
//                     <FormControlLabel
//                       control={
//                         <Checkbox
//                           {...field}
//                           checked={field.value}
//                           onChange={e => field.onChange(e.target.checked)}
//                         />
//                       }
//                       label='Is Admin'
//                     />
//                   )}
//                 />

//                 <Controller
//                   name='status'
//                   control={control}
//                   render={({ field }) => (
//                     <FormControl fullWidth>
//                       <InputLabel id='status-label'>Status</InputLabel>
//                       <Select
//                         {...field}
//                         labelId='status-label'
//                         id='status-select'
//                         label='Status'
//                         value={field.value}
//                         onChange={e => field.onChange(e.target.value)}
//                       >
//                         <MenuItem value='Active'>Active</MenuItem>
//                         <MenuItem value='Inactive'>Inactive</MenuItem>
//                       </Select>
//                     </FormControl>
//                   )}
//                 />

//                 <div className='flex items-center gap-4'>
//                   <Button variant='contained' type='submit' disabled={loading}>
//                     {loading ? <CircularProgress size={24} /> : 'Update'}
//                   </Button>
//                   <Button variant='outlined' color='secondary' onClick={handleReset}>
//                     Cancel
//                   </Button>
//                 </div>
//               </form>
//             )}
//           </div>
//         </PerfectScrollbar>
//       </Drawer>

//     </>
//   )
// }

// export default UserEditDrawer
'use client'

// React Imports
import { useState, useEffect } from 'react'

// MUI Imports
import Button from '@mui/material/Button'
import Drawer from '@mui/material/Drawer'
import Divider from '@mui/material/Divider'
import FormControl from '@mui/material/FormControl'
import FormControlLabel from '@mui/material/FormControlLabel'
import Radio from '@mui/material/Radio'
import RadioGroup from '@mui/material/RadioGroup'
import InputLabel from '@mui/material/InputLabel'
import MenuItem from '@mui/material/MenuItem'
import Select from '@mui/material/Select'
import TextField from '@mui/material/TextField'
import FormHelperText from '@mui/material/FormHelperText'
import Typography from '@mui/material/Typography'
import IconButton from '@mui/material/IconButton'
import Box from '@mui/material/Box'

// Third-party Imports
import PerfectScrollbar from 'react-perfect-scrollbar'
import { useForm, Controller } from 'react-hook-form'
import { toast } from 'react-toastify'
import axiosInstance from '@/utils/axiosinstance'

const UserEditDrawer = ({ open, handleClose, setData, taxId, refreshData }) => {
  // States
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [reportedToOptions, setReportedToOptions] = useState([])
  const [roleOptions, setRoleOptions] = useState([])
  const [departmentOptions, setDepartmentOptions] = useState([])

  // Hooks
  const {
    control,
    reset,
    handleSubmit,
    setValue,
    formState: { errors }
  } = useForm({
    defaultValues: {
      user_name: '',
      email: '',
      mobile: '',
      password: '',
      reported_to: '',
      role: '',
      department: '',
      is_admin: 'false',
      status: ''
    }
  })

  // Fetch user, roles, and departments data
  useEffect(() => {
    const fetchData = async () => {
      if (open && taxId) {
        try {
          setIsLoading(true)

          // Fetch user data
          const userResponse = await axiosInstance.get(`user/${taxId}`)
          if (userResponse.status === 200 && userResponse.data?.data) {
            const user = userResponse.data.data
            setValue('user_name', user.user_name || '')
            setValue('email', user.email || '')
            setValue('mobile', user.mobile || '')
            setValue('password', '') // Password not fetched for security
            setValue('reported_to', user.reported_to || '')
            setValue('role', user.role?._id || '')
            setValue('department', user.department?._id || '')
            setValue('is_admin', user.is_admin ? 'true' : 'false')
            setValue('status', user.status ? 'Active' : 'Inactive')
          } else {
            toast.error('Failed to fetch user details')
            reset()
          }

          // Fetch reported_to and department options from user/all
          const usersResponse = await axiosInstance.get('user/all')
          if (usersResponse.status === 200 && Array.isArray(usersResponse.data?.data)) {
            // Set reported_to options
            setReportedToOptions(usersResponse.data.data.map(user => ({
              id: user._id,
              user_name: user.user_name
            })))

            // Extract unique departments
            const departments = usersResponse.data.data
              .filter(user => user.department && user.department._id && user.department.department)
              .map(user => ({
                id: user.department._id,
                department: user.department.department
              }))
            // Remove duplicates by id
            const uniqueDepartments = Array.from(
              new Map(departments.map(dept => [dept.id, dept])).values()
            )
            setDepartmentOptions(uniqueDepartments)
          }

          // Fetch role options
          const rolesResponse = await axiosInstance.get('role/all')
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

  const onSubmit = async data => {
    setIsSubmitting(true)
    const payload = {
      user_name: data.user_name,
      email: data.email,
      mobile: data.mobile,
      password: data.password || undefined, // Only include password if provided
      reported_to: data.reported_to || null, // Allow null for reported_to
      role: data.role,
      department: data.department,
      is_admin: data.is_admin === 'true',
      status: data.status === 'Active'
    }

    try {
      const response = await axiosInstance.put(`/user/${taxId}`, payload)
      if (response.status === 200 && response.data?.data) {
        const updatedUser = response.data.data
        setData(prevData =>
          prevData.map(item =>
            item.id === taxId
              ? {
                  id: updatedUser._id,
                  user_name: updatedUser.user_name,
                  email: updatedUser.email,
                  mobile: updatedUser.mobile,
                  reported_to: updatedUser.reported_to || 'N/A',
                  role_name: roleOptions.find(role => role.id === updatedUser.role?._id)?.role_name || 'N/A',
                  department: departmentOptions.find(dept => dept.id === updatedUser.department?._id)?.department || 'N/A',
                  is_admin: updatedUser.is_admin ? 'Yes' : 'No',
                  status: updatedUser.status,
                  createdBy: updatedUser.created_by?.user_name || 'Unknown',
                  createdDate: updatedUser.created_date
                }
              : item
          )
        )
        toast.success('User updated successfully')
        refreshData()
        handleReset()
      } else {
        toast.error('Failed to update user')
      }
    } catch (error) {
      console.error('Error updating user:', error)
      const errorMessage = error.response?.data?.message || error.message || 'Unknown error'
      if (error.response?.status === 400 && errorMessage.includes('already exists')) {
        toast.error('User with this email or username already exists')
      } else if (error.response?.status === 401) {
        toast.error('Session expired. Please log in again.')
      } else {
        toast.error(`Failed to update user: ${errorMessage}`)
      }
    } finally {
      setIsSubmitting(false)
    }
  }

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
        <Typography variant='h5'>Edit User</Typography>
        <IconButton size='small' onClick={handleReset}>
          <i className='ri-close-line text-2xl' />
        </IconButton>
      </div>
      <Divider />
      <PerfectScrollbar options={{ wheelPropagation: false, suppressScrollX: true }}>
        <div className='p-5'>
          {isLoading ? (
            <div className='flex justify-center items-center h-64'>
              <Typography>Loading...</Typography>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-5'>
              <Controller
                name='user_name'
                control={control}
                rules={{ required: 'User name is required' }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label='User Name'
                    placeholder='e.g., John Doe'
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
                    <Select {...field} labelId='reported-to-label' id='reported-to-select' label='Reported To'>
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
                rules={{ required: 'Role is required' }}
                render={({ field }) => (
                  <FormControl fullWidth error={Boolean(errors.role)}>
                    <InputLabel id='role-label'>Role</InputLabel>
                    <Select {...field} labelId='role-label' id='role-select' label='Role'>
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
                rules={{ required: 'Department is required' }}
                render={({ field }) => (
                  <FormControl fullWidth error={Boolean(errors.department)}>
                    <InputLabel id='department-label'>Department</InputLabel>
                    <Select {...field} labelId='department-label' id='department-select' label='Department'>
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
                rules={{
                  required: 'Email is required',
                  pattern: {
                    value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                    message: 'Invalid email address'
                  }
                }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label='Email'
                    placeholder='e.g., john.doe@example.com'
                    error={Boolean(errors.email)}
                    helperText={errors.email?.message}
                  />
                )}
              />
              <Controller
                name='mobile'
                control={control}
                rules={{
                  required: 'Mobile number is required',
                  pattern: {
                    value: /^\+?\d{10,15}$/,
                    message: 'Invalid mobile number'
                  }
                }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label='Mobile'
                    placeholder='e.g., +1234567890'
                    error={Boolean(errors.mobile)}
                    helperText={errors.mobile?.message}
                  />
                )}
              />
              <Controller
                name='password'
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label='Password'
                    placeholder='Enter new password (optional)'
                    type='password'
                    error={Boolean(errors.password)}
                    helperText={errors.password?.message || 'Leave blank to keep unchanged'}
                  />
                )}
              />

              <Controller
                name='is_admin'
                control={control}
                rules={{ required: 'Admin status is required' }}
                render={({ field }) => (
                  <Typography fullWidth error={Boolean(errors.is_admin)}>
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 2,
                        border: '1px solid',
                        borderColor: errors.is_admin ? 'error.main' : 'divider',
                        borderRadius: 1,
                        p: 2
                      }}
                    >
                      <FormControlLabel
                        control={<Radio {...field} checked={field.value === 'true'} value='true' />}
                        label=""
                      />
                      <Typography variant='body1'>Is Admin</Typography>
                    </Box>
                    {errors.is_admin && <FormHelperText>{errors.is_admin.message}</FormHelperText>}
                  </Typography>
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
                      <MenuItem value=''>Select Status</MenuItem>
                      <MenuItem value='Active'>Active</MenuItem>
                      <MenuItem value='Inactive'>Inactive</MenuItem>
                    </Select>
                    {errors.status && <FormHelperText>{errors.status.message}</FormHelperText>}
                  </FormControl>
                )}
              />
              <div className='flex items-center gap-4'>
                <Button variant='contained' type='submit' disabled={isSubmitting}>
                  {isSubmitting ? 'Updating...' : 'Update'}
                </Button>
                <Button variant='outlined' color='error' onClick={handleReset}>
                  Cancel
                </Button>
              </div>
            </form>
          )}
        </div>
      </PerfectScrollbar>
    </Drawer>
  )
}

export default UserEditDrawer

