// 'use client'

// import { useEffect, useMemo, useState, useRef, useCallback } from 'react'
// import { useParams, useRouter } from 'next/navigation'
// import Card from '@mui/material/Card'
// import Button from '@mui/material/Button'
// import Chip from '@mui/material/Chip'
// import Divider from '@mui/material/Divider'
// import IconButton from '@mui/material/IconButton'
// import TextField from '@mui/material/TextField'
// import Typography from '@mui/material/Typography'
// import { Dialog, DialogActions, DialogTitle, DialogContent, Alert } from '@mui/material'
// import classnames from 'classnames'
// import { AgGridReact } from 'ag-grid-react'
// import 'ag-grid-community/styles/ag-grid.css'
// import 'ag-grid-community/styles/ag-theme-material.css'
// import { ModuleRegistry, AllCommunityModule } from 'ag-grid-community'
// import { Trash2 } from 'lucide-react'
// import axiosInstance from '@/utils/axiosinstance'
// import AssetFilter from './AssetFilter'
// import tableStyles from '@core/styles/table.module.css'
// import AgGridWrapper from '../agGrid/AgGridWrapper'

// ModuleRegistry.registerModules([AllCommunityModule])

// const DebouncedInput = ({ value: initialValue, onChange, debounce = 500, ...props }) => {
//   const [value, setValue] = useState(initialValue)

//   useEffect(() => {
//     setValue(initialValue)
//   }, [initialValue])

//   useEffect(() => {
//     const timeout = setTimeout(() => {
//       onChange(value)
//     }, debounce)

//     return () => clearTimeout(timeout)
//   }, [value, debounce, onChange])

//   return <TextField {...props} value={value} onChange={e => setValue(e.target.value)} size='small' />
// }

// const AssetListTable = () => {
//   const [rowData, setRowData] = useState([])
//   const [filteredData, setFilteredData] = useState([])
//   const [globalFilter, setGlobalFilter] = useState('')
//   const [openConfirm, setOpenConfirm] = useState(false)
//   const [selectedAsset, setSelectedAsset] = useState(null)
//   const [filters, setFilters] = useState({})
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState(null)

//   const router = useRouter()
//   const { lang: locale } = useParams()
//   const gridRef = useRef(null)

//   useEffect(() => {
//     const fetchAssets = async () => {
//       try {
//         setLoading(true)
//         setError(null)

//         console.log('Fetching assets from /api/asset/all')
//         const response = await axiosInstance.get('asset/all')
//         console.log('Raw Asset Data:', response.data)

//         if (response.data && response.data.status === 200) {
//           const allAssets = response.data.data.map(asset => ({
//             id: asset._id,
//             assetcode: asset.asset_code || 'N/A',
//             assetname: asset.asset_name || 'N/A',
//             location: asset.location?.location || 'N/A',
//             locationId: asset.location?._id || null,
//             category: asset.category?.category_name || 'N/A',
//             categoryId: asset.category?._id || null,
//             status: asset.status?.status || 'N/A',
//             statusId: asset.status?._id || null,
//             brand: asset.brand?.name || 'N/A',
//             brandId: asset.brand?._id || null,
//             model: asset.model?.model_name || 'N/A',
//             modelId: asset.model?._id || null,
//             image: asset.file_attached ? `${asset.file_attached}` : null,
//             CreatedDate: new Date(asset.created_date).toLocaleDateString()
//           }))

//           console.log('Formatted Assets:', allAssets)
//           console.log('Applied Filters:', filters)

//           // Apply client-side filtering
//           let filteredAssets = allAssets
//           if (Object.keys(filters).length > 0) {
//             filteredAssets = allAssets.filter(asset => {
//               return (
//                 (!filters.category || asset.categoryId === filters.category) &&
//                 (!filters.location || asset.locationId === filters.location) &&
//                 (!filters.status || asset.statusId === filters.status) &&
//                 (!filters.brand || asset.brandId === filters.brand) &&
//                 (!filters.model || asset.modelId === filters.model)
//               )
//             })
//           }

//           if (filteredAssets.length === 0 && Object.keys(filters).length > 0) {
//             setError('No assets found for the selected filters.')
//           } else {
//             setError(null)
//           }

