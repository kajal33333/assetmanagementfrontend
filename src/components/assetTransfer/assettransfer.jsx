// 'use client'

// import { useState, useEffect, useMemo } from 'react'
// import { useRouter, useSearchParams } from 'next/navigation'
// import axiosInstance from '@/utils/axiosinstance'
// import { CloudUpload } from 'lucide-react'
// import {
//   Card,
//   Grid,
//   Divider,
//   Button,
//   Select,
//   MenuItem,
//   TextField,
//   Typography,
//   CardContent,
//   CardActions,
//   FormControl,
//   InputLabel,
//   Chip
// } from '@mui/material'
// import { toast } from 'react-toastify'
// import AgGridWrapper from '../agGrid/AgGridWrapper'

// const TransferAsset = () => {
//   const router = useRouter()
//   const searchParams = useSearchParams()

//   const assetIds = useMemo(() => {
//     const ids =
//       searchParams
//         .get('ids')
//         ?.split(',')
//         .filter(id => id) || []
//     return ids
//   }, [searchParams])

//   const [assetsData, setAssetsData] = useState([])
//   const [statusOptions, setStatusOptions] = useState([])
//   const [locationOptions, setLocationOptions] = useState([])
//   const [loading, setLoading] = useState(false)
//   const [error, setError] = useState(null)

//   const [formData, setFormData] = useState({
//     newLocation: '',
//     transferStatus: '',
//     remarks: '',
//     file: null
//   })

//   useEffect(() => {

//     const fetchStatusOptions = async () => {
//       try {
//         const response = await axiosInstance.get('/status/all')
//         if (response.data?.status === 200 && Array.isArray(response.data.data)) {
//           setStatusOptions(
//             response.data.data.map(status => ({
//               id: status._id,
//               name: status.status
//             }))
//           )
//         } else {
//           toast.error('Failed to fetch status options.')
//         }
//       } catch (err) {
//         console.error('Error fetching status options:', err)
//         toast.error(err.message || 'Error loading status options.')
//       }
//     }

//     const fetchLocationOptions = async () => {
//       try {
//         const response = await axiosInstance.get('/location/all')
//         if (response.data?.status === 200 && Array.isArray(response.data.data)) {
//           setLocationOptions(
//             response.data.data.map(loc => ({
//               id: loc._id,
//               name: loc.location
//             }))
//           )
//         } else {
//           toast.error('Failed to fetch location options.')
//         }
//       } catch (err) {
//         console.error('Error fetching location options:', err)
//         toast.error(err.message || 'Error loading location options.')
//       }
//     }

//     fetchStatusOptions()
//     fetchLocationOptions()
//   }, [])
// const baseStyle = {
//     display: 'flex',
//     alignItems: 'center',
//     padding: '0 10px',
//     fontSize: '0.875rem',
//     color: '#000000'
//   }
//   const columnDefs = useMemo(
//     () => [
//       {
//         headerName: 'Asset Photo',
//         field: 'assetphoto',
//         cellRenderer: params =>
//           params.data.image ? (
//             <div style={{ display: 'flex', alignItems: 'center', height: '100%' }}>
//               <img
//                 src={params.data.image}
//                 alt='Asset'
//                 style={{
//                   height: '40px',
//                   width: '50px',
//                   objectFit: 'cover',
//                   borderRadius: '4px'
//                 }}
//                 onError={e => {
//                   e.target.onerror = null
//                   e.target.src = '/images/placeholder.png'
//                   e.target.style.objectFit = 'contain'
//                   e.target.style.padding = '8px'
//                 }}
//               />
//             </div>
//           ) : (
//             <Typography variant='caption' color='text.secondary'>
//               No Photo
//             </Typography>
//           ),
//         width: 100,
//         filter: false,
//         sortable: false
//       },
//       {
//         headerName: 'Asset Code',
//         field: 'assetcode',
//         sortable: true,
//         filter: 'agTextColumnFilter',
//           cellStyle: baseStyle
//       },
//       {
//         headerName: 'Asset Name',
//         field: 'assetname',
//         filter: 'agTextColumnFilter',
//           cellStyle: baseStyle
//       },
//       {
//         headerName: 'Location',
//         field: 'location',
//         valueGetter: params => params.data.location || 'N/A',
//         filter: 'agTextColumnFilter',
//          cellStyle: baseStyle
//       },
//       {
//         headerName: 'Category',
//         field: 'category',
//         valueGetter: params => params.data.category || 'N/A',
//         filter: 'agTextColumnFilter',
//           cellStyle: baseStyle
//       },
//       {
//         headerName: 'Status',
//         field: 'status',
//          cellStyle: baseStyle,
//         cellRenderer: params => (
//           <Chip
//             label={params.value || 'N/A'}
//             variant='tonal'
//             color={params.value === 'active' ? 'success' : params.value === 'inactive' ? 'error' : 'warning'}
//             size='small'
//           />
//         ),
//         filter: 'agTextColumnFilter',
//         width: 234
//       },
//       {
//         headerName: 'Brand',
//         field: 'brand',
//         valueGetter: params => params.data.brand || 'N/A',
//         filter: 'agTextColumnFilter',
//           cellStyle: baseStyle
//       },
//       {
//         headerName: 'Model',
//         field: 'model',
//         valueGetter: params => params.data.model || 'N/A',
//         filter: 'agTextColumnFilter',
//           cellStyle: baseStyle
//       },
//       {
//         headerName: 'Created Date',
//         field: 'CreatedDate',
//         valueGetter: params => params.data.CreatedDate || 'N/A',
//         filter: 'agTextColumnFilter',
//          cellStyle: baseStyle
//       }
//     ],
//     []
//   )

