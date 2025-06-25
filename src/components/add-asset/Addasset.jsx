'use client'

// React Imports
import { useState, React } from 'react'

import { useRouter } from 'next/navigation'

// MUI Imports
import Card from '@mui/material/Card'
import Grid from '@mui/material/Grid2'
import Button from '@mui/material/Button'
import Tab from '@mui/material/Tab'
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import MenuItem from '@mui/material/MenuItem'
import Select from '@mui/material/Select'
import TabContext from '@mui/lab/TabContext'
import TabList from '@mui/lab/TabList'
import TabPanel from '@mui/lab/TabPanel'
import TextField from '@mui/material/TextField'
import CardContent from '@mui/material/CardContent'
import CardActions from '@mui/material/CardActions'
import Divider from '@mui/material/Divider'
import InputAdornment from '@mui/material/InputAdornment'
import IconButton from '@mui/material/IconButton'
import { styled } from '@mui/material/styles'

// Styled Component Imports

import { FormLabel, RadioGroup, FormControlLabel, Radio, Typography } from '@mui/material'

import { CloudUpload } from 'lucide-react'

import AppReactDatepicker from '@/libs/styles/AppReactDatepicker'

const AddAsset = () => {
  const router = useRouter()

  const [value, setValue] = useState('asset_master')

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    country: '',
    language: [],
    date: null,
    phoneNumber: '',
    username: '',
    email: '',
    password: '',
    isPasswordShown: false,
    confirmPassword: '',
    setIsConfirmPasswordShown: false,
    twitter: '',
    facebook: '',
    google: '',
    linkedin: '',
    instagram: '',
    quora: '',
    assetId: '',
    file: null,
    amcOrWarranty: ''
  })

  const handleClickShowPassword = () => setFormData(show => ({ ...show, isPasswordShown: !show.isPasswordShown }))

  const handleClickShowConfirmPassword = () =>
    setFormData(show => ({ ...show, setIsConfirmPasswordShown: !show.setIsConfirmPasswordShown }))

  const handleTabChange = (event, newValue) => {
    setValue(newValue)
  }

  const handleBackClick = () => {
    router.push('/asset-managements/asset-list')
  }

  const handleReset = () => {
    setFormData({
      firstName: '',
      lastName: '',
      country: '',
      language: [],
      date: null,
      phoneNumber: '',
      username: '',
      email: '',
      password: '',
      isPasswordShown: false,
      confirmPassword: '',
      setIsConfirmPasswordShown: false,
      twitter: '',
      facebook: '',
      google: '',
      linkedin: '',
      instagram: '',
      quora: '',
      assetId: '',
      file: null,
      amcOrWarranty: ''
    })
  }

  // const VisuallyHiddenInput = styled('input')({
  //   // clip: 'rect(0 0 0 0)',
  //   clipPath: 'inset(50%)',

  //   overflow: 'hidden',

  //   // bottom: 0,
  //   // left: 0,
  //   whiteSpace: 'nowrap',

  //   size: 'xs: 12, sm: 4'
  // })
  const handleFileChange = e => {
    if (e.target.files && e.target.files.length > 0) {
      setFormData({ ...formData, file: e.target.files[0] })
    }
  }
  return (
    <Card>
      <TabContext value={value}>
        <TabList variant='scrollable' onChange={handleTabChange} className='border-be mt-6'>
          <Tab label='Asset Master' value='asset_master' />
          <Tab label='Purchase Info' value='purchase_info' />
          <Tab label='Finance Info' value='finance_info' />
          <Tab label='Alloted Info' value='alloted_info' />
          <Tab label='Warranty Info' value='warranty_info' />
         
        </TabList>

        <form onSubmit={e => e.preventDefault()}>
          <CardContent>
            <TabPanel value='asset_master'>
              <Grid container spacing={5}>
                <Grid size={{ xs: 12, sm: 4 }}>
                  <FormControl fullWidth>
                    <InputLabel>Asset Id</InputLabel>
                    <Select
                      label='Asset Id'
                      value={formData.assetId}
                      onChange={e => setFormData({ ...formData, assetId: e.target.value })}
                    >
                      <MenuItem value='UK'>UK</MenuItem>
                      <MenuItem value='USA'>USA</MenuItem>
                      <MenuItem value='Australia'>Australia</MenuItem>
                      <MenuItem value='Germany'>Germany</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>

                <Grid size={{ xs: 12, sm: 4 }}>
                  <TextField
                    fullWidth
                    label='Asset Name'
                    placeholder='asset name'
                    value={formData.lastName}
                    onChange={e => setFormData({ ...formData, lastName: e.target.value })}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 4 }}>
                  <TextField
                    fullWidth
                    label='Asset Code'
                    placeholder='asset code '
                    value={formData.lastName}
                    onChange={e => setFormData({ ...formData, lastName: e.target.value })}
                  />
                </Grid>

                <Grid size={{ xs: 12, sm: 4 }}>
                  <FormControl fullWidth>
                    <InputLabel>Asset Category Id</InputLabel>
                    <Select
                      label='Asset Category Id'
                      value={formData.assetId}
                      onChange={e => setFormData({ ...formData, assetId: e.target.value })}
                    >
                      <MenuItem value='UK'>UK</MenuItem>
                      <MenuItem value='USA'>USA</MenuItem>
                      <MenuItem value='Australia'>Australia</MenuItem>
                      <MenuItem value='Germany'>Germany</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid size={{ xs: 12, sm: 4 }}>
                  <FormControl fullWidth>
                    <InputLabel>Asset Location Id</InputLabel>
                    <Select
                      label='Asset Location Id'
                      value={formData.assetId}
                      onChange={e => setFormData({ ...formData, assetId: e.target.value })}
                    >
                      <MenuItem value='UK'>UK</MenuItem>
                      <MenuItem value='USA'>USA</MenuItem>
                      <MenuItem value='Australia'>Australia</MenuItem>
                      <MenuItem value='Germany'>Germany</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid size={{ xs: 12, sm: 4 }}>
                  <FormControl fullWidth>
                    <InputLabel>Status</InputLabel>
                    <Select
                      label='Status'
                      value={formData.assetId}
                      onChange={e => setFormData({ ...formData, assetId: e.target.value })}
                    >
                      <MenuItem value='UK'>UK</MenuItem>
                      <MenuItem value='USA'>USA</MenuItem>
                      <MenuItem value='Australia'>Australia</MenuItem>
                      <MenuItem value='Germany'>Germany</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>

                <Grid size={{ xs: 12, sm: 4 }}>
                  <FormControl fullWidth>
                    <InputLabel>Model Id</InputLabel>
                    <Select
                      label='Model Id'
                      value={formData.assetId}
                      onChange={e => setFormData({ ...formData, assetId: e.target.value })}
                    >
                      <MenuItem value='UK'>UK</MenuItem>
                      <MenuItem value='USA'>USA</MenuItem>
                      <MenuItem value='Australia'>Australia</MenuItem>
                      <MenuItem value='Germany'>Germany</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid size={{ xs: 12, sm: 4 }}>
                  <FormControl fullWidth>
                    <InputLabel>Brand Id</InputLabel>
                    <Select
                      label='Brand Id'
                      value={formData.assetId}
                      onChange={e => setFormData({ ...formData, assetId: e.target.value })}
                    >
                      <MenuItem value='UK'>UK</MenuItem>
                      <MenuItem value='USA'>USA</MenuItem>
                      <MenuItem value='Australia'>Australia</MenuItem>
                      <MenuItem value='Germany'>Germany</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid size={{ xs: 12, sm: 4 }}>
                  <TextField
                    fullWidth
                    label='Serial No'
                    placeholder='serial no'
                    value={formData.lastName}
                    onChange={e => setFormData({ ...formData, lastName: e.target.value })}
                  />
                </Grid>

                <Grid size={{ xs: 12, sm: 4 }}>
                  <TextField
                    fullWidth
                    label='Description'
                    placeholder='description'
                    value={formData.lastName}
                    onChange={e => setFormData({ ...formData, lastName: e.target.value })}
                  />
                </Grid>

                <Grid size={{ xs: 12, sm: 4 }}>
                  <FormControl fullWidth>
                    <InputLabel>Condition</InputLabel>
                    <Select
                      label='Condition'
                      value={formData.assetId}
                      onChange={e => setFormData({ ...formData, assetId: e.target.value })}
                    >
                      <MenuItem value='UK'>UK</MenuItem>
                      <MenuItem value='USA'>USA</MenuItem>
                      <MenuItem value='Australia'>Australia</MenuItem>
                      <MenuItem value='Germany'>Germany</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                {/* <Grid size={{ xs: 12, sm: 4 }}>
                  <Button
                    component='label'
                    variant='outlined'
                    fullWidth
                    startIcon={<CloudUpload />}
                    sx={{
                      height: '56px',
                      fontSize: '0.86rem',
                      color: '#6b7280',
                      borderColor: '#d1d5db',
                      borderRadius: '8px',
                      textTransform: 'none',
                      justifyContent: 'flex-start'
                    }}
                  >
                    Upload Files
                    <input
                      hidden
                      type='file'
                      multiple
                      onChange={event => {
                        const files = event.target.files

                        if (files.length > 0) {
                          console.log('Selected files:', files)
                        }
                      }}
                    />
                  </Button>
                </Grid> */}
                <Grid size={{ xs: 12, sm: 4 }}>
                  <Button
                    variant='outlined'
                    component='label'
                    fullWidth
                    className='h-[56px] text-gray-500 border-gray-300'
                  >
                    <CloudUpload className='text-gray-500' />
                    Upload File
                    <input type='file' hidden onChange={handleFileChange} className='text-gray-500' />
                  </Button>
                  {formData.file && (
                    <Typography variant='body2' mt={1}>
                      {formData.file.name}
                    </Typography>
                  )}
                </Grid>
              </Grid>
            </TabPanel>
            <TabPanel value='purchase_info'>
              <Grid container spacing={5}>
                <Grid size={{ xs: 12, sm: 4 }}>
                  <TextField
                    fullWidth
                    label='Vendor Name'
                    placeholder='vendor name'
                    value={formData.firstName}
                    onChange={e => setFormData({ ...formData, firstName: e.target.value })}
                  />
                </Grid>

                <Grid size={{ xs: 12, sm: 4 }}>
                  <TextField
                    fullWidth
                    label='Invoice No'
                    type='number'
                    placeholder='invoice no'
                    value={formData.phoneNumber}
                    onChange={e => setFormData({ ...formData, phoneNumber: e.target.value })}
                  />
                </Grid>

                <Grid size={{ xs: 12, sm: 4 }}>
                  <AppReactDatepicker
                    selected={formData.date}
                    showYearDropdown
                    showMonthDropdown
                    onChange={date => setFormData({ ...formData, date })}
                    placeholderText='MM/DD/YYYY'
                    customInput={<TextField fullWidth label='Invoice Date' placeholder='MM-DD-YYYY' />}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 4 }}>
                  <AppReactDatepicker
                    selected={formData.date}
                    showYearDropdown
                    showMonthDropdown
                    onChange={date => setFormData({ ...formData, date })}
                    placeholderText='MM/DD/YYYY'
                    customInput={<TextField fullWidth label='Purchase Date' placeholder='MM-DD-YYYY' />}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 4 }}>
                  <TextField
                    fullWidth
                    label='Purchase Price'
                    type='number'
                    placeholder='purchase price'
                    value={formData.phoneNumber}
                    onChange={e => setFormData({ ...formData, phoneNumber: e.target.value })}
                  />
                </Grid>
              </Grid>
            </TabPanel>
            <TabPanel value='finance_info'>
              <Grid container spacing={5}>
                <Grid size={{ xs: 12, sm: 4 }}>
                  <TextField
                    fullWidth
                    label='Capitalization Price'
                    type='number'
                    placeholder='capitalization price'
                    value={formData.phoneNumber}
                    onChange={e => setFormData({ ...formData, phoneNumber: e.target.value })}
                  />
                </Grid>

                <Grid size={{ xs: 12, sm: 4 }}>
                  <AppReactDatepicker
                    selected={formData.date}
                    showYearDropdown
                    showMonthDropdown
                    onChange={date => setFormData({ ...formData, date })}
                    placeholderText='MM/DD/YYYY'
                    customInput={<TextField fullWidth label='Capitalization Date' placeholder='MM-DD-YYYY' />}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 4 }}>
                  <AppReactDatepicker
                    selected={formData.date}
                    showYearDropdown
                    showMonthDropdown
                    onChange={date => setFormData({ ...formData, date })}
                    placeholderText='MM/DD/YYYY'
                    customInput={<TextField fullWidth label='End Of Life' placeholder='MM-DD-YYYY' />}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 4 }}>
                  <TextField
                    fullWidth
                    label='Depreciation%'
                    placeholder='depreciation%'
                    value={formData.lastName}
                    onChange={e => setFormData({ ...formData, lastName: e.target.value })}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 4 }}>
                  <TextField
                    fullWidth
                    label='Income Tax Depreciation%'
                    placeholder='income tax depreciation'
                    value={formData.lastName}
                    onChange={e => setFormData({ ...formData, lastName: e.target.value })}
                  />
                </Grid>
              </Grid>
            </TabPanel>
            <TabPanel value='alloted_info'>
              <Grid container spacing={5}>
                <Grid size={{ xs: 12, sm: 4 }}>
                  <FormControl fullWidth>
                    <InputLabel>Department Id</InputLabel>
                    <Select
                      label='Department Id'
                      value={formData.assetId}
                      onChange={e => setFormData({ ...formData, assetId: e.target.value })}
                    >
                      <MenuItem value='UK'>UK</MenuItem>
                      <MenuItem value='USA'>USA</MenuItem>
                      <MenuItem value='Australia'>Australia</MenuItem>
                      <MenuItem value='Germany'>Germany</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid size={{ xs: 12, sm: 4 }}>
                  <FormControl fullWidth>
                    <InputLabel>Alloted To</InputLabel>
                    <Select
                      label='Alloted To'
                      value={formData.assetId}
                      onChange={e => setFormData({ ...formData, assetId: e.target.value })}
                    >
                      <MenuItem value='UK'>UK</MenuItem>
                      <MenuItem value='USA'>USA</MenuItem>
                      <MenuItem value='Australia'>Australia</MenuItem>
                      <MenuItem value='Germany'>Germany</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid size={{ xs: 12, sm: 4 }}>
                  <AppReactDatepicker
                    selected={formData.date}
                    showYearDropdown
                    showMonthDropdown
                    onChange={date => setFormData({ ...formData, date })}
                    placeholderText='MM/DD/YYYY'
                    customInput={<TextField fullWidth label='Alloted UpTo' placeholder='MM-DD-YYYY' />}
                  />
                </Grid>
              </Grid>
            </TabPanel>
            <TabPanel value='warranty_info'>
              <Grid container spacing={5}>
                <Grid size={{ xs: 12, sm: 4 }}>
                  <FormControl fullWidth>
                    <InputLabel>AMC Vendor</InputLabel>
                    <Select
                      label='AMC Vendor'
                      value={formData.assetId}
                      onChange={e => setFormData({ ...formData, assetId: e.target.value })}
                    >
                      <MenuItem value='UK'>UK</MenuItem>
                      <MenuItem value='USA'>USA</MenuItem>
                      <MenuItem value='Australia'>Australia</MenuItem>
                      <MenuItem value='Germany'>Germany</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>

                <Grid size={{ xs: 12, sm: 4 }}>
                  <AppReactDatepicker
                    selected={formData.date}
                    showYearDropdown
                    showMonthDropdown
                    onChange={date => setFormData({ ...formData, date })}
                    placeholderText='MM/DD/YYYY'
                    customInput={<TextField fullWidth label='AMC Start Date' placeholder='MM-DD-YYYY' />}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 4 }}>
                  <AppReactDatepicker
                    selected={formData.date}
                    showYearDropdown
                    showMonthDropdown
                    onChange={date => setFormData({ ...formData, date })}
                    placeholderText='MM/DD/YYYY'
                    customInput={<TextField fullWidth label='AMC End Date' placeholder='MM-DD-YYYY' />}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 4 }}>
                  <AppReactDatepicker
                    selected={formData.date}
                    showYearDropdown
                    showMonthDropdown
                    onChange={date => setFormData({ ...formData, date })}
                    placeholderText='MM/DD/YYYY'
                    customInput={<TextField fullWidth label='Warranty Start Date' placeholder='MM-DD-YYYY' />}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 4 }}>
                  <AppReactDatepicker
                    selected={formData.date}
                    showYearDropdown
                    showMonthDropdown
                    onChange={date => setFormData({ ...formData, date })}
                    placeholderText='MM/DD/YYYY'
                    customInput={<TextField fullWidth label='Warranty End Date' placeholder='MM-DD-YYYY' />}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 4 }}>
                  <AppReactDatepicker
                    selected={formData.date}
                    showYearDropdown
                    showMonthDropdown
                    onChange={date => setFormData({ ...formData, date })}
                    placeholderText='MM/DD/YYYY'
                    customInput={<TextField fullWidth label='Created Date' placeholder='MM-DD-YYYY' />}
                  />
                </Grid>
                <Grid item xs={12} sm={4}>
                  <FormControl component='fieldset' fullWidth>
                    <FormLabel className='text-textPrimary'>AMC or Out Of Warranty</FormLabel>
                    <RadioGroup
                      row
                      name='amcOrWarranty'
                      value={formData.amcOrWarranty}
                      onChange={e => setFormData({ ...formData, amcOrWarranty: e.target.value })}
                    >
                      <FormControlLabel value='amc' control={<Radio />} label='AMC' />
                      <FormControlLabel value='warranty' control={<Radio />} label='Warranty' />
                    </RadioGroup>
                  </FormControl>
                </Grid>
              </Grid>
            </TabPanel>
          </CardContent>
          <Divider />
          <CardActions>
            <Button type='submit' variant='contained'>
              Submit
            </Button>
             <Button variant='outlined' color='secondary' onClick={() => window.history.back()}>
                        Cancel
                      </Button>
          </CardActions>
        </form>
      </TabContext>
    </Card>
  )
}

export default AddAsset