//           console.log('Filtered Assets:', filteredAssets)
//           setRowData(filteredAssets)
//           setFilteredData(filteredAssets)
//         } else {
//           throw new Error(response.data.message || 'Failed to fetch assets')
//         }
//       } catch (err) {
//         console.error('Error fetching assets:', err)
//         setError(err.message || 'Error loading assets. Please try again.')
//         setRowData([])
//         setFilteredData([])
//       } finally {
//         setLoading(false)
//       }
//     }

//     fetchAssets()
//   }, [filters])

//   const columnDefs = useMemo(
//     () => [
//       {
//         headerName: '',
//         field: 'select',
//         checkboxSelection: true,
//         headerCheckboxSelection: true,
//         maxWidth: 60,
//         sortable: false,
//         filter: false,
//         cellStyle: { display: 'flex', alignItems: 'center' }
//       },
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
//         cellStyle: { display: 'flex', alignItems: 'center' },
//         cellRenderer: params => (
//           <Typography
//             sx={{
//               color: 'primary.main',
//               textDecoration: 'underline',
//               cursor: 'pointer',
//               '&:hover': { color: 'primary.dark' }
//             }}
//             onClick={() => router.push(`/${locale}/asset-managements/view-asset/${params.data.id}`)}
//           >
//             {params.value || 'N/A'}
//           </Typography>
//         ),
//         filter: 'agTextColumnFilter'
//       },
//       {
//         headerName: 'Asset Name',
//         field: 'assetname',
//         cellStyle: { display: 'flex', alignItems: 'center' },
//         cellRenderer: params => (
//           <div className='flex items-center gap-3 h-full'>
//             <div className='flex flex-col justify-center'>
//               <Typography className='font-medium' color='text.primary'>
//                 {params.value}
//               </Typography>
//             </div>
//           </div>
//         ),
//         filter: 'agTextColumnFilter'
//       },
//       {
//         headerName: 'Location',
//         field: 'location',
//         valueGetter: params => params.data.location || 'N/A',
//         filter: 'agTextColumnFilter',
//         cellStyle: { display: 'flex', alignItems: 'center' }
//       },
//       {
//         headerName: 'Category',
//         field: 'category',
//         valueGetter: params => params.data.category || 'N/A',
//         filter: 'agTextColumnFilter',
//         cellStyle: { display: 'flex', alignItems: 'center' }
//       },
//       {
//         headerName: 'Status',
//         field: 'status',
//         cellStyle: { display: 'flex', alignItems: 'center' },
//         cellRenderer: params => (
//           <Chip
//             label={params.value || 'N/A'}
//             variant='tonal'
//             color={params.value === 'active' ? 'success' : params.value === 'inactive' ? 'error' : 'warning'}
//             size='small'
//           />
//         ),
//         filter: 'agTextColumnFilter'
//       },
//       {
//         headerName: 'Brand',
//         field: 'brand',
//         valueGetter: params => params.data.brand || 'N/A',
//         filter: 'agTextColumnFilter',
//         cellStyle: { display: 'flex', alignItems: 'center' }
//       },
//       {
//         headerName: 'Model',
//         field: 'model',
//         valueGetter: params => params.data.model || 'N/A',
//         filter: 'agTextColumnFilter',
//         cellStyle: { display: 'flex', alignItems: 'center' }
//       },
//       {
//         headerName: 'Created Date',
//         field: 'CreatedDate',
//         valueGetter: params => params.data.CreatedDate || 'N/A',
//         filter: 'agTextColumnFilter',
//         cellStyle: { display: 'flex', alignItems: 'center' }
//       },
//       {
//         headerName: 'Actions',
//         field: 'actions',
//         sortable: false,
//         filter: false,
//         cellStyle: { display: 'flex', alignItems: 'center' },
//         cellRenderer: params => (
//           <div className='flex items-center gap-1 h-full'>
//             <IconButton
//               size='small'
//               onClick={() => router.push(`/${locale}/asset-managements/edit-asset/${params.data.id}`)}
//               className='hover:bg-blue-50'
//             >
//               <i className='ri-edit-line text-lg text-blue-500 hover:text-blue-600' />
//             </IconButton>
//             <IconButton
//               size='small'
//               onClick={() => router.push(`/${locale}/asset-managements/view-asset/${params.data.id}`)}
//               className='hover:bg-yellow-50'
//             >
//               <i className='ri-eye-line text-lg text-yellow-500 hover:text-yellow-600' />
//             </IconButton>
//             <IconButton
//               size='small'
//               onClick={() => {
//                 setSelectedAsset(params.data)
//                 setOpenConfirm(true)
//               }}
//               className='hover:bg-red-50'
//             >
//               <Trash2 className='w-5 h-5 text-red-500 hover:text-red-600' strokeWidth={1.5} />
//             </IconButton>
//           </div>
//         ),
//         maxWidth: 150
//       }
//     ],
//     [locale, router]
//   )