//   useEffect(() => {
//     if (assetIds.length > 0) {
//       const fetchAssetsData = async () => {
//         setLoading(true)
//         setError(null)
//         try {
//           const response = await axiosInstance.post('/asset/fetch', { ids: assetIds })
//           if (response.data?.status === 200 && Array.isArray(response.data.data)) {
//             const assets = response.data.data.map(assetData => ({
//               id: assetData._id,
//               image: assetData.file_attached ? `${assetData.file_attached}` : null,
//               assetcode: assetData.asset_code || 'N/A',
//               assetname: assetData.asset_name || 'N/A',
//               location: assetData.location?.location || 'N/A',
//               locationId: assetData.location?._id || null,
//               category: assetData.category?.category_name || 'N/A',
//               categoryId: assetData.category?._id || null,
//               status: assetData.status?.status || 'N/A',
//               statusId: assetData.status?._id || null,
//               brand: assetData.brand?.name || 'N/A',
//               brandId: assetData.brand?._id || null,
//               model: assetData.model?.model_name || 'N/A',
//               modelId: assetData.model?._id || null,
//               CreatedDate: new Date(assetData.created_date).toLocaleDateString()
//             }))
//             if (assets.length === 0) {
//               throw new Error('No valid assets found for the provided IDs')
//             }
//             setAssetsData(assets)
//           } else {
//             throw new Error(response.data?.message || 'Failed to fetch assets')
//           }
//         } catch (err) {
//           console.error('Error fetching assets:', err)
//           setError(err.message || 'Error loading asset data')
//           setAssetsData([])
//         } finally {
//           setLoading(false)
//         }
//       }
//       fetchAssetsData()
//     } else {
//       setLoading(false)
//     }
//   }, [assetIds])

//   const handleFileChange = e => {
//     if (e.target.files?.length > 0) {
//       setFormData({ ...formData, file: e.target.files[0] })
//     }
//   }

//   const handleSubmit = async e => {
//     e.preventDefault()
//     try {
//       const formPayload = new FormData()
//       formPayload.append('new_location', formData.newLocation)
//       formPayload.append('transfer_status', formData.transferStatus)

//       formPayload.append('transfer_remark', formData.remarks)

//       if (formData.file) formPayload.append('file', formData.file)
//       assetIds.forEach(id => formPayload.append('asset[]', id))

//       const response = await axiosInstance.post('/transfer', formPayload, {
//         headers: { 'Content-Type': 'multipart/form-data' }
//       })

//       if (response.data?.status === 200) {
//         toast.success('Assets transferred successfully')
//         router.push('/asset-managements/asset-transfer')
//       } else {
//         throw new Error(response.data?.message || 'Transfer failed')
//       }
//     } catch (err) {
//       console.error('Transfer error:', err)
//       setError(err.message || 'Error transferring assets')
//     }
//   }

//   if (loading) {
//     return (
//       <Card>
//         <Typography variant='h6' className='p-4'>
//           Loading asset data...
//         </Typography>
//       </Card>
//     )
//   }

//   if (error) {
//     return (
//       <Card>
//         <Typography variant='h6' color='error' className='p-4'>
//           {error}
//         </Typography>
//       </Card>
//     )
//   }

//   if (assetIds.length === 0) {
//     return (
//       <Card>
//         <Typography variant='h6' className='p-4'>
//           Please select at least one asset to transfer
//         </Typography>
//       </Card>
//     )
//   }

