// // React Imports
// import { useState } from 'react'

// // MUI Imports
// import Button from '@mui/material/Button'
// import Drawer from '@mui/material/Drawer'
// import Divider from '@mui/material/Divider'
// import FormControl from '@mui/material/FormControl'
// import IconButton from '@mui/material/IconButton'
// import InputLabel from '@mui/material/InputLabel'
// import MenuItem from '@mui/material/MenuItem'
// import Select from '@mui/material/Select'
// import Switch from '@mui/material/Switch'
// import TextField from '@mui/material/TextField'
// import FormHelperText from '@mui/material/FormHelperText'
// import Typography from '@mui/material/Typography'

// import { DemoContainer } from '@mui/x-date-pickers/internals/demo'
// import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
// import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
// import { DateField } from '@mui/x-date-pickers/DateField'

// // Third-party Imports
// import PerfectScrollbar from 'react-perfect-scrollbar'
// import { useForm, Controller } from 'react-hook-form'
// import dayjs from 'dayjs'


// export const country = {
//   india: { country: 'India' },
//   australia: { country: 'Australia' },
//   france: { country: 'France' },
//   brazil: { country: 'Brazil' },
//   us: { country: 'United States' },
//   china: { country: 'China' }
// }

// // Vars
// const initialData = {
//   contact: '',
//   address1: '',
//   address2: '',
//   town: '',
//   state: '',
//   postcode: ''
// }

// const ConditionViewDrawer = props => {
//   const [status, setStatus] = useState('')
//   const [parentCategory, setParentCategory] = useState('')

//   // Props
//   const { open, handleClose, setData, customerData } = props

//   // States
//   const [formData, setFormData] = useState(initialData)

//   // Hooks
//   const {
//     control,
//     reset: resetForm,
//     handleSubmit,
//     formState: { errors }
//   } = useForm({
//     defaultValues: {
//       fullName: '',
//       email: '',
//       country: ''
//     }
//   })

//   const onSubmit = data => {
//     const newData = {
//       id: (customerData?.length && customerData?.length + 1) || 1,
//       customer: data.fullName,
//       customerId: customerData?.[Math.floor(Math.random() * 100) + 1].customerId ?? '1',
//       email: data.email,
//       country: `${country[data.country].country}`,
//       countryCode: 'st',
//       countryFlag: `/images/cards/${data.country}.png`,
//       order: Math.floor(Math.random() * 1000) + 1,
//       totalSpent: Math.floor(Math.random() * (1000000 - 100) + 100) / 100,
//       avatar: `/images/avatars/${Math.floor(Math.random() * 8) + 1}.png`
//     }

//     setData([...(customerData ?? []), newData])
//     resetForm({ fullName: '', email: '', country: '' })
//     setFormData(initialData)
//     handleClose()
//   }

//   const handleReset = () => {
//     handleClose()
//     resetForm({ fullName: '', email: '', country: '' })
//     setFormData(initialData)
//   }

//   return (
//     <Drawer
//       open={open}
//       anchor='right'
//       variant='temporary'
//       onClose={handleReset}
//       ModalProps={{ keepMounted: true }}
//       sx={{ '& .MuiDrawer-paper': { width: { xs: 300, sm: 400 } } }}
//     >
//       <div className='flex items-center justify-between p-5'>
//         <Typography variant='h5'>View Condition</Typography>
//         <IconButton size='small' onClick={handleReset}>
//           <i className='ri-close-line text-2xl' />
//         </IconButton>
//       </div>
//       <Divider />
//       <PerfectScrollbar options={{ wheelPropagation: false, suppressScrollX: true }}>
//         <div className='p-5'>
//           <form onSubmit={handleSubmit(data => onSubmit(data))} className='flex flex-col gap-5'>
//             {/* <Typography color='text.primary' className='font-medium'>
//               Basic Information
//             </Typography> */}
//             <TextField disabled id='outlined-disabled' label='Condition' defaultValue='Hello World' />
//             <FormControl fullWidth>
//               <InputLabel id='country' error={Boolean(errors.country)}></InputLabel>
              
//               <FormControl fullWidth variant='outlined' className=''>
//                 <InputLabel id='chip-select-label' shrink>
//                   Status
//                 </InputLabel>
//                 <Select
//                   labelId='chip-select-label'
//                   id='chip-select'
//                   value={status}
//                   onChange={e => setStatus(e.target.value)}
//                   label='Status'
//                   displayEmpty
//                   disabled
//                 >
//                   <MenuItem value=''>
//                     <span>publish</span>
//                   </MenuItem>
//                   <MenuItem value='Inactive'>Inactive</MenuItem>
//                   <MenuItem value='Publish'>Publish</MenuItem>
//                   <MenuItem value='Scheduled'>Scheduled</MenuItem>
//                 </Select>
//               </FormControl>