//   const defaultColDef = useMemo(
//     () => ({
//       sortable: true,
//       filter: true,
//       resizable: true,
//       suppressMenu: false,
//       cellStyle: { display: 'flex', alignItems: 'center' }
//     }),
//     []
//   )

//   const handleFilterApply = useCallback(activeFilters => {
//     console.log('Received Filters:', activeFilters)
//     setFilters(activeFilters)
//   }, [])

//   const handleFilterChange = useCallback(
//     value => {
//       setGlobalFilter(value)

//       if (value) {
//         const filtered = rowData.filter(
//           item =>
//             (item.assetname && item.assetname.toLowerCase().includes(value.toLowerCase())) ||
//             (item.assetcode && item.assetcode.toLowerCase().includes(value.toLowerCase())) ||
//             (item.location && item.location.toLowerCase().includes(value.toLowerCase())) ||
//             (item.category && item.category.toLowerCase().includes(value.toLowerCase())) ||
//             (item.status && item.status.toLowerCase().includes(value.toLowerCase())) ||
//             (item.brand && item.brand.toLowerCase().includes(value.toLowerCase())) ||
//             (item.model && item.model.toLowerCase().includes(value.toLowerCase())) ||
//             (item.CreatedDate && item.CreatedDate.toLowerCase().includes(value.toLowerCase()))
//         )
//         setFilteredData(filtered)
//       } else {
//         setFilteredData(rowData)
//       }
//     },
//     [rowData]
//   )

//   const handleDeleteConfirm = async () => {
//     try {
//       await axiosInstance.delete(`asset/${selectedAsset.id}`)
//       setRowData(prevData => prevData.filter(asset => asset.id !== selectedAsset.id))
//       setFilteredData(prevData => prevData.filter(asset => asset.id !== selectedAsset.id))
//       setOpenConfirm(false)
//     } catch (err) {
//       console.error('Error deleting asset:', err)
//       setError('Error deleting asset. Please try again.')
//     }
//   }

//   const paginationPageSize = 10
//   const [paginationModel, setPaginationModel] = useState({
//     page: 0,
//     pageSize: paginationPageSize
//   })

//   if (loading) {
//     return (
//       <Card className='flex-flex-col'>
//         <div className='flex items-center justify-center p-10'>
//           <Typography variant='body1'>Loading assets...</Typography>
//         </div>
//       </Card>
//     )
//   }

//   return (
//     <>
//       <Card className='flex-flex-col'>
//         {error && (
//           <Alert severity='error' sx={{ m: 2 }}>
//             {error}
//           </Alert>
//         )}
//         <div className='flex flex-col'>
//           <AssetFilter setData={setFilteredData} productData={rowData} onFilterApply={handleFilterApply} />
//           <Divider />
//         </div>
//         <div className='flex flex-col p-5 gap-4'>
//           <div className='flex justify-between flex-col items-start sm:flex-row sm:items-center gap-y-4'>
//             <DebouncedInput
//               value={globalFilter}
//               onChange={handleFilterChange}
//               placeholder='Search Asset'
//               className='max-sm:w-full'
//             />
//             <div className='flex items-center max-sm:flex-col gap-4 max-sm:w-full'>
//               <Button
//                 color='secondary'
//                 variant='outlined'
//                 className='max-sm:w-full'
//                 startIcon={<i className='ri-upload-2-line' />}
//                 onClick={() => gridRef.current.api.exportDataAsCsv()}
//               >
//                 Export
//               </Button>
//               <Button
//                 variant='contained'
//                 color='primary'
//                 className='max-sm:w-full'
//                 startIcon={<i className='ri-add-line' />}
//                 onClick={() => router.push(`/${locale}/asset-managements/add-asset`)}
//               >
//                 Add Asset
//               </Button>
//             </div>
//           </div>
//           <div className='px-6'>
//             <AgGridWrapper rowData={filteredData} columnDefs={columnDefs} />
//           </div>
//         </div>