//   return (
//     <Card>
//       <div className='flex justify-between items-center px-6 pt-4'>
//         <Typography variant='h5' fontWeight={600}>
//           Transfer Assets
//         </Typography>
//       </div>
//       <Divider />

//       <CardContent>
//         <Typography variant='body2' fontWeight={600} mb={3}>
//           Selected Assets
//         </Typography>
//         <div className='px-6'>
//           <AgGridWrapper rowData={assetsData} columnDefs={columnDefs} />
//         </div>
//       </CardContent>

//       <Divider />

//       <form onSubmit={handleSubmit}>
//         <CardContent>
//           <Typography variant='body2' fontWeight={600} mb={3}>
//             Transfer Details
//           </Typography>
//           <Grid container spacing={3}>
//             <Grid item xs={12} sm={4}>
//               <FormControl fullWidth required>
//                 <InputLabel>New Location</InputLabel>
//                 <Select
//                   label='New Location'
//                   value={formData.newLocation}
//                   onChange={e => setFormData({ ...formData, newLocation: e.target.value })}
//                 >
//                   {locationOptions.map(loc => (
//                     <MenuItem key={loc.id} value={loc.id}>
//                       {loc.name}
//                     </MenuItem>
//                   ))}
//                 </Select>
//               </FormControl>
//             </Grid>
//             <Grid item xs={12} sm={4}>
//               <FormControl fullWidth required>
//                 <InputLabel>Status</InputLabel>
//                 <Select
//                   label='Status'
//                   value={formData.transferStatus}
//                   onChange={e => setFormData({ ...formData, transferStatus: e.target.value })}
//                 >
//                   {statusOptions.map(status => (
//                     <MenuItem key={status.id} value={status.id}>
//                       {status.name}
//                     </MenuItem>
//                   ))}
//                 </Select>
//               </FormControl>
//             </Grid>
//             <Grid item xs={12} sm={4}>
//               <TextField
//                 fullWidth
//                 label='Remarks'
//                 value={formData.remarks}
//                 onChange={e => setFormData({ ...formData, remarks: e.target.value })}
//               />
//             </Grid>
//             <Grid item xs={12} sm={4}>
//               <Button variant='outlined' component='label' fullWidth startIcon={<CloudUpload />}>
//                 Attach File
//                 <input type='file' hidden onChange={handleFileChange} />
//               </Button>
//               {formData.file && (
//                 <Typography variant='body2' mt={1}>
//                   Selected file: {formData.file.name}
//                 </Typography>
//               )}
//             </Grid>
//           </Grid>
//         </CardContent>

//         <Divider />
//         <CardActions>
//           <Button type='submit' variant='contained'>
//             Transfer Assets
//           </Button>
//           <Button variant='outlined' onClick={() => router.back()}>
//             Cancel
//           </Button>
//         </CardActions>
//       </form>
//     </Card>
//   )
// }

// export default TransferAsset





'use client'

import { useState, useEffect, useMemo } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import axiosInstance from '@/utils/axiosinstance'
import { CloudUpload } from 'lucide-react'
import {
  Card,
  Grid,
  Divider,
  Button,
  Select,
  MenuItem,
  TextField,
  Typography,
  CardContent,
  CardActions,
  FormControl,
  InputLabel,
  Chip
} from '@mui/material'
import { toast } from 'react-toastify'
import AgGridWrapper from '../agGrid/AgGridWrapper'

