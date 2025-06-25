'use client'

// React Imports
import { useState } from 'react'
import React from 'react';

import { useRouter } from 'next/navigation';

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
import { styled } from '@mui/material/styles';


// Styled Component Imports
import AppReactDatepicker from '@/libs/styles/AppReactDatepicker'
import {
  
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio
} from '@mui/material';
import { CloudUpload } from 'lucide-react';

const ViewAsset = () => {
    const router = useRouter();
  // States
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
    assetId:'',
    file:null,
    amcOrWarranty:''
  })

  const handleClickShowPassword = () => setFormData(show => ({ ...show, isPasswordShown: !show.isPasswordShown }))

  const handleClickShowConfirmPassword = () =>
    setFormData(show => ({ ...show, setIsConfirmPasswordShown: !show.setIsConfirmPasswordShown }))

  const handleTabChange = (event, newValue) => {
    setValue(newValue)
  }
  const handleCancel = () => {
 
  handleBackClick(); // Navigate back
};
 const handleBackClick = () => {
    router.push('/asset-managements/asset-list');
  };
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
      file:null,
      amcOrWarranty:''
    })
  }

  const VisuallyHiddenInput = styled('input')({
  // clip: 'rect(0 0 0 0)',
  clipPath: 'inset(50%)',
  // height: 1,
  overflow: 'hidden',
  // position: 'absolute',
  // bottom: 0,
  // left: 0,
  whiteSpace: 'nowrap',
  // width: 1,
  
  size:'xs: 12, sm: 4',
  
});

  return (
    <Card>
      <TabContext value={value} >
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
                {/* <Grid size={{ xs: 12, sm: 4 }}>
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
                </Grid> */}
                <Grid size={{ xs: 12, sm: 4 }}>
                <FormControl fullWidth variant='outlined'>
                  <InputLabel id='chip-select-label' shrink disabled>
                    Asset Id
                  </InputLabel>
                  <Select
                    labelId='chip-select-label'
                    id='chip-select'
                    value={status}
                    onChange={e => setStatus(e.target.value)}
                    label='Status'
                    displayEmpty
                    disabled
                  >
                    <MenuItem value=''>
                      <span>Select Asset</span>
                    </MenuItem>
                    <MenuItem value='Intel'>Intel</MenuItem>
                    <MenuItem value='AMD'>AMD</MenuItem>
                    <MenuItem value='Apple'>Apple Silicon</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
                <Grid size={{ xs: 12, sm: 4 }}>
                <TextField fullWidth disabled id='outlined-disabled' label='Asset name' defaultValue='Hello World' />
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}>
                <TextField fullWidth disabled id='outlined-disabled' label='Asset Code' defaultValue='3A8776K' />
              </Grid>
                
                <Grid size={{ xs: 12, sm: 4 }}>
                <FormControl fullWidth variant='outlined'>
                  <InputLabel id='chip-select-label' shrink disabled>
                    Asset Category
                  </InputLabel>
                  <Select
                    labelId='chip-select-label'
                    id='chip-select'
                    value={status}
                    onChange={e => setStatus(e.target.value)}
                    label='Status'
                    displayEmpty
                    disabled
                  >
                    <MenuItem value=''>
                      <span>Select Category</span>
                    </MenuItem>
                    <MenuItem value='Intel'>Intel</MenuItem>
                    <MenuItem value='AMD'>AMD</MenuItem>
                    <MenuItem value='Apple'>Apple Silicon</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
                 <Grid size={{ xs: 12, sm: 4 }}>
                <FormControl fullWidth variant='outlined'>
                  <InputLabel id='chip-select-label' shrink disabled>
                    Asset location id
                  </InputLabel>
                  <Select
                    labelId='chip-select-label'
                    id='chip-select'
                    value={status}
                    onChange={e => setStatus(e.target.value)}
                    displayEmpty
                    disabled
                  >
                    <MenuItem value=''>
                      <span>Select Location</span>
                    </MenuItem>
                    <MenuItem value='Intel'>Intel</MenuItem>
                    <MenuItem value='AMD'>AMD</MenuItem>
                    <MenuItem value='Apple'>Apple Silicon</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
                 <Grid size={{ xs: 12, sm: 4 }}>
                <FormControl fullWidth variant='outlined'>
                  <InputLabel id='chip-select-label' shrink disabled>
                    Status
                  </InputLabel>
                  <Select
                    labelId='chip-select-label'
                    id='chip-select'
                    value={status}
                    onChange={e => setStatus(e.target.value)}
                    label='Status'
                    displayEmpty
                    disabled
                  >
                    <MenuItem value=''>
                      <span>Select Status</span>
                    </MenuItem>
                    <MenuItem value='Intel'>Intel</MenuItem>
                    <MenuItem value='AMD'>AMD</MenuItem>
                    <MenuItem value='Apple'>Apple Silicon</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
                
                
                <Grid size={{ xs: 12, sm: 4 }}>
                <FormControl fullWidth variant='outlined'>
                  <InputLabel id='chip-select-label' shrink disabled>
                    Model
                  </InputLabel>
                  <Select
                    labelId='chip-select-label'
                    id='chip-select'
                    value={status}
                    onChange={e => setStatus(e.target.value)}
                    label='Model'
                    displayEmpty
                    disabled
                  >
                    <MenuItem value=''>
                      <span>Select Model</span>
                    </MenuItem>
                    <MenuItem value='Intel'>Intel</MenuItem>
                    <MenuItem value='AMD'>AMD</MenuItem>
                    <MenuItem value='Apple'>Apple Silicon</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
                <Grid size={{ xs: 12, sm: 4 }}>
                               <FormControl fullWidth variant='outlined'>
                                 <InputLabel id='chip-select-label' shrink disabled>
                                   Brand
                                 </InputLabel>
                                 <Select
                                   labelId='chip-select-label'
                                   id='chip-select'
                                   value={status}
                                   onChange={e => setStatus(e.target.value)}
                                   label='Status'
                                   displayEmpty
                                   disabled
                                 >
                                   <MenuItem value=''>
                                     <span>Select Brand</span>
                                   </MenuItem>
                                   <MenuItem value='Intel'>Intel</MenuItem>
                                   <MenuItem value='AMD'>AMD</MenuItem>
                                   <MenuItem value='Apple'>Apple Silicon</MenuItem>
                                 </Select>
                               </FormControl>
                             </Grid>
               <Grid size={{ xs: 12, sm: 4 }}>
                <TextField fullWidth disabled id='outlined-disabled' label='Serial No' defaultValue='78665' />
              </Grid>
                
              <Grid size={{ xs: 12, sm: 4 }}>
                <TextField
                fullWidth
                  disabled
                  id='outlined-disabled'
                  label='Description'
                  defaultValue='This is a sample description'
                />
              </Grid>
                
                
              <Grid size={{ xs: 12, sm: 4 }}>
                             
                             <FormControl fullWidth variant='outlined'>
                               <InputLabel id='chip-select-label' shrink disabled>
                                 Condition
                               </InputLabel>
                               <Select
                                 labelId='chip-select-label'
                                 id='chip-select'
                                 value={status}
                                 onChange={e => setStatus(e.target.value)}
                                 label='Status'
                                 displayEmpty
                                 disabled
                               >
                                 <MenuItem value=''>
                                   <span>Select Condition</span>
                                 </MenuItem>
                                 <MenuItem value='Intel'>Intel</MenuItem>
                                 <MenuItem value='AMD'>AMD</MenuItem>
                                 <MenuItem value='Apple'>Apple Silicon</MenuItem>
                               </Select>
                             </FormControl>
                           </Grid>
                <Grid size={{xs:12, sm:4}}>
                  <Button
                  disabled
                    component="label"
                    variant="outlined"
                    fullWidth
                    startIcon={<CloudUpload />}
                    sx={{
                          height: '56px', 
                          fontSize: '0.86rem',
                          color: '#6b7280',       
                          borderColor: '#d1d5db', 
                          borderRadius: '8px',
                          textTransform: 'none',
                          justifyContent: 'flex-start', 
                       }}
                  
                  >
                     Upload Files
                     <input
                        hidden
                        type="file"
                        multiple
                           onChange={(event) => {
                         const files = event.target.files;
                          if (files.length > 0) {
                          console.log('Selected files:', files);
                            }
                         }}
                    />
                 </Button>
              </Grid>

            </Grid>
          </TabPanel>
            <TabPanel value='purchase_info'>
              <Grid container spacing={5}>
                  <Grid size={{ xs: 12, sm: 4 }}>
                <TextField fullWidth disabled id='outlined-disabled' label='Vendor name' defaultValue='Hello World' />
              </Grid>
                
                   <Grid size={{ xs: 12, sm: 4 }}>
                <TextField fullWidth disabled id='outlined-disabled' label='Invoice No' defaultValue='89H569' />
              </Grid>
                
                {/* <Grid size={{ xs: 12, sm: 4 }}>
                  <AppReactDatepicker
                    selected={formData.date}
                    showYearDropdown
                    showMonthDropdown
                    onChange={date => setFormData({ ...formData, date })}
                    placeholderText='MM/DD/YYYY'
                    customInput={  <TextField fullWidth disabled id='outlined-disabled' label='Invoice date' defaultValue='MM-DD-YY' />}
                  />
                </Grid> */}
                <Grid size={{ xs: 12, sm: 4 }}>
                <TextField fullWidth disabled id='outlined-disabled' label='Invoice date' defaultValue='16-06-2025' />
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}>
                <TextField fullWidth disabled id='outlined-disabled' label='Purchase date' defaultValue='22-06-2025' />
              </Grid>
                {/* <Grid size={{ xs: 12, sm: 4 }}>
                  <TextField
                    fullWidth
                    label='Purchase Price'
                    type='number'
                    placeholder='purchase price'
                    value={formData.phoneNumber}
                    onChange={e => setFormData({ ...formData, phoneNumber: e.target.value })}
                  />
                </Grid> */}
                 <Grid size={{ xs: 12, sm: 4 }}>
                <TextField fullWidth disabled id='outlined-disabled' label='Purchase Price' defaultValue='NA' />
              </Grid>
              </Grid>
            </TabPanel>
            <TabPanel value='finance_info'>
              <Grid container spacing={5}>
                {/* <Grid size={{ xs: 12, sm: 4 }}>
                  <TextField
                    fullWidth
                    label='Capitalization Price'
                    type='number'
                    placeholder='capitalization price'
                    value={formData.phoneNumber}
                    onChange={e => setFormData({ ...formData, phoneNumber: e.target.value })}
                  />
                </Grid> */}
                 <Grid size={{ xs: 12, sm: 4 }}>
                <TextField fullWidth disabled id='outlined-disabled' label='Capitalization Price' defaultValue='16-06-2025' />
              </Grid>
                
                {/* <Grid size={{ xs: 12, sm: 4 }}>
                  <AppReactDatepicker
                    selected={formData.date}
                    showYearDropdown
                    showMonthDropdown
                    onChange={date => setFormData({ ...formData, date })}
                    placeholderText='MM/DD/YYYY'
                    customInput={<TextField fullWidth label='Capitalization Date' placeholder='MM-DD-YYYY' />}
                  />
                </Grid> */}
                 <Grid size={{ xs: 12, sm: 4 }}>
                <TextField fullWidth disabled id='outlined-disabled' label='Capitalization Date' defaultValue='1-06-2025' />
              </Grid>
                {/* <Grid size={{ xs: 12, sm: 4 }}>
                  <AppReactDatepicker
                    selected={formData.date}
                    showYearDropdown
                    showMonthDropdown
                    onChange={date => setFormData({ ...formData, date })}
                    placeholderText='MM/DD/YYYY'
                    customInput={<TextField fullWidth label='End Of Life' placeholder='MM-DD-YYYY' />}
                  />
                </Grid> */}
                 <Grid size={{ xs: 12, sm: 4 }}>
                <TextField fullWidth disabled id='outlined-disabled' label='End of life' defaultValue='5-09-2025' />
              </Grid>
               <Grid size={{ xs: 12, sm: 4 }}>
                <TextField fullWidth disabled id='outlined-disabled' label='Depreciation%' defaultValue='Hello World' />
              </Grid>
                <Grid size={{ xs: 12, sm: 4 }}>
                <TextField fullWidth disabled id='outlined-disabled' label='Income Tax Depreciation%' defaultValue='Hello World' />
              </Grid>
                
              </Grid>
            </TabPanel>
            <TabPanel value='alloted_info'>
              <Grid container spacing={5}>
                  <Grid size={{ xs: 12, sm: 4 }}>
                <FormControl fullWidth variant='outlined'>
                  <InputLabel id='chip-select-label' shrink disabled>
                Deaprtment id
                  </InputLabel>
                  <Select
                    labelId='chip-select-label'
                    id='chip-select'
                    value={status}
                    onChange={e => setStatus(e.target.value)}
                    label='Status'
                    displayEmpty
                    disabled
                  >
                    <MenuItem value=''>
                      <span>Select department</span>
                    </MenuItem>
                    <MenuItem value='Intel'>Intel</MenuItem>
                    <MenuItem value='AMD'>AMD</MenuItem>
                    <MenuItem value='Apple'>Apple Silicon</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
                 <Grid size={{ xs: 12, sm: 4 }}>
                <FormControl fullWidth variant='outlined'>
                  <InputLabel id='chip-select-label' shrink disabled>
                    Alloted To
                  </InputLabel>
                  <Select
                    labelId='chip-select-label'
                    id='chip-select'
                    value={status}
                    onChange={e => setStatus(e.target.value)}
                    label='Status'
                    displayEmpty
                    disabled
                  >
                    <MenuItem value=''>
                      <span>Select Alloted</span>
                    </MenuItem>
                    <MenuItem value='Intel'>Intel</MenuItem>
                    <MenuItem value='AMD'>AMD</MenuItem>
                    <MenuItem value='Apple'>Apple Silicon</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
                {/* <Grid size={{ xs: 12, sm: 4 }}>
                  <AppReactDatepicker
                    selected={formData.date}
                    showYearDropdown
                    showMonthDropdown
                    onChange={date => setFormData({ ...formData, date })}
                    placeholderText='MM/DD/YYYY'
                    customInput={<TextField fullWidth label='Alloted UpTo' placeholder='MM-DD-YYYY' />}
                  />
                </Grid> */}
                 <Grid size={{ xs: 12, sm: 4 }}>
                <TextField fullWidth disabled id='outlined-disabled' label='Alloted Up To' defaultValue='29-04-2025' />
              </Grid>
                
              </Grid>
            </TabPanel>
            <TabPanel value='warranty_info'>
              <Grid container spacing={5}>
                
                  <Grid size={{ xs: 12, sm: 4 }}>
                             
                             <FormControl fullWidth variant='outlined'>
                               <InputLabel id='chip-select-label' shrink disabled>
                                 AMC Vendor
                               </InputLabel>
                               <Select
                                 labelId='chip-select-label'
                                 id='chip-select'
                                 value={status}
                                 onChange={e => setStatus(e.target.value)}
                                 label='Status'
                                 displayEmpty
                                 disabled
                               >
                                 <MenuItem value=''>
                                   <span>Select Condition</span>
                                 </MenuItem>
                                 <MenuItem value='Intel'>Intel</MenuItem>
                                 <MenuItem value='AMD'>AMD</MenuItem>
                                 <MenuItem value='Apple'>Apple Silicon</MenuItem>
                               </Select>
                             </FormControl>
                           </Grid>
                
                
                {/* <Grid size={{ xs: 12, sm: 4 }}>
                  <AppReactDatepicker
                    selected={formData.date}
                    showYearDropdown
                    showMonthDropdown
                    onChange={date => setFormData({ ...formData, date })}
                    placeholderText='MM/DD/YYYY'
                    customInput={<TextField fullWidth label='AMC Start Date' placeholder='MM-DD-YYYY' />}
                  />
                </Grid> */}
                 <Grid size={{ xs: 12, sm: 4 }}>
                <TextField fullWidth disabled id='outlined-disabled' label='AMC Start Date' defaultValue='16-06-2025' />
              </Grid>
                {/* <Grid size={{ xs: 12, sm: 4 }}>
                  <AppReactDatepicker
                    selected={formData.date}
                    showYearDropdown
                    showMonthDropdown
                    onChange={date => setFormData({ ...formData, date })}
                    placeholderText='MM/DD/YYYY'
                    customInput={<TextField fullWidth label='AMC End Date' placeholder='MM-DD-YYYY' />}
                  />
                </Grid> */}
                 <Grid size={{ xs: 12, sm: 4 }}>
                <TextField fullWidth disabled id='outlined-disabled' label='AMC End Date' defaultValue='9-09-2025' />
              </Grid>
                {/* <Grid size={{ xs: 12, sm: 4 }}>
                  <AppReactDatepicker
                    selected={formData.date}
                    showYearDropdown
                    showMonthDropdown
                    onChange={date => setFormData({ ...formData, date })}
                    placeholderText='MM/DD/YYYY'
                    customInput={<TextField fullWidth label='Warranty Start Date' placeholder='MM-DD-YYYY' />}
                  />
                </Grid> */}
                 <Grid size={{ xs: 12, sm: 4 }}>
                <TextField fullWidth disabled id='outlined-disabled' label='warranty start date' defaultValue='24-04-2025' />
              </Grid>
                {/* <Grid size={{ xs: 12, sm: 4 }}>
                  <AppReactDatepicker
                    selected={formData.date}
                    showYearDropdown
                    showMonthDropdown
                    onChange={date => setFormData({ ...formData, date })}
                    placeholderText='MM/DD/YYYY'
                    customInput={<TextField fullWidth label='Warranty End Date' placeholder='MM-DD-YYYY' />}
                  />
                </Grid> */}
                 <Grid size={{ xs: 12, sm: 4 }}>
                <TextField fullWidth disabled id='outlined-disabled' label='warranty End date' defaultValue='13-01-2025' />
              </Grid>
                {/* <Grid size={{ xs: 12, sm: 4 }}>
                  <AppReactDatepicker
                    selected={formData.date}
                    showYearDropdown
                    showMonthDropdown
                    onChange={date => setFormData({ ...formData, date })}
                    placeholderText='MM/DD/YYYY'
                    customInput={<TextField fullWidth label='Created Date' placeholder='MM-DD-YYYY' />}
                  />
                </Grid>  */}
                  <Grid size={{ xs: 12, sm: 4 }}>
                <TextField fullWidth disabled id='outlined-disabled' label='Cretaed date' defaultValue='30-09-2025' />
              </Grid>
              <Grid item xs={12} sm={4}>
                 <FormControl  disabled component="fieldset" fullWidth>
                  <FormLabel className='text-textPrimary'>AMC or Out Of Warranty</FormLabel>
                   <RadioGroup
                   disabled
                    row
                    name="amcOrWarranty"
                    value={formData.amcOrWarranty}
                    onChange={e => setFormData({ ...formData, amcOrWarranty: e.target.value })}
                  >
                   <FormControlLabel value="amc" control={<Radio />} label="AMC" />
                   <FormControlLabel value="warranty" control={<Radio />} label="Warranty" />
                  </RadioGroup>
                </FormControl>
              </Grid>
              </Grid>
            </TabPanel>
          </CardContent>
          <Divider />
          <CardActions>
            {/* <Button  disabled type='submit' variant='contained'>
              Save Changes
            </Button> */}
            <Button variant='outlined' color='secondary' onClick={() => window.history.back()}>
            Cancel
          </Button>
          </CardActions>
        </form>
      </TabContext>
    </Card>
  )
}

export default ViewAsset