//         <Dialog open={openConfirm} onClose={() => setOpenConfirm(false)}>
//           <DialogTitle>Confirm</DialogTitle>
//           <DialogContent>Are you sure you want to delete this asset?</DialogContent>
//           <DialogActions>
//             <Button onClick={() => setOpenConfirm(false)} color='inherit'>
//               Cancel
//             </Button>
//             <Button onClick={handleDeleteConfirm} color='error' variant='contained'>
//               Delete
//             </Button>
//           </DialogActions>
//         </Dialog>
//       </Card>
//     </>
//   )
// }

// export default AssetListTable
'use client'

import { useEffect, useMemo, useState, useRef, useCallback } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Card from '@mui/material/Card'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import Divider from '@mui/material/Divider'
import IconButton from '@mui/material/IconButton'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import { Dialog, DialogActions, DialogTitle, DialogContent, Alert } from '@mui/material'
import classnames from 'classnames'
import { AgGridReact } from 'ag-grid-react'
import 'ag-grid-community/styles/ag-grid.css'
import 'ag-grid-community/styles/ag-theme-material.css'
import { ModuleRegistry, AllCommunityModule } from 'ag-grid-community'
import { Trash2 } from 'lucide-react'
import axiosInstance from '@/utils/axiosinstance'
import AssetFilter from './AssetFilter'
import tableStyles from '@core/styles/table.module.css'
import AgGridWrapper from '../agGrid/AgGridWrapper'

ModuleRegistry.registerModules([AllCommunityModule])

const DebouncedInput = ({ value: initialValue, onChange, debounce = 500, ...props }) => {
  const [value, setValue] = useState(initialValue)

  useEffect(() => {
    setValue(initialValue)
  }, [initialValue])

  useEffect(() => {
    const timeout = setTimeout(() => {
      onChange(value)
    }, debounce)

    return () => clearTimeout(timeout)
  }, [value, debounce, onChange])

  return <TextField {...props} value={value} onChange={e => setValue(e.target.value)} size='small' />
}