//               <LocalizationProvider dateAdapter={AdapterDayjs}>
//                 <DemoContainer components={['DateField', 'DateField']}>
//                   <DateField
//                     className='mt-5'
//                     id='outlined-disabled'
//                     label='Created date'
//                     fullWidth
//                     disabled
//                     defaultValue={dayjs('2022-04-17')}
//                     format='MM-DD-YYYY'
//                   />
//                 </DemoContainer>
//               </LocalizationProvider>
//               <LocalizationProvider dateAdapter={AdapterDayjs}>
//                 <DemoContainer components={['DateField', 'DateField']}>
//                   <DateField
//                     className='mt-5'
//                     id='outlined-disabled'
//                     label='Updated date'
//                     fullWidth
//                     disabled
//                     defaultValue={dayjs('2022-04-17')}
//                     format='MM-DD-YYYY'
//                   />
//                 </DemoContainer>
//               </LocalizationProvider>

//               <TextField
//                 disabled
//                 id='outlined-disabled'
//                 label='Created by'
//                 defaultValue='Sohan'
//                 className='mt-[22px]'
//               />
             

//               {errors.country && <FormHelperText error>This field is required.</FormHelperText>}
//             </FormControl>

//             <div className='flex items-center gap-4'>
//               <Button variant='contained' type='submit' disabled>
//                 Submit
//               </Button>
//               {/* <Button variant='outlined' color='error' type='reset' onClick={handleReset}>
//                 Discard
//               </Button> */}
//             </div>
//           </form>
//         </div>
//       </PerfectScrollbar>
//     </Drawer>
//   )
// }

// export default ConditionViewDrawer
'use client'

import { useEffect, useState } from 'react'
import Drawer from '@mui/material/Drawer'
import Divider from '@mui/material/Divider'
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import MenuItem from '@mui/material/MenuItem'
import Select from '@mui/material/Select'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import IconButton from '@mui/material/IconButton'
import Button from '@mui/material/Button'
import PerfectScrollbar from 'react-perfect-scrollbar'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { DateField } from '@mui/x-date-pickers/DateField'
import dayjs from 'dayjs'

const ConditionViewDrawer = ({ open, handleClose, categoryData }) => {
  const [conditionData, setConditionData] = useState({
    conditionName: 'N/A',
    status: '',
    createdBy: 'Unknown',
    createdDate: new Date().toISOString(),
    updatedDate: new Date().toISOString()
  })

  useEffect(() => {
    if (open && categoryData) {
      setConditionData({
        conditionName: categoryData.conditionName || 'N/A',
        status: categoryData.status ? 'true' : 'false',
        createdBy: categoryData.createdBy || 'Unknown',
        createdDate: categoryData.createdDate || new Date().toISOString(),
        updatedDate: categoryData.updatedDate || categoryData.createdDate || new Date().toISOString()
      })
    }
  }, [open, categoryData])

  const handleReset = () => {
    setConditionData({
      conditionName: 'N/A',
      status: '',
      createdBy: 'Unknown',
      createdDate: new Date().toISOString(),
      updatedDate: new Date().toISOString()
    })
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
        <Typography variant='h5'>View Condition Details</Typography>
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
              id='condition-name'
              label='Condition Name'
              value={conditionData.conditionName}
              fullWidth
            />
            <FormControl fullWidth variant='outlined'>
              <InputLabel id='status-label'>Status</InputLabel>
              <Select
                labelId='status-label'
                id='status-select'
                value={conditionData.status}
                label='Status'
                disabled
              >
                <MenuItem value='true'>Active</MenuItem>
                <MenuItem value='false'>Inactive</MenuItem>
              </Select>
            </FormControl>
            <TextField
              disabled
              id='created-by'
              label='Created By'
              value={conditionData.createdBy}
              fullWidth
            />
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DateField
                id='created-date'
                label='Created Date'
                value={dayjs(conditionData.createdDate)}
                fullWidth
                disabled
                format='MM-DD-YYYY'
              />
            </LocalizationProvider>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DateField
                id='updated-date'
                label='Updated Date'
                value={dayjs(conditionData.updatedDate)}
                fullWidth
                disabled
                format='MM-DD-YYYY'
              />
            </LocalizationProvider>
            <div className='flex justify-end'>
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

export default ConditionViewDrawer
