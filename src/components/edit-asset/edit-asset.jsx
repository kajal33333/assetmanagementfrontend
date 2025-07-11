


'use client'

// React Imports
import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'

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

const EditAsset = () => {
  const router = useRouter()
  const params = useParams()
  const assetId = params.id
  const [value, setValue] = useState('asset_details')
  const [categories, setCategories] = useState([])
  const [locations, setLocations] = useState([])
  const [statuses, setStatuses] = useState([])
  const [brands, setBrands] = useState([])
  const [conditions, setConditions] = useState([])
  const [users, setUsers] = useState([])
  const [allModels, setAllModels] = useState([]) // Store all models
  const [filteredModels, setFilteredModels] = useState([]) // Filtered models based on brand
  const [vendor, setVendor] = useState([])
  const [department, setDepartment] = useState([])
  const [loading, setLoading] = useState(false)
  const [filePreview, setFilePreview] = useState(null)
  const [activeSection, setActiveSection] = useState('asset_details')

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

  const [errors, setErrors] = useState({
    asset_details: {},
    purchase_info: {},
    finance_info: {},
    alloted_info: {},
    warranty_info: {}
  })

  // Fetch asset data and dropdown options
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [
          categoryResponse,
          locationResponse,
          statusResponse,
          brandResponse,
          modelResponse,
          conditionResponse,
          vendorResponse,
          usersResponse,
          departmentResponse,
          assetResponse
        ] = await Promise.all([
          axiosInstance.get('category/all'),
          axiosInstance.get('location/all'),
          axiosInstance.get('status/all'),
          axiosInstance.get('brand/all'),
          axiosInstance.get('model/all'),
          axiosInstance.get('condition/all'),
          axiosInstance.get('vendor/all'),
          axiosInstance.get('user/all'),
          axiosInstance.get('dept/all'),
          axiosInstance.get(`/asset/${assetId}`)
        ])

        setCategories(categoryResponse.data.data || [])
        setLocations(locationResponse.data.data || [])
        setStatuses(statusResponse.data.data || [])
        setBrands(brandResponse.data.data || [])
        setAllModels(modelResponse.data.data || []) // Store all models
        setConditions(conditionResponse.data.data || [])
        setVendor(vendorResponse.data.data || [])
        setUsers(usersResponse.data.data || [])
        setDepartment(departmentResponse.data.data || [])

        const assetData = assetResponse.data.data
        if (assetData) {
          const updatedFormData = {
            assetName: assetData.asset_name || '',
            serialNo: assetData.serial_no || '',
            description: assetData.description || '',
            category: assetData.category?._id || '',
            location: assetData.location?._id || '',
            status: assetData.status?._id || '',
            brand: assetData.brand?._id || '',
            model: assetData.model?._id || '',
            condition: assetData.condition?._id || '',
            file: null,
            vendorName: assetData.vendor?._id || '',
            invoiceNo: assetData.invoice_no || '',
            invoiceDate: assetData.invoice_date ? new Date(assetData.invoice_date) : null,
            purchaseDate: assetData.purchase_date ? new Date(assetData.purchase_date) : null,
            purchasePrice: assetData.purchase_price || '',
            capitalizationPrice: assetData.capitalization_price || '',
            capitalizationDate: assetData.capitalization_date ? new Date(assetData.capitalization_date) : null,
            endOfLife: assetData.end_of_life ? new Date(assetData.end_of_life) : null,
            depreciation: assetData.depreciation_perc ? assetData.depreciation_perc.$numberDecimal || assetData.depreciation_perc : '',
            incomeTaxDepreciation: assetData.incometaxdepreciation_per ? assetData.incometaxdepreciation_per.$numberDecimal || assetData.incometaxdepreciation_per : '',
            departmentId: assetData.dept?._id || '',
            allotedTo: assetData.alloted_to?._id || '',
            allotedUpTo: assetData.alloted_upto ? new Date(assetData.alloted_upto) : null,
            amcVendor: assetData.amc_vendor || '',
            amcStartDate: assetData.amc_startdate ? new Date(assetData.amc_startdate) : null,
            amcEndDate: assetData.amc_enddate ? new Date(assetData.amc_enddate) : null,
            warrantyStartDate: assetData.warranty_startdate ? new Date(assetData.warranty_startdate) : null,
            warrantyEndDate: assetData.warranty_enddate ? new Date(assetData.warranty_enddate) : null,
            createdDate: assetData.created_date ? new Date(assetData.created_date) : null,
            warrantyStatus: assetData.warranty || ''
          }
          setFormData(updatedFormData)

          // Filter models based on the asset's brand
          if (assetData.brand?._id) {
            const filtered = modelResponse.data.data.filter(model => model.brand?._id === assetData.brand._id)
            setFilteredModels(filtered)
          }

          if (assetData.file_attached) {
            setFilePreview(assetData.file_attached)
          }
        }
      } catch (error) {
        console.error('Error fetching data:', error)
        toast.error('Failed to fetch data')
        router.push('/asset-managements/asset-list')
      }
    }
    fetchData()
  }, [assetId, router])

  // Update filtered models when brand changes
  useEffect(() => {
    if (formData.brand) {
      const filtered = allModels.filter(model => model.brand?._id === formData.brand)
      setFilteredModels(filtered)
      // Reset model if it doesn't belong to the new brand
      if (!filtered.some(model => model._id === formData.model)) {
        setFormData(prev => ({ ...prev, model: '' }))
      }
    } else {
      setFilteredModels(allModels)
    }
  }, [formData.brand, allModels])

  const tabs = ['asset_details', 'purchase_info', 'finance_info', 'alloted_info', 'warranty_info']

  const validateSection = section => {
    const newErrors = {}
    if (section === 'asset_details') {
      newErrors.assetName = formData.assetName ? '' : 'Asset Name is required'
      newErrors.category = formData.category ? '' : 'Category is required'
      newErrors.location = formData.location ? '' : 'Location is required'
      newErrors.status = formData.status ? '' : 'Status is required'
      newErrors.brand = formData.brand ? '' : 'Brand is required'
      newErrors.model = formData.model ? '' : 'Model is required'
      newErrors.condition = formData.condition ? '' : 'Condition is required'
    } else if (section === 'purchase_info') {
      newErrors.vendorName = formData.vendorName ? '' : 'Vendor Name is required'
      newErrors.invoiceNo = formData.invoiceNo ? '' : 'Invoice Number is required'
      newErrors.invoiceDate = formData.invoiceDate ? '' : 'Invoice Date is required'
      newErrors.purchaseDate = formData.purchaseDate ? '' : 'Purchase Date is required'
      newErrors.purchasePrice = formData.purchasePrice ? '' : 'Purchase Price is required'
    } else if (section === 'finance_info') {
      newErrors.capitalizationPrice = formData.capitalizationPrice ? '' : 'Capitalization Price is required'
      newErrors.capitalizationDate = formData.capitalizationDate ? '' : 'Capitalization Date is required'
      newErrors.endOfLife = formData.endOfLife ? '' : 'End of Life is required'
      newErrors.depreciation = formData.depreciation ? '' : 'Depreciation is required'
      newErrors.incomeTaxDepreciation = formData.incomeTaxDepreciation ? '' : 'Income Tax Depreciation is required'
    } else if (section === 'alloted_info') {
      newErrors.departmentId = formData.departmentId ? '' : 'Department is required'
      newErrors.allotedTo = formData.allotedTo ? '' : 'Alloted To is required'
      newErrors.allotedUpTo = formData.allotedUpTo ? '' : 'Alloted Up To is required'
    } else if (section === 'warranty_info') {
      if (formData.warrantyStatus) {
        if (formData.warrantyStatus === 'amc') {
          newErrors.amcVendor = formData.amcVendor ? '' : 'AMC Vendor is required'
          newErrors.amcStartDate = formData.amcStartDate ? '' : 'AMC Start Date is required'
          newErrors.amcEndDate = formData.amcEndDate ? '' : 'AMC End Date is required'
        } else if (formData.warrantyStatus === 'under warranty') {
          newErrors.createdDate = formData.createdDate ? '' : 'Created Date is required'
          newErrors.warrantyStartDate = formData.warrantyStartDate ? '' : 'Warranty Start Date is required'
          newErrors.warrantyEndDate = formData.warrantyEndDate ? '' : 'Warranty End Date is required'
        }
      }
    }
    return newErrors
  }

  const handleNextClick = () => {
    const currentIndex = tabs.indexOf(value)
    const sectionErrors = validateSection(value)
    setErrors({ ...errors, [value]: sectionErrors })

    if (Object.values(sectionErrors).some(error => error)) {
      toast.error('Please fill in all required fields before proceeding')
      return
    }

    if (currentIndex < tabs.length - 1) {
      setValue(tabs[currentIndex + 1])
      setActiveSection(tabs[currentIndex + 1])
    }
  }

  const handlePrevClick = () => {
    const currentIndex = tabs.indexOf(value)
    if (currentIndex > 0) {
      setValue(tabs[currentIndex - 1])
      setActiveSection(tabs[currentIndex - 1])
    }
  }

  const handleBackClick = () => {
    router.push('/asset-managements/asset-list')
  }

  const handleFileChange = e => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0]
      setFormData({ ...formData, file })
      setFilePreview(URL.createObjectURL(file))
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

    const sectionErrors = validateSection('asset_details')
    setErrors({ ...errors, asset_details: sectionErrors })

    if (Object.values(sectionErrors).some(error => error)) {
      toast.error('Please fill in all required fields in Asset Details')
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

      if (formData.file instanceof File) {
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
        if (formData.createdDate) {
          formDataToSend.append('created_date', formatDate(formData.createdDate))
        }
        if (formData.warrantyStartDate) {
          formDataToSend.append('warranty_startdate', formatDate(formData.warrantyStartDate))
        }
        if (formData.warrantyEndDate) {
          formDataToSend.append('warranty_enddate', formatDate(formData.warrantyEndDate))
        }
      }

      const response = await axiosInstance.put(`/asset/${assetId}`, formDataToSend, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      })

      if (response.data.status === 200) {
        toast.success(response.data.message || 'Asset updated successfully!')
        router.push('/asset-managements/asset-list')
      } else {
        toast.error(response.data.message || 'Failed to update asset')
      }
    } catch (error) {
      console.error('Error submitting form:', error)
      toast.error('An error occurred while updating the asset. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const getTabLabel = tab => {
    const label =
      tab === 'asset_details'
        ? 'Asset Details'
        : tab === 'purchase_info'
          ? 'Purchase Info'
          : tab === 'finance_info'
            ? 'Finance Info'
            : tab === 'alloted_info'
              ? 'Alloted Info'
              : 'Warranty Info'

    return <span style={{ color: activeSection === tab ? '#666CFF' : 'inherit' }}>{label}</span>
  }

  return (
    <>
      <Card>
        <TabContext value={value}>
          <TabList variant='scrollable' className='border-be mt-6' TabIndicatorProps={{ style: { display: 'none' } }}>
            {tabs.map(tab => (
              <Tab key={tab} label={getTabLabel(tab)} value={tab} disabled />
            ))}
          </TabList>

          <form onSubmit={handleSubmit}>
            <CardContent>
              <TabPanel value='asset_details'>
                <Grid container spacing={5}>
                  <Grid item xs={12} sm={4}>
                    <TextField
                      fullWidth
                      label='Asset Name'
                      placeholder='Asset name'
                      value={formData.assetName}
                      onChange={e => setFormData({ ...formData, assetName: e.target.value })}
                      required
                      error={!!errors.asset_details.assetName}
                      helperText={errors.asset_details.assetName}
                    />
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <FormControl fullWidth required error={!!errors.asset_details.category}>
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
                      {!!errors.asset_details.category && (
                        <Typography variant='caption' color='error'>
                          {errors.asset_details.category}
                        </Typography>
                      )}
                    </FormControl>
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <FormControl fullWidth required error={!!errors.asset_details.location}>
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
                      {!!errors.asset_details.location && (
                        <Typography variant='caption' color='error'>
                          {errors.asset_details.location}
                        </Typography>
                      )}
                    </FormControl>
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <FormControl fullWidth required error={!!errors.asset_details.status}>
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
                      {!!errors.asset_details.status && (
                        <Typography variant='caption' color='error'>
                          {errors.asset_details.status}
                        </Typography>
                      )}
                    </FormControl>
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <FormControl fullWidth required error={!!errors.asset_details.brand}>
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
                      {!!errors.asset_details.brand && (
                        <Typography variant='caption' color='error'>
                          {errors.asset_details.brand}
                        </Typography>
                      )}
                    </FormControl>
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <FormControl fullWidth required error={!!errors.asset_details.model}>
                      <InputLabel>Model</InputLabel>
                      <Select
                        label='Model'
                        value={formData.model}
                        onChange={e => setFormData({ ...formData, model: e.target.value })}
                        disabled={!formData.brand} // Disable if no brand is selected
                      >
                        {filteredModels.length > 0 ? (
                          filteredModels.map(model => (
                            <MenuItem key={model._id} value={model._id}>
                              {model.model_name}
                            </MenuItem>
                          ))
                        ) : (
                          <MenuItem disabled value="">
                            Select a brand first
                          </MenuItem>
                        )}
                      </Select>
                      {!!errors.asset_details.model && (
                        <Typography variant='caption' color='error'>
                          {errors.asset_details.model}
                        </Typography>
                      )}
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
                    <FormControl fullWidth required error={!!errors.asset_details.condition}>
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
                      {!!errors.asset_details.condition && (
                        <Typography variant='caption' color='error'>
                          {errors.asset_details.condition}
                        </Typography>
                      )}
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
                    {filePreview && (
                      <Typography variant='body2' mt={1}>
                        {formData.file instanceof File ? formData.file.name : 'Current file'}
                      </Typography>
                    )}
                  </Grid>
                </Grid>
              </TabPanel>

              {/* Other TabPanels remain unchanged */}
              <TabPanel value='purchase_info'>
                <Grid container spacing={5}>
                  <Grid item xs={12} sm={4}>
                    <FormControl fullWidth required error={!!errors.purchase_info.vendorName}>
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
                      {!!errors.purchase_info.vendorName && (
                        <Typography variant='caption' color='error'>
                          {errors.purchase_info.vendorName}
                        </Typography>
                      )}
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
                      required
                      error={!!errors.purchase_info.invoiceNo}
                      helperText={errors.purchase_info.invoiceNo}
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
                      customInput={
                        <TextField
                          fullWidth
                          label='Invoice Date'
                          placeholder='DD-MM-YYYY'
                          required
                          error={!!errors.purchase_info.invoiceDate}
                          helperText={errors.purchase_info.invoiceDate}
                        />
                      }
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
                      customInput={
                        <TextField
                          fullWidth
                          label='Purchase Date'
                          placeholder='DD-MM-YYYY'
                          required
                          error={!!errors.purchase_info.purchaseDate}
                          helperText={errors.purchase_info.purchaseDate}
                        />
                      }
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
                      required
                      error={!!errors.purchase_info.purchasePrice}
                      helperText={errors.purchase_info.purchasePrice}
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
                      required
                      error={!!errors.finance_info.capitalizationPrice}
                      helperText={errors.finance_info.capitalizationPrice}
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
                      customInput={
                        <TextField
                          fullWidth
                          label='Capitalization Date'
                          placeholder='DD-MM-YYYY'
                          required
                          error={!!errors.finance_info.capitalizationDate}
                          helperText={errors.finance_info.capitalizationDate}
                        />
                      }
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
                      customInput={
                        <TextField
                          fullWidth
                          label='End Of Life'
                          placeholder='DD-MM-YYYY'
                          required
                          error={!!errors.finance_info.endOfLife}
                          helperText={errors.finance_info.endOfLife}
                        />
                      }
                    />
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <TextField
                      fullWidth
                      label='Depreciation%'
                      placeholder='Depreciation%'
                      value={formData.depreciation}
                      onChange={e => setFormData({ ...formData, depreciation: e.target.value })}
                      required
                      error={!!errors.finance_info.depreciation}
                      helperText={errors.finance_info.depreciation}
                    />
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <TextField
                      fullWidth
                      label='Income Tax Depreciation%'
                      placeholder='Income tax depreciation%'
                      value={formData.incomeTaxDepreciation}
                      onChange={e => setFormData({ ...formData, incomeTaxDepreciation: e.target.value })}
                      required
                      error={!!errors.finance_info.incomeTaxDepreciation}
                      helperText={errors.finance_info.incomeTaxDepreciation}
                    />
                  </Grid>
                </Grid>
              </TabPanel>

              <TabPanel value='alloted_info'>
                <Grid container spacing={5}>
                  <Grid item xs={12} sm={4}>
                    <FormControl fullWidth required error={!!errors.alloted_info.departmentId}>
                      <InputLabel>Department</InputLabel>
                      <Select
                        label='Department'
                        value={formData.departmentId}
                        onChange={e => setFormData({ ...formData, departmentId: e.target.value })}
                      >
                        {department.map(department => (
                          <MenuItem key={department._id} value={department._id}>
                            {department.department}
                          </MenuItem>
                        ))}
                      </Select>
                      {!!errors.alloted_info.departmentId && (
                        <Typography variant='caption' color='error'>
                          {errors.alloted_info.departmentId}
                        </Typography>
                      )}
                    </FormControl>
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <FormControl fullWidth required error={!!errors.alloted_info.allotedTo}>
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
                      {!!errors.alloted_info.allotedTo && (
                        <Typography variant='caption' color='error'>
                          {errors.alloted_info.allotedTo}
                        </Typography>
                      )}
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
                      customInput={
                        <TextField
                          fullWidth
                          label='Alloted Up To'
                          placeholder='DD-MM-YYYY'
                          required
                          error={!!errors.alloted_info.allotedUpTo}
                          helperText={errors.alloted_info.allotedUpTo}
                        />
                      }
                    />
                  </Grid>
                </Grid>
              </TabPanel>

              <TabPanel value='warranty_info'>
                <Grid container spacing={5} className='flex flex-col'>
                  <Grid item xs={12} sm={4}>
                    <FormControl component='fieldset' fullWidth>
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
                            required
                            error={!!errors.warranty_info.amcVendor}
                            helperText={errors.warranty_info.amcVendor}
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
                            customInput={
                              <TextField
                                fullWidth
                                label='AMC Start Date'
                                placeholder='DD-MM-YYYY'
                                required
                                error={!!errors.warranty_info.amcStartDate}
                                helperText={errors.warranty_info.amcStartDate}
                              />
                            }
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
                            customInput={
                              <TextField
                                fullWidth
                                label='AMC End Date'
                                placeholder='DD-MM-YYYY'
                                required
                                error={!!errors.warranty_info.amcEndDate}
                                helperText={errors.warranty_info.amcEndDate}
                              />
                            }
                          />
                        </Grid>
                      </Grid>
                    </>
                  )}

                  {formData.warrantyStatus === 'under warranty' && (
                    <>
                      <Grid item xs={12} sm={12} className='flex justify-between gap-2'>
                        <Grid item xs={12} sm={4}>
                          <AppReactDatepicker
                            selected={formData.createdDate}
                            showYearDropdown
                            showMonthDropdown
                            dateFormat='dd-MM-yyyy'
                            onChange={date => setFormData({ ...formData, createdDate: date })}
                            placeholderText='DD-MM-YYYY'
                            customInput={
                              <TextField
                                fullWidth
                                label='Created Date'
                                placeholder='DD-MM-YYYY'
                                required
                                error={!!errors.warranty_info.createdDate}
                                helperText={errors.warranty_info.createdDate}
                              />
                            }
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
                            customInput={
                              <TextField
                                fullWidth
                                label='Warranty Start Date'
                                placeholder='DD-MM-YYYY'
                                required
                                error={!!errors.warranty_info.warrantyStartDate}
                                helperText={errors.warranty_info.warrantyStartDate}
                              />
                            }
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
                            customInput={
                              <TextField
                                fullWidth
                                label='Warranty End Date'
                                placeholder='DD-MM-YYYY'
                                required
                                error={!!errors.warranty_info.warrantyEndDate}
                                helperText={errors.warranty_info.warrantyEndDate}
                              />
                            }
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
              {value !== 'asset_details' && (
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
                  {loading ? 'Updating...' : 'Update'}
                </Button>
              )}
            </CardActions>
          </form>
        </TabContext>
      </Card>
    </>
  )
}

export default EditAsset