const AssetListTable = () => {
  const [rowData, setRowData] = useState([])
  const [filteredData, setFilteredData] = useState([])
  const [globalFilter, setGlobalFilter] = useState('')
  const [openConfirm, setOpenConfirm] = useState(false)
  const [selectedAsset, setSelectedAsset] = useState(null)
  const [filters, setFilters] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const router = useRouter()
  const { lang: locale } = useParams()
  const gridRef = useRef(null)

  useEffect(() => {
    const fetchAssets = async () => {
      try {
        setLoading(true)
        setError(null)

        console.log('Fetching assets from /api/asset/all')
        const response = await axiosInstance.get('asset/all')
        console.log('Raw Asset Data:', response.data)

        if (response.data && response.data.status === 200) {
          const allAssets = response.data.data.map(asset => ({
            id: asset._id,
            assetcode: asset.asset_code || 'N/A',
            assetname: asset.asset_name || 'N/A',
            location: asset.location?.location || 'N/A',
            locationId: asset.location?._id || null,
            category: asset.category?.category_name || 'N/A',
            categoryId: asset.category?._id || null,
            status: asset.status?.status || 'N/A',
            statusId: asset.status?._id || null,
            brand: asset.brand?.name || 'N/A',
            brandId: asset.brand?._id || null,
            model: asset.model?.model_name || 'N/A',
            modelId: asset.model?._id || null,
            image: asset.file_attached ? `${asset.file_attached}` : null,
            CreatedDate: new Date(asset.created_date).toLocaleDateString()
          }))

          console.log('Formatted Assets:', allAssets)
          console.log('Applied Filters:', filters)

          // Apply client-side filtering
          let filteredAssets = allAssets
          if (Object.keys(filters).length > 0) {
            filteredAssets = allAssets.filter(asset => {
              return (
                (!filters.category || asset.categoryId === filters.category) &&
                (!filters.location || asset.locationId === filters.location) &&
                (!filters.status || asset.statusId === filters.status) &&
                (!filters.brand || asset.brandId === filters.brand) &&
                (!filters.model || asset.modelId === filters.model)
              )
            })
          }

          if (filteredAssets.length === 0 && Object.keys(filters).length > 0) {
            setError('No assets found for the selected filters.')
          } else {
            setError(null)
          }

          console.log('Filtered Assets:', filteredAssets)
          setRowData(filteredAssets)
          setFilteredData(filteredAssets)
        } else {
          throw new Error(response.data.message || 'Failed to fetch assets')
        }
      } catch (err) {
        console.error('Error fetching assets:', err)
        setError(err.message || 'Error loading assets. Please try again.')
        setRowData([])
        setFilteredData([])
      } finally {
        setLoading(false)
      }
    }

    fetchAssets()
  }, [filters])

  const columnDefs = useMemo(
    () => [
      {
        headerName: '',
        field: 'select',
        checkboxSelection: true,
        headerCheckboxSelection: true,
        maxWidth: 60,
        sortable: false,
        filter: false,
        cellStyle: { display: 'flex', alignItems: 'center' }
      },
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
      {
        headerName: 'Asset Code',
        field: 'assetcode',
        sortable: true,
        cellStyle: { display: 'flex', alignItems: 'center' },
        cellRenderer: params => (
          <Typography
            sx={{
              color: 'primary.main',
              textDecoration: 'underline',
              cursor: 'pointer',
              '&:hover': { color: 'primary.dark' }
            }}
            onClick={() => router.push(`/${locale}/asset-managements/view-asset/${params.data.id}`)}
          >
            {params.value || 'N/A'}
          </Typography>
        ),
        filter: 'agTextColumnFilter'
      },
      {
        headerName: 'Asset Name',
        field: 'assetname',
        cellStyle: { display: 'flex', alignItems: 'center' },
        cellRenderer: params => (
          <div className='flex items-center gap-3 h-full'>
            <div className='flex flex-col justify-center'>
              <Typography className='font-medium' color='text.primary'>
                {params.value}
              </Typography>
            </div>
          </div>
        ),
        filter: 'agTextColumnFilter'
      },
      {
        headerName: 'Location',
        field: 'location',
        valueGetter: params => params.data.location || 'N/A',
        filter: 'agTextColumnFilter',
        cellStyle: { display: 'flex', alignItems: 'center' }
      },
      {
        headerName: 'Category',
        field: 'category',
        valueGetter: params => params.data.category || 'N/A',
        filter: 'agTextColumnFilter',
        cellStyle: { display: 'flex', alignItems: 'center' }
      },
      {
        headerName: 'Status',
        field: 'status',
        cellStyle: { display: 'flex', alignItems: 'center' },
        cellRenderer: params => (
          <Chip
            label={params.value || 'N/A'}
            variant='tonal'
            color={params.value === 'active' ? 'success' : params.value === 'inactive' ? 'error' : 'warning'}
            size='small'
          />
        ),
        filter: 'agTextColumnFilter'
      },
      {
        headerName: 'Brand',
        field: 'brand',
        valueGetter: params => params.data.brand || 'N/A',
        filter: 'agTextColumnFilter',
        cellStyle: { display: 'flex', alignItems: 'center' }
      },
      {
        headerName: 'Model',
        field: 'model',
        valueGetter: params => params.data.model || 'N/A',
        filter: 'agTextColumnFilter',
        cellStyle: { display: 'flex', alignItems: 'center' }
      },
      {
        headerName: 'Created Date',
        field: 'CreatedDate',
        valueGetter: params => params.data.CreatedDate || 'N/A',
        filter: 'agTextColumnFilter',
        cellStyle: { display: 'flex', alignItems: 'center' }
      },
      {
        headerName: 'Actions',
        field: 'actions',
        sortable: false,
        filter: false,
        cellStyle: { display: 'flex', alignItems: 'center' },
        cellRenderer: params => (
          <div className='flex items-center gap-1 h-full'>
            <IconButton
              size='small'
              onClick={() => router.push(`/${locale}/asset-managements/edit-asset/${params.data.id}`)}
              className='hover:bg-blue-50'
            >
              <i className='ri-edit-line text-lg text-blue-500 hover:text-blue-600' />
            </IconButton>
            <IconButton
              size='small'
              onClick={() => router.push(`/${locale}/asset-managements/view-asset/${params.data.id}`)}
              className='hover:bg-yellow-50'
            >
              <i className='ri-eye-line text-lg text-yellow-500 hover:text-yellow-600' />
            </IconButton>
            <IconButton
              size='small'
              onClick={() => {
                setSelectedAsset(params.data)
                setOpenConfirm(true)
              }}
              className='hover:bg-red-50'
            >
              <Trash2 className='w-5 h-5 text-red-500 hover:text-red-600' strokeWidth={1.5} />
            </IconButton>
          </div>
        ),
        maxWidth: 150
      }
    ],
    [locale, router]
  )

  const defaultColDef = useMemo(
    () => ({
      sortable: true,
      filter: true,
      resizable: true,
      suppressMenu: false,
      cellStyle: { display: 'flex', alignItems: 'center' }
    }),
    []
  )

  const handleFilterApply = useCallback(activeFilters => {
    console.log('Received Filters:', activeFilters)
    setFilters(activeFilters)
  }, [])

  const handleFilterChange = useCallback(
    value => {
      setGlobalFilter(value)

      if (value) {
        const filtered = rowData.filter(
          item =>
            (item.assetname && item.assetname.toLowerCase().includes(value.toLowerCase())) ||
            (item.assetcode && item.assetcode.toLowerCase().includes(value.toLowerCase())) ||
            (item.location && item.location.toLowerCase().includes(value.toLowerCase())) ||
            (item.category && item.category.toLowerCase().includes(value.toLowerCase())) ||
            (item.status && item.status.toLowerCase().includes(value.toLowerCase())) ||
            (item.brand && item.brand.toLowerCase().includes(value.toLowerCase())) ||
            (item.model && item.model.toLowerCase().includes(value.toLowerCase())) ||
            (item.CreatedDate && item.CreatedDate.toLowerCase().includes(value.toLowerCase()))
        )
        setFilteredData(filtered)
      } else {
        setFilteredData(rowData)
      }
    },
    [rowData]
  )

  const handleDeleteConfirm = async () => {
    try {
      await axiosInstance.delete(`asset/${selectedAsset.id}`)
      setRowData(prevData => prevData.filter(asset => asset.id !== selectedAsset.id))
      setFilteredData(prevData => prevData.filter(asset => asset.id !== selectedAsset.id))
      setOpenConfirm(false)
    } catch (err) {
      console.error('Error deleting asset:', err)
      setError('Error deleting asset. Please try again.')
    }
  }

  const paginationPageSize = 10
  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: paginationPageSize
  })

  if (loading) {
    return (
      <Card className='flex-flex-col'>
        <div className='flex items-center justify-center p-10'>
          <Typography variant='body1'>Loading assets...</Typography>
        </div>
      </Card>
    )
  }

  return (
    <>
      <Card className='flex-flex-col'>
        {error && (
          <Alert severity='error' sx={{ m: 2 }}>
            {error}
          </Alert>
        )}
        <div className='flex flex-col'>
          <AssetFilter
            setData={setFilteredData}
            productData={rowData}
            onFilterApply={handleFilterApply}
            appliedFilters={filters}
          />
          <Divider />
        </div>
        <div className='flex flex-col p-5 gap-4'>
          <div className='flex justify-between flex-col items-start sm:flex-row sm:items-center gap-y-4'>
            <DebouncedInput
              value={globalFilter}
              onChange={handleFilterChange}
              placeholder='Search Asset'
              className='max-sm:w-full'
            />
            <div className='flex items-center max-sm:flex-col gap-4 max-sm:w-full'>
              <Button
                color='secondary'
                variant='outlined'
                className='max-sm:w-full'
                startIcon={<i className='ri-upload-2-line' />}
                onClick={() => gridRef.current.api.exportDataAsCsv()}
              >
                Export
              </Button>
              <Button
                variant='contained'
                color='primary'
                className='max-sm:w-full'
                startIcon={<i className='ri-add-line' />}
                onClick={() => router.push(`/${locale}/asset-managements/add-asset`)}
              >
                Add Asset
              </Button>
            </div>
          </div>
          <div className='px-6'>
            <AgGridWrapper rowData={filteredData} columnDefs={columnDefs} />
          </div>
        </div>

        <Dialog open={openConfirm} onClose={() => setOpenConfirm(false)}>
          <DialogTitle>Confirm</DialogTitle>
          <DialogContent>Are you sure you want to delete this asset?</DialogContent>
          <DialogActions>
            <Button onClick={() => setOpenConfirm(false)} color='inherit'>
              Cancel
            </Button>
            <Button onClick={handleDeleteConfirm} color='error' variant='contained'>
              Delete
            </Button>
          </DialogActions>
        </Dialog>
      </Card>
    </>
  )
}

export default AssetListTable
