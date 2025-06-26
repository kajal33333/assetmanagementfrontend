'use client'

// React Imports
import { useState, useEffect } from 'react'

import { useRouter } from 'next/navigation'

// MUI Imports
import Card from '@mui/material/Card'
import Grid from '@mui/material/Grid'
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
import Typography from '@mui/material/Typography'
import { FormLabel, RadioGroup, FormControlLabel, Radio } from '@mui/material'
import { CloudUpload } from 'lucide-react'

// Toastify Imports
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

// Axios Import
import axiosInstance from '@/utils/axiosinstance'

// Component Imports
import AppReactDatepicker from '@/libs/styles/AppReactDatepicker'

const AddAsset = () => {
  const router = useRouter()
  const [value, setValue] = useState('asset_master')
  const [categories, setCategories] = useState([])
  const [locations, setLocations] = useState([])
  const [statuses, setStatuses] = useState([])
  const [brands, setBrands] = useState([])
  const [conditions, setConditions] = useState([])
  const [users, setUsers] = useState([])
  const [model, setModel] = useState([])
  const [vendor, setVendor] = useState([])
  const [department, setDepartment] = useState([])
  const [loading, setLoading] = useState(false)

  const [formData, setFormData] = useState({
    assetName: '',
    serialNo: '',
    description: '',
    category: '',
    location: '',
    status: '',
    brand: '',
    model: '',
    condition: '',
    file: null,
    vendorName: '',
    invoiceNo: '',
    invoiceDate: null,
    purchaseDate: null,
    purchasePrice: '',
    capitalizationPrice: '',
    capitalizationDate: null,
    endOfLife: null,
    depreciation: '',
    incomeTaxDepreciation: '',
    departmentId: '',
    allotedTo: '',
    allotedUpTo: null,
    amcVendor: '',
    amcStartDate: null,
    amcEndDate: null,
    warrantyStartDate: null,
    warrantyEndDate: null,
    createdDate: null,
    warrantyStatus: ''
  })

  // Fetch data for dropdowns
  useEffect(() => {
    const fetchData = async () => {
      try {
        const categoryResponse = await axiosInstance.get('category/all')

        setCategories(categoryResponse.data.data || [])

        const locationResponse = await axiosInstance.get('location/all')

        setLocations(locationResponse.data.data || [])

        const statusResponse = await axiosInstance.get('status/all')

        setStatuses(statusResponse.data.data || [])

        const brandResponse = await axiosInstance.get('brand/all')

        setBrands(brandResponse.data.data || [])

        const modelResponse = await axiosInstance.get('model/all')

        setModel(modelResponse.data.data || [])

        const conditionResponse = await axiosInstance.get('condition/all')

        setConditions(conditionResponse.data.data || [])

        const vendorResponse = await axiosInstance.get('vendor/all')

        setVendor(vendorResponse.data.data || [])

        const usersResponse = await axiosInstance.get('user/all')

        setUsers(usersResponse.data.data || [])

        const departmentResponse = await axiosInstance.get('dept/all')

        setDepartment(departmentResponse.data.data || [])
      } catch (error) {
        console.error('Error fetching data:', error)
        toast.error('Failed to fetch dropdown data')
      }
    }

    fetchData()
  }, [])

  const tabs = ['asset_master', 'purchase_info', 'finance_info', 'alloted_info', 'warranty_info']

  const handleNextClick = () => {
    const currentIndex = tabs.indexOf(value)

    if (currentIndex < tabs.length - 1) {
      setValue(tabs[currentIndex + 1])
    }
  }

  const handlePrevClick = () => {
    const currentIndex = tabs.indexOf(value)

    if (currentIndex > 0) {
      setValue(tabs[currentIndex - 1])
    }
  }

  const handleBackClick = () => {
    router.push('/asset-managements/asset-list')
  }

  const handleFileChange = e => {
    if (e.target.files && e.target.files.length > 0) {
      setFormData({ ...formData, file: e.target.files[0] })
    }
  }

  const formatDate = date => {
    if (!date) return null
    const d = new Date(date)
    const year = d.getFullYear()
    const month = String(d.getMonth() + 1).padStart(2, '0')
    const day = String(d.getDate()).padStart(2, '0')

    return `${year}-${month}-${day}`
  }

  const handleSubmit = async e => {
    e.preventDefault()
    setLoading(true)

    if (!formData.assetName || !formData.category || !formData.location) {
      toast.error('Please fill in all required fields')
      setLoading(false)

      return
    }

    try {
      const formDataToSend = new FormData()

      formDataToSend.append('asset_name', formData.assetName)
      formDataToSend.append('category', formData.category)
      formDataToSend.append('location', formData.location)
      formDataToSend.append('status', formData.status)
      formDataToSend.append('model', formData.model)
      formDataToSend.append('brand', formData.brand)
      formDataToSend.append('serial_no', formData.serialNo)
      formDataToSend.append('description', formData.description)
      formDataToSend.append('condition', formData.condition)

      if (formData.file) {
        formDataToSend.append('file_attached', formData.file)
      }

      formDataToSend.append('vendor', formData.vendorName)
      formDataToSend.append('invoice_no', formData.invoiceNo)

      if (formData.invoiceDate) {
        formDataToSend.append('invoice_date', formatDate(formData.invoiceDate))
      }

      if (formData.purchaseDate) {
        formDataToSend.append('purchase_date', formatDate(formData.purchaseDate))
      }

      formDataToSend.append('purchase_price', formData.purchasePrice)
      formDataToSend.append('capitalization_price', formData.capitalizationPrice)

      if (formData.capitalizationDate) {
        formDataToSend.append('capitalization_date', formatDate(formData.capitalizationDate))
      }

      if (formData.endOfLife) {
        formDataToSend.append('end_of_life', formatDate(formData.endOfLife))
      }

      formDataToSend.append('depreciation_perc', formData.depreciation)
      formDataToSend.append('incometaxdepreciation_per', formData.incomeTaxDepreciation)
      formDataToSend.append('dept', formData.departmentId)
      formDataToSend.append('alloted_to', formData.allotedTo)

      if (formData.allotedUpTo) {
        formDataToSend.append('alloted_upto', formatDate(formData.allotedUpTo))
      }

      formDataToSend.append('warranty', formData.warrantyStatus)

      if (formData.warrantyStatus === 'amc') {
        formDataToSend.append('amc_vendor', formData.amcVendor)

        if (formData.amcStartDate) {
          formDataToSend.append('amc_startdate', formatDate(formData.amcStartDate))
        }

        if (formData.amcEndDate) {
          formDataToSend.append('amc_enddate', formatDate(formData.amcEndDate))
        }
      } else if (formData.warrantyStatus === 'under warranty') {
        if (formData.warrantyStartDate) {
          formDataToSend.append('warranty_startdate', formatDate(formData.warrantyStartDate))
        }

        if (formData.warrantyEndDate) {
          formDataToSend.append('warranty_enddate', formatDate(formData.warrantyEndDate))
        }
      }

      const response = await axiosInstance.post('/asset', formDataToSend, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      })

      if (response.data.status === 200) {
        toast.success(response.data.message || 'Asset created successfully!')
        router.push('/asset-managements/asset-list')
      } else {
        toast.error(response.data.message || 'Failed to create asset')
      }
    } catch (error) {
      console.error('Error submitting form:', error)
      toast.error('An error occurred while submitting the form. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <ToastContainer position='top-right' autoClose={3000} />
      <Card>
        <TabContext value={value}>
          <TabList variant='scrollable' className='border-be mt-6' TabIndicatorProps={{ style: { display: 'none' } }}>
            {tabs.map(tab => (
              <Tab
                key={tab}
                label={
                  tab === 'asset_master'
                    ? 'Asset Master'
                    : tab === 'purchase_info'
                      ? 'Purchase Info'
                      : tab === 'finance_info'
                        ? 'Finance Info'
                        : tab === 'alloted_info'
                          ? 'Alloted Info'
                          : 'Warranty Info'
                }
                value={tab}
                disabled
              />
            ))}
          </TabList>

          <form onSubmit={handleSubmit}>
            <CardContent>
              <TabPanel value='asset_master'>
                <Grid container spacing={5}>
                  <Grid item xs={12} sm={4}>
                    <TextField
                      fullWidth
                      label='Asset Name'
                      placeholder='Asset name'
                      value={formData.assetName}
                      onChange={e => setFormData({ ...formData, assetName: e.target.value })}
                      required
                    />
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <FormControl fullWidth required>
                      <InputLabel>Asset Category</InputLabel>
                      <Select
                        label='Asset Category'
                        value={formData.category}
                        onChange={e => setFormData({ ...formData, category: e.target.value })}
                      >
                        {categories.map(category => (
                          <MenuItem key={category._id} value={category._id}>
                            {category.category_name}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <FormControl fullWidth required>
                      <InputLabel>Asset Location</InputLabel>
                      <Select
                        label='Asset Location'
                        value={formData.location}
                        onChange={e => setFormData({ ...formData, location: e.target.value })}
                      >
                        {locations.map(location => (
                          <MenuItem key={location._id} value={location._id}>
                            {location.location}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <FormControl fullWidth>
                      <InputLabel>Status</InputLabel>
                      <Select
                        label='Status'
                        value={formData.status}
                        onChange={e => setFormData({ ...formData, status: e.target.value })}
                      >
                        {statuses.map(status => (
                          <MenuItem key={status._id} value={status._id}>
                            {status.status}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <FormControl fullWidth>
                      <InputLabel>Brand</InputLabel>
                      <Select
                        label='Brand'
                        value={formData.brand}
                        onChange={e => setFormData({ ...formData, brand: e.target.value })}
                      >
                        {brands.map(brand => (
                          <MenuItem key={brand._id} value={brand._id}>
                            {brand.name}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <FormControl fullWidth>
                      <InputLabel>Model</InputLabel>
                      <Select
                        label='Model'
                        value={formData.model}
                        onChange={e => setFormData({ ...formData, model: e.target.value })}
                      >
                        {model.map(model => (
                          <MenuItem key={model._id} value={model._id}>
                            {model.model_name}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <TextField
                      fullWidth
                      label='Serial No'
                      placeholder='Serial number'
                      value={formData.serialNo}
                      onChange={e => setFormData({ ...formData, serialNo: e.target.value })}
                    />
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <TextField
                      fullWidth
                      label='Description'
                      placeholder='Description'
                      value={formData.description}
                      onChange={e => setFormData({ ...formData, description: e.target.value })}
                    />
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <FormControl fullWidth>
                      <InputLabel>Condition</InputLabel>
                      <Select
                        label='Condition'
                        value={formData.condition}
                        onChange={e => setFormData({ ...formData, condition: e.target.value })}
                      >
                        {conditions.map(condition => (
                          <MenuItem key={condition._id} value={condition._id}>
                            {condition.condition}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <Button
                      variant='outlined'
                      component='label'
                      fullWidth
                      className='h-[56px] text-gray-500 border-gray-300'
                    >
                      <CloudUpload className='text-gray-500' />
                      Asset pic
                      <input type='file' hidden onChange={handleFileChange} />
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
                  <Grid item xs={12} sm={4}>
                    <FormControl fullWidth>
                      <InputLabel>Vendor name</InputLabel>
                      <Select
                        label='Vendor name'
                        value={formData.vendorName}
                        onChange={e => setFormData({ ...formData, vendorName: e.target.value })}
                      >
                        {vendor.map(vendor => (
                          <MenuItem key={vendor._id} value={vendor._id}>
                            {vendor.vendor_name}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <TextField
                      fullWidth
                      label='Invoice No'
                      type='number'
                      placeholder='Invoice number'
                      value={formData.invoiceNo}
                      onChange={e => setFormData({ ...formData, invoiceNo: e.target.value })}
                    />
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <AppReactDatepicker
                      selected={formData.invoiceDate}
                      showYearDropdown
                      showMonthDropdown
                      dateFormat='dd-MM-yyyy'
                      onChange={date => setFormData({ ...formData, invoiceDate: date })}
                      placeholderText='DD/MM/YYYY'
                      customInput={<TextField fullWidth label='Invoice Date' placeholder='MM-DD-YYYY' />}
                    />
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <AppReactDatepicker
                      selected={formData.purchaseDate}
                      showYearDropdown
                      showMonthDropdown
                      dateFormat='dd-MM-yyyy'
                      onChange={date => setFormData({ ...formData, purchaseDate: date })}
                      placeholderText='DD/MM/YYYY'
                      customInput={<TextField fullWidth label='Purchase Date' placeholder='DD-MM-YYYY' />}
                    />
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <TextField
                      fullWidth
                      label='Purchase Price'
                      type='number'
                      placeholder='Purchase price'
                      value={formData.purchasePrice}
                      onChange={e => setFormData({ ...formData, purchasePrice: e.target.value })}
                    />
                  </Grid>
                </Grid>
              </TabPanel>

              <TabPanel value='finance_info'>
                <Grid container spacing={5}>
                  <Grid item xs={12} sm={4}>
                    <TextField
                      fullWidth
                      label='Capitalization Price'
                      type='number'
                      placeholder='Capitalization price'
                      value={formData.capitalizationPrice}
                      onChange={e => setFormData({ ...formData, capitalizationPrice: e.target.value })}
                    />
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <AppReactDatepicker
                      selected={formData.capitalizationDate}
                      showYearDropdown
                      showMonthDropdown
                      dateFormat='dd-MM-yyyy'
                      onChange={date => setFormData({ ...formData, capitalizationDate: date })}
                      placeholderText='DD/MM/YYYY'
                      customInput={<TextField fullWidth label='Capitalization Date' placeholder='DD-MM-YYYY' />}
                    />
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <AppReactDatepicker
                      selected={formData.endOfLife}
                      showYearDropdown
                      showMonthDropdown
                      dateFormat='dd-MM-yyyy'
                      onChange={date => setFormData({ ...formData, endOfLife: date })}
                      placeholderText='DD/MM/YYYY'
                      customInput={<TextField fullWidth label='End Of Life' placeholder='DD-MM-YYYY' />}
                    />
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <TextField
                      fullWidth
                      label='Depreciation%'
                      placeholder='Depreciation%'
                      value={formData.depreciation}
                      onChange={e => setFormData({ ...formData, depreciation: e.target.value })}
                    />
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <TextField
                      fullWidth
                      label='Income Tax Depreciation%'
                      placeholder='Income tax depreciation%'
                      value={formData.incomeTaxDepreciation}
                      onChange={e => setFormData({ ...formData, incomeTaxDepreciation: e.target.value })}
                    />
                  </Grid>
                </Grid>
              </TabPanel>

              <TabPanel value='alloted_info'>
                <Grid container spacing={5}>
                  <Grid item xs={12} sm={4}>
                    <FormControl fullWidth>
                      <InputLabel>Department</InputLabel>
                      <Select
                        label='Department Id'
                        value={formData.departmentId}
                        onChange={e => setFormData({ ...formData, departmentId: e.target.value })}
                      >
                        {department.map(department => (
                          <MenuItem key={department._id} value={department._id}>
                            {department.department}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <FormControl fullWidth>
                      <InputLabel>Alloted To</InputLabel>
                      <Select
                        label='Alloted To'
                        value={formData.allotedTo}
                        onChange={e => setFormData({ ...formData, allotedTo: e.target.value })}
                      >
                        {users.map(user => (
                          <MenuItem key={user._id} value={user._id}>
                            {user.user_name}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <AppReactDatepicker
                      selected={formData.allotedUpTo}
                      showYearDropdown
                      showMonthDropdown
                      dateFormat='dd-MM-yyyy'
                      onChange={date => setFormData({ ...formData, allotedUpTo: date })}
                      placeholderText='DD/MM/YYYY'
                      customInput={<TextField fullWidth label='Alloted UpTo' placeholder='DD-MM-YYYY' />}
                    />
                  </Grid>
                </Grid>
              </TabPanel>

              <TabPanel value='warranty_info'>
                <Grid container spacing={5} className='flex flex-col'>
                  <Grid item xs={12} sm={4}>
                    <FormControl component='fieldset' fullWidth required>
                      <FormLabel className='text-textPrimary'>Warranty Status</FormLabel>
                      <RadioGroup
                        row
                        name='warrantyStatus'
                        value={formData.warrantyStatus}
                        onChange={e => setFormData({ ...formData, warrantyStatus: e.target.value })}
                      >
                        <FormControlLabel value='amc' control={<Radio />} label='AMC' />
                        <FormControlLabel value='under warranty' control={<Radio />} label='Warranty' />
                      </RadioGroup>
                    </FormControl>
                  </Grid>

                  {formData.warrantyStatus === 'amc' && (
                    <>
                      <Grid item xs={12} sm={12} className='flex justify-between gap-2'>
                        <Grid item xs={12} sm={4}>
                          <TextField
                            fullWidth
                            label='AMC Vendor'
                            placeholder='AMC Vendor'
                            value={formData.amcVendor}
                            onChange={e => setFormData({ ...formData, amcVendor: e.target.value })}
                          />
                        </Grid>
                        <Grid item xs={12} sm={4}>
                          <AppReactDatepicker
                            selected={formData.amcStartDate}
                            showYearDropdown
                            showMonthDropdown
                            dateFormat='dd-MM-yyyy'
                            onChange={date => setFormData({ ...formData, amcStartDate: date })}
                            placeholderText='DD-MM-YYYY'
                            customInput={<TextField fullWidth label='AMC Start Date' placeholder='DD-MM-YYYY' />}
                          />
                        </Grid>
                        <Grid item xs={12} sm={4}>
                          <AppReactDatepicker
                            selected={formData.amcEndDate}
                            showYearDropdown
                            showMonthDropdown
                            dateFormat='dd-MM-yyyy'
                            onChange={date => setFormData({ ...formData, amcEndDate: date })}
                            placeholderText='DD-MM-YYYY'
                            customInput={<TextField fullWidth label='AMC End Date' placeholder='DD-MM-YYYY' />}
                          />
                        </Grid>
                      </Grid>
                    </>
                  )}

                  {formData.warrantyStatus === 'under warranty' && (
                    <>
                    <Grid item xs={12} sm={12} className='flex justify-between gap-2'>
                      <Grid item xs={12} sm={4} >
                        <AppReactDatepicker
                          selected={formData.createdDate}
                          showYearDropdown
                          showMonthDropdown
                          dateFormat='dd-MM-yyyy'
                          onChange={date => setFormData({ ...formData, createdDate: date })}
                          placeholderText='DD-MM-YYYY'
                          customInput={<TextField fullWidth label='Created Date' placeholder='DD-MM-YYYY' />}
                        />
                      </Grid>
                      <Grid item xs={12} sm={4}>
                        <AppReactDatepicker
                          selected={formData.warrantyStartDate}
                          showYearDropdown
                          showMonthDropdown
                          dateFormat='dd-MM-yyyy'
                          onChange={date => setFormData({ ...formData, warrantyStartDate: date })}
                          placeholderText='DD-MM-YYYY'
                          customInput={<TextField fullWidth label='Warranty Start Date' placeholder='DD-MM-YYYY' />}
                        />
                      </Grid>
                      <Grid item xs={12} sm={4}>
                        <AppReactDatepicker
                          selected={formData.warrantyEndDate}
                          showYearDropdown
                          showMonthDropdown
                          dateFormat='dd-MM-yyyy'
                          onChange={date => setFormData({ ...formData, warrantyEndDate: date })}
                          placeholderText='DD-MM-YYYY'
                          customInput={<TextField fullWidth label='Warranty End Date' placeholder='DD-MM-YYYY' />}
                        />
                      </Grid>
                      </Grid>
                    </>
                  )}
                </Grid>
              </TabPanel>
            </CardContent>
            <Divider />
            <CardActions>
              <Button variant='outlined' color='secondary' onClick={handleBackClick} disabled={loading}>
                Cancel
              </Button>
              {value !== 'asset_master' && (
                <Button type='button' variant='outlined' onClick={handlePrevClick} disabled={loading}>
                  Previous
                </Button>
              )}
              {value !== 'warranty_info' && (
                <Button type='button' variant='contained' onClick={handleNextClick} disabled={loading}>
                  Next
                </Button>
              )}
              {value === 'warranty_info' && (
                <Button type='submit' variant='contained' disabled={loading}>
                  {loading ? 'Submitting...' : 'Submit'}
                </Button>
              )}
            </CardActions>
          </form>
        </TabContext>
      </Card>
    </>
  )
}

export default AddAsset