const TransferAsset = () => {
  const router = useRouter()
  const searchParams = useSearchParams()

  const assetIds = useMemo(() => {
    const ids =
      searchParams
        .get('ids')
        ?.split(',')
        .filter(id => id) || []
    return ids
  }, [searchParams])

  const [assetsData, setAssetsData] = useState([])
  const [statusOptions, setStatusOptions] = useState([])
  const [locationOptions, setLocationOptions] = useState([])
  const [userOptions, setUserOptions] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const [formData, setFormData] = useState({
    newLocation: '',
    transferStatus: '',
    remarks: '',
    file: null,
    transferAllotedTo: ''
  })

  useEffect(() => {
    const fetchStatusOptions = async () => {
      try {
        const response = await axiosInstance.get('/status/all')
        if (response.data?.status === 200 && Array.isArray(response.data.data)) {
          setStatusOptions(
            response.data.data.map(status => ({
              id: status._id,
              name: status.status
            }))
          )
        } else {
          toast.error('Failed to fetch status options.')
        }
      } catch (err) {
        toast.error(err.message || 'Error loading status options.')
      }
    }

    const fetchLocationOptions = async () => {
      try {
        const response = await axiosInstance.get('/location/all')
        if (response.data?.status === 200 && Array.isArray(response.data.data)) {
          setLocationOptions(
            response.data.data.map(loc => ({
              id: loc._id,
              name: loc.location
            }))
          )
        } else {
          toast.error('Failed to fetch location options.')
        }
      } catch (err) {
        toast.error(err.message || 'Error loading location options.')
      }
    }

    const fetchUserOptions = async () => {
      try {
        const response = await axiosInstance.get('/user/all')
        if (response.data?.status === 200 && Array.isArray(response.data.data)) {
          setUserOptions(
            response.data.data.map(user => ({
              id: user._id,
              name: user.user_name
            }))
          )
        } else {
          toast.error('Failed to fetch user options.')
        }
      } catch (err) {
        toast.error(err.message || 'Error loading user options.')
      }
    }

    fetchStatusOptions()
    fetchLocationOptions()
    fetchUserOptions()
  }, [])

  const baseStyle = {
    display: 'flex',
    alignItems: 'center',
    padding: '0 10px',
    fontSize: '0.875rem',
    color: '#000000'
  }

  const columnDefs = useMemo(
    () => [
      {
        headerName: 'Asset Photo',
        field: 'assetphoto',
        cellRenderer: params =>
          params.data.image ? (
            <div style={{ display: 'flex', alignItems: 'center', height: '100%' }}>
              <img
                src={params.data.image}
                alt='Asset'
                style={{
                  height: '40px',
                  width: '50px',
                  objectFit: 'cover',
                  borderRadius: '4px'
                }}
                onError={e => {
                  e.target.onerror = null
                  e.target.src = '/images/placeholder.png'
                  e.target.style.objectFit = 'contain'
                  e.target.style.padding = '8px'
                }}
              />
            </div>
          ) : (
            <Typography variant='caption' color='text.secondary'>
              No Photo
            </Typography>
          ),
        width: 100,
        filter: false,
        sortable: false
      },
      { headerName: 'Asset Code', field: 'assetcode', cellStyle: baseStyle },
      { headerName: 'Asset Name', field: 'assetname', cellStyle: baseStyle },
      {
        headerName: 'Location',
        field: 'location',
        valueGetter: params => params.data.location || 'N/A',
        cellStyle: baseStyle
      },
      {
        headerName: 'Category',
        field: 'category',
        valueGetter: params => params.data.category || 'N/A',
        cellStyle: baseStyle
      },
      {
        headerName: 'Status',
        field: 'status',
        cellRenderer: params => (
          <Chip
            label={params.value || 'N/A'}
            variant='tonal'
            color={params.value === 'active' ? 'success' : params.value === 'inactive' ? 'error' : 'warning'}
            size='small'
          />
        ),
        cellStyle: baseStyle
      },
      {
        headerName: 'Brand',
        field: 'brand',
        valueGetter: params => params.data.brand || 'N/A',
        cellStyle: baseStyle
      },
      {
        headerName: 'Model',
        field: 'model',
        valueGetter: params => params.data.model || 'N/A',
        cellStyle: baseStyle
      },
      {
        headerName: 'Created Date',
        field: 'CreatedDate',
        valueGetter: params => params.data.CreatedDate || 'N/A',
        cellStyle: baseStyle
      }
    ],
    []
  )

  useEffect(() => {
    if (assetIds.length > 0) {
      const fetchAssetsData = async () => {
        setLoading(true)
        setError(null)
        try {
          const response = await axiosInstance.post('/asset/fetch', { ids: assetIds })
          if (response.data?.status === 200 && Array.isArray(response.data.data)) {
            const assets = response.data.data.map(assetData => ({
              id: assetData._id,
              image: assetData.file_attached ? `${assetData.file_attached}` : null,
              assetcode: assetData.asset_code || 'N/A',
              assetname: assetData.asset_name || 'N/A',
              location: assetData.location?.location || 'N/A',
              locationId: assetData.location?._id || null,
              category: assetData.category?.category_name || 'N/A',
              categoryId: assetData.category?._id || null,
              status: assetData.status?.status || 'N/A',
              statusId: assetData.status?._id || null,
              brand: assetData.brand?.name || 'N/A',
              brandId: assetData.brand?._id || null,
              model: assetData.model?.model_name || 'N/A',
              modelId: assetData.model?._id || null,
              CreatedDate: new Date(assetData.created_date).toLocaleDateString()
            }))
            if (assets.length === 0) throw new Error('No valid assets found')
            setAssetsData(assets)
          } else {
            throw new Error(response.data?.message || 'Failed to fetch assets')
          }
        } catch (err) {
          setError(err.message || 'Error loading asset data')
          setAssetsData([])
        } finally {
          setLoading(false)
        }
      }
      fetchAssetsData()
    } else {
      setLoading(false)
    }
  }, [assetIds])

  const handleFileChange = e => {
    if (e.target.files?.length > 0) {
      setFormData({ ...formData, file: e.target.files[0] })
    }
  }

  const handleSubmit = async e => {
    e.preventDefault()
    try {
      const formPayload = new FormData()
      formPayload.append('new_location', formData.newLocation)
      formPayload.append('transfer_status', formData.transferStatus)
      formPayload.append('transfer_remark', formData.remarks)
      formPayload.append('new_allocated', formData.transferAllotedTo)
      if (formData.file) formPayload.append('file', formData.file)
      assetIds.forEach(id => formPayload.append('asset[]', id))

      const response = await axiosInstance.post('/transfer', formPayload, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })

      if (response.data?.status === 200) {
        toast.success('Assets transferred successfully')
        router.push('/asset-managements/asset-transfer')
      } else {
        throw new Error(response.data?.message || 'Transfer failed')
      }
    } catch (err) {
      console.error('Transfer error:', err)
      setError(err.message || 'Error transferring assets')
    }
  }

  if (loading) {
    return (
      <Card>
        <Typography variant='h6' className='p-4'>
          Loading asset data...
        </Typography>
      </Card>
    )
  }

  if (error) {
    return (
      <Card>
        <Typography variant='h6' color='error' className='p-4'>
          {error}
        </Typography>
      </Card>
    )
  }

  if (assetIds.length === 0) {
    return (
      <Card>
        <Typography variant='h6' className='p-4'>
          Please select at least one asset to transfer
        </Typography>
      </Card>
    )
  }

  return (
    <Card>
      <div className='flex justify-between items-center px-6 pt-4'>
        <Typography variant='h5' fontWeight={600}>
          Transfer Assets
        </Typography>
      </div>
      <Divider />

      <CardContent>
        <Typography variant='body2' fontWeight={600} mb={3}>
          Selected Assets
        </Typography>
        <div className='px-6'>
          <AgGridWrapper rowData={assetsData} columnDefs={columnDefs} />
        </div>
      </CardContent>

      <Divider />

      <form onSubmit={handleSubmit}>
        <CardContent>
          <Typography variant='body2' fontWeight={600} mb={3}>
            Transfer Details
          </Typography>
          <Grid container spacing={3}>
            <Grid item xs={12} sm={4}>
              <FormControl fullWidth required>
                <InputLabel>New Location</InputLabel>
                <Select
                  label='New Location'
                  value={formData.newLocation}
                  onChange={e => setFormData({ ...formData, newLocation: e.target.value })}
                >
                  {locationOptions.map(loc => (
                    <MenuItem key={loc.id} value={loc.id}>
                      {loc.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} sm={4}>
              <FormControl fullWidth required>
                <InputLabel>Status</InputLabel>
                <Select
                  label='Status'
                  value={formData.transferStatus}
                  onChange={e => setFormData({ ...formData, transferStatus: e.target.value })}
                >
                  {statusOptions.map(status => (
                    <MenuItem key={status.id} value={status.id}>
                      {status.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} sm={4}>
              <FormControl fullWidth required>
                <InputLabel>Transfer Alloted To</InputLabel>
                <Select
                  label='Transfer Alloted To'
                  value={formData.transferAllotedTo}
                  onChange={e => setFormData({ ...formData, transferAllotedTo: e.target.value })}
                >
                  {userOptions.map(user => (
                    <MenuItem key={user.id} value={user.id}>
                      {user.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} sm={4}>
              <TextField
                fullWidth
                label='Remarks'
                value={formData.remarks}
                onChange={e => setFormData({ ...formData, remarks: e.target.value })}
              />
            </Grid>

            <Grid item xs={12} sm={4}>
              <Button variant='outlined' component='label' fullWidth startIcon={<CloudUpload />}>
                Attach File
                <input type='file' hidden onChange={handleFileChange} />
              </Button>
              {formData.file && (
                <Typography variant='body2' mt={1}>
                  Selected file: {formData.file.name}
                </Typography>
              )}
            </Grid>
          </Grid>
        </CardContent>

        <Divider />
        <CardActions>
          <Button type='submit' variant='contained'>
            Transfer Assets
          </Button>
          <Button variant='outlined' onClick={() => router.back()}>
            Cancel
          </Button>
        </CardActions>
      </form>
    </Card>
  )
}

export default TransferAsset

