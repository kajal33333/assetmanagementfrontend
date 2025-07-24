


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

const ViewAsset = () => {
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
  const [model, setModel] = useState([])
  const [vendor, setVendor] = useState([])
  const [department, setDepartment] = useState([])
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
        setModel(modelResponse.data.data || [])
        setConditions(conditionResponse.data.data || [])
        setVendor(vendorResponse.data.data || [])
        setUsers(usersResponse.data.data || [])
        setDepartment(departmentResponse.data.data || [])

        const assetData = assetResponse.data.data
        if (assetData) {
          setFormData({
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
          })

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

  const tabs = ['asset_details', 'purchase_info', 'finance_info', 'alloted_info', 'warranty_info']

  const handleNextClick = () => {
    const currentIndex = tabs.indexOf(value)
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

  const formatDate = date => {
    if (!date) return ''
    const d = new Date(date)
    const year = d.getFullYear()
    const month = String(d.getMonth() + 1).padStart(2, '0')
    const day = String(d.getDate()).padStart(2, '0')
    return `${day}-${month}-${year}`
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
      {/* <ToastContainer position='top-right' autoClose={3000} /> */}
      <Card>
        <TabContext value={value}>
          <TabList variant='scrollable' className='border-be mt-6' TabIndicatorProps={{ style: { display: 'none' } }}>
            {tabs.map(tab => (
              <Tab key={tab} label={getTabLabel(tab)} value={tab} disabled />
            ))}
          </TabList>

          <CardContent>
            <TabPanel value='asset_details'>
              <Grid container spacing={5}>
                <Grid item xs={12} sm={4}>
                  <TextField
                    fullWidth
                    label='Asset Name'
                    placeholder='Asset name'
                    value={formData.assetName}
                    disabled
                  />
                </Grid>
                <Grid item xs={12} sm={4}>
                  <FormControl fullWidth>
                    <InputLabel>Asset Category</InputLabel>
                    <Select
                      label='Asset Category'
                      value={formData.category}
                      disabled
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
                  <FormControl fullWidth>
                    <InputLabel>Asset Location</InputLabel>
                    <Select
                      label='Asset Location'
                      value={formData.location}
                      disabled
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
                      disabled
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
                      disabled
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
                      disabled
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
                    disabled
                  />
                </Grid>
                <Grid item xs={12} sm={4}>
                  <TextField
                    fullWidth
                    label='Description'
                    placeholder='Description'
                    value={formData.description}
                    disabled
                  />
                </Grid>
                <Grid item xs={12} sm={4}>
                  <FormControl fullWidth>
                    <InputLabel>Condition</InputLabel>
                    <Select
                      label='Condition'
                      value={formData.condition}
                      disabled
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
                    disabled
                  >
                    <CloudUpload className='text-gray-500' />
                    Asset pic
                    <input type='file' hidden />
                  </Button>
                  {filePreview && (
                    <Typography variant='body2' mt={1}>
                      Current file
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
                      disabled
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
                    disabled
                  />
                </Grid>
                <Grid item xs={12} sm={4}>
                  <AppReactDatepicker
                    selected={formData.invoiceDate}
                    showYearDropdown
                    showMonthDropdown
                    dateFormat='dd-MM-yyyy'
                    placeholderText='DD-MM-YYYY'
                    customInput={<TextField fullWidth label='Invoice Date' placeholder='DD-MM-YYYY' disabled />}
                    disabled
                  />
                </Grid>
                <Grid item xs={12} sm={4}>
                  <AppReactDatepicker
                    selected={formData.purchaseDate}
                    showYearDropdown
                    showMonthDropdown
                    dateFormat='dd-MM-yyyy'
                    placeholderText='DD-MM-YYYY'
                    customInput={<TextField fullWidth label='Purchase Date' placeholder='DD-MM-YYYY' disabled />}
                    disabled
                  />
                </Grid>
                <Grid item xs={12} sm={4}>
                  <TextField
                    fullWidth
                    label='Purchase Price'
                    type='number'
                    placeholder='Purchase price'
                    value={formData.purchasePrice}
                    disabled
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
                    disabled
                  />
                </Grid>
                <Grid item xs={12} sm={4}>
                  <AppReactDatepicker
                    selected={formData.capitalizationDate}
                    showYearDropdown
                    showMonthDropdown
                    dateFormat='dd-MM-yyyy'
                    placeholderText='DD-MM-YYYY'
                    customInput={<TextField fullWidth label='Capitalization Date' placeholder='DD-MM-YYYY' disabled />}
                    disabled
                  />
                </Grid>
                <Grid item xs={12} sm={4}>
                  <AppReactDatepicker
                    selected={formData.endOfLife}
                    showYearDropdown
                    showMonthDropdown
                    dateFormat='dd-MM-yyyy'
                    placeholderText='DD-MM-YYYY'
                    customInput={<TextField fullWidth label='End Of Life' placeholder='DD-MM-YYYY' disabled />}
                    disabled
                  />
                </Grid>
                <Grid item xs={12} sm={4}>
                  <TextField
                    fullWidth
                    label='Depreciation%'
                    placeholder='Depreciation%'
                    value={formData.depreciation}
                    disabled
                  />
                </Grid>
                <Grid item xs={12} sm={4}>
                  <TextField
                    fullWidth
                    label='Income Tax Depreciation%'
                    placeholder='Income tax depreciation%'
                    value={formData.incomeTaxDepreciation}
                    disabled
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
                      label='Department'
                      value={formData.departmentId}
                      disabled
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
                      disabled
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
                    placeholderText='DD-MM-YYYY'
                    customInput={<TextField fullWidth label='Alloted Up To' placeholder='DD-MM-YYYY' disabled />}
                    disabled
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
                      disabled
                    >
                      <FormControlLabel value='amc' control={<Radio disabled />} label='AMC' />
                      <FormControlLabel value='under warranty' control={<Radio disabled />} label='Warranty' />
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
                          disabled
                        />
                      </Grid>
                      <Grid item xs={12} sm={4}>
                        <AppReactDatepicker
                          selected={formData.amcStartDate}
                          showYearDropdown
                          showMonthDropdown
                          dateFormat='dd-MM-yyyy'
                          placeholderText='DD-MM-YYYY'
                          customInput={<TextField fullWidth label='AMC Start Date' placeholder='DD-MM-YYYY' disabled />}
                          disabled
                        />
                      </Grid>
                      <Grid item xs={12} sm={4}>
                        <AppReactDatepicker
                          selected={formData.amcEndDate}
                          showYearDropdown
                          showMonthDropdown
                          dateFormat='dd-MM-yyyy'
                          placeholderText='DD-MM-YYYY'
                          customInput={<TextField fullWidth label='AMC End Date' placeholder='DD-MM-YYYY' disabled />}
                          disabled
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
                          placeholderText='DD-MM-YYYY'
                          customInput={<TextField fullWidth label='Created Date' placeholder='DD-MM-YYYY' disabled />}
                          disabled
                        />
                      </Grid>
                      <Grid item xs={12} sm={4}>
                        <AppReactDatepicker
                          selected={formData.warrantyStartDate}
                          showYearDropdown
                          showMonthDropdown
                          dateFormat='dd-MM-yyyy'
                          placeholderText='DD-MM-YYYY'
                          customInput={<TextField fullWidth label='Warranty Start Date' placeholder='DD-MM-YYYY' disabled />}
                          disabled
                        />
                      </Grid>
                      <Grid item xs={12} sm={4}>
                        <AppReactDatepicker
                          selected={formData.warrantyEndDate}
                          showYearDropdown
                          showMonthDropdown
                          dateFormat='dd-MM-yyyy'
                          placeholderText='DD-MM-YYYY'
                          customInput={<TextField fullWidth label='Warranty End Date' placeholder='DD-MM-YYYY' disabled />}
                          disabled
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
            <Button variant='outlined' color='secondary' onClick={handleBackClick}>
              Cancel
            </Button>
            {value !== 'asset_details' && (
              <Button type='button' variant='outlined' onClick={handlePrevClick}>
                Previous
              </Button>
            )}
            {value !== 'warranty_info' && (
              <Button type='button' variant='contained' onClick={handleNextClick}>
                Next
              </Button>
            )}
          </CardActions>
        </TabContext>
      </Card>
    </>
  )
}

export default ViewAsset
