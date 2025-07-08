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
  const formatDate = dateString => {
    if (!dateString) return ''
    const date = new Date(dateString)
    const day = String(date.getDate()).padStart(2, '0')
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const year = date.getFullYear()
    return `${day}-${month}-${year}`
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
              <Select labelId='status-label' id='status-select' value={conditionData.status} label='Status' disabled>
                <MenuItem value='true'>Active</MenuItem>
                <MenuItem value='false'>Inactive</MenuItem>
              </Select>
            </FormControl>
            <TextField disabled id='created-by' label='Created By' value={conditionData.createdBy} fullWidth />
            <TextField
              disabled
              id='created-date'
              label='Created Date'
              value={formatDate(conditionData.createdDate)}
              fullWidth
            />
            <TextField
              disabled
              id='updated-date'
              label='Updated Date'
              value={formatDate(conditionData.updatedDate)}
              fullWidth
            />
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
