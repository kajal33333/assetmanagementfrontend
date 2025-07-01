

// 'use client'

// // React Imports
// import { useEffect, useMemo, useState, useCallback } from 'react'

// // MUI Imports
// import Card from '@mui/material/Card'
// import CardHeader from '@mui/material/CardHeader'
// import Button from '@mui/material/Button'
// import Chip from '@mui/material/Chip'
// import Dialog from '@mui/material/Dialog'
// import DialogActions from '@mui/material/DialogActions'
// import DialogContent from '@mui/material/DialogContent'
// import DialogTitle from '@mui/material/DialogTitle'
// import TextField from '@mui/material/TextField'
// import Typography from '@mui/material/Typography'
// import Divider from '@mui/material/Divider'
// import IconButton from '@mui/material/IconButton'
// import CircularProgress from '@mui/material/CircularProgress'

// // Third-party Imports
// import { AgGridReact } from 'ag-grid-react'
// import { ModuleRegistry, AllCommunityModule } from 'ag-grid-community'
// import { Trash2 } from 'lucide-react'
// import { toast } from 'react-toastify'

// import axiosInstance from '@/utils/axiosinstance'

// // Component Imports
// import LocationFilter from './LocationFilter'
// import LocationViewDrawer from './LocationViewDrawer'
// import LocationEditDrawer from './LocationEditDrawer'
// import AssetAddLocationDrawer from './AssetAddLocationDrawer'
// import AgGridWrapper from '../agGrid/AgGridWrapper'

// // Register AG Grid Community Modules
// ModuleRegistry.registerModules([AllCommunityModule])

// const productStatusObj = {
//   Active: { title: 'Active', color: 'success' },
//   Inactive: { title: 'Inactive', color: 'error' }
// }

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
//   }, [value, onChange, debounce])

//   return <TextField {...props} value={value} onChange={e => setValue(e.target.value)} size='small' />
// }

// // Custom No Rows Overlay Component
// const NoRowsOverlay = () => (
//   <div className='flex justify-center items-center h-64'>
//     <Typography color='#000000'>No locations found</Typography>
//   </div>
// )

// const LocationListTable = () => {
//   // const instance = axiosInstance()
//   const [data, setData] = useState([])
//   const [filteredData, setFilteredData] = useState([])
//   const [globalFilter, setGlobalFilter] = useState('')
//   const [addLocationOpen, setAddLocationOpen] = useState(false)
//   const [editLocationOpen, setEditLocationOpen] = useState(false)
//   const [viewLocationOpen, setViewLocationOpen] = useState(false)
//   const [openConfirm, setOpenConfirm] = useState(false)
//   const [selectedRowId, setSelectedRowId] = useState(null)
//   const [isLoading, setIsLoading] = useState(false)

//   const fetchData = async () => {
//     setIsLoading(true)

//     try {
//       const response = await axiosInstance.get('location/all')

//       if (response.status === 200 && Array.isArray(response.data?.data)) {
//         const mappedData = response.data.data.map(item => ({
//           id: item._id,
//           locationName: item.location || 'N/A',
//           parentLocation: item.parent_location?.location || 'None',
//           parentLocationId: item.parent_location?._id || null,
//           status: item.status ? 'Active' : 'Inactive',
//           createdBy: item.created_by?.user_name || 'Unknown',
//           createdDate: item.created_date || new Date().toISOString(),
//           location_lat: Number(item.location_lat) || 0,
//           location_lng: Number(item.location_lng) || 0
//         }))

//         setData(mappedData)
//         setFilteredData(mappedData)
//       } else {
//         toast.error('Failed to fetch locations')
//       }
//     } catch (error) {
//       console.error('Error fetching locations:', error)
//       const errorMessage = error.response?.data?.message || error.message || 'Unknown error'

//       if (error.response?.status === 401) {
//         toast.error('Session expired. Please log in again.')
//       } else {
//         toast.error(`Failed to fetch locations: ${errorMessage}`)
//       }
//     } finally {
//       setIsLoading(false)
//     }
//   }

//   // Fetch data from API
//   useEffect(() => {
//     fetchData()
//   }, [])

//   const handleDeleteConfirm = useCallback(async () => {
//     try {
//       const response = await axiosInstance.delete(`location/${selectedRowId}`)

//       if (response.status === 200 || response.status === 204) {
//         setData(data => data.filter(item => item.id !== selectedRowId))
//         setFilteredData(filteredData => filteredData.filter(item => item.id !== selectedRowId))
//         toast.success('Location deleted successfully')
//       } else {
//         toast.error('Failed to delete location')
//       }
//     } catch (error) {
//       console.error('Error deleting location:', error)
//       const errorMessage = error.response?.data?.message || error.message || 'Unknown error'

//       if (error.response?.status === 401) {
//         toast.error('Session expired. Please log in again.')
//       } else {
//         toast.error(`Failed to delete location: ${errorMessage}`)
//       }
//     }

//     setOpenConfirm(false)
//     setSelectedRowId(null)
//   }, [selectedRowId])

//   const handleEditClick = useCallback(id => {
//     setSelectedRowId(id)
//     setEditLocationOpen(true)
//   }, [])

//   const handleViewClick = useCallback(id => {
//     setSelectedRowId(id)
//     setViewLocationOpen(true)
//   }, [])

//   const handleDeleteClick = useCallback(id => {
//     setSelectedRowId(id)
//     setOpenConfirm(true)
//   }, [])

//   const columnDefs = useMemo(
//     () => [


//       {
//         headerName: 'Location Name',
//         field: 'locationName',
//         width: 250,
//         filter: 'agTextColumnFilter',
//         filterParams: {
//           filterOptions: ['contains', 'startsWith', 'endsWith'],
//           suppressAndOrCondition: true
//         },
//         cellRenderer: params => (
//           <Typography className='font-medium' color='#000000'>
//             {params.data.locationName}
//           </Typography>
//         ),
//         headerClass: 'header-spacing',
//         cellStyle: {
//           display: 'flex',
//           alignItems: 'center',
//           padding: '0 10px'
//         }
//       },
//       {
//         headerName: 'Parent Location',
//         field: 'parentLocation',
//         width: 250,
//         filter: 'agTextColumnFilter',
//         filterParams: {
//           filterOptions: ['contains', 'startsWith', 'endsWith'],
//           suppressAndOrCondition: true
//         },
//         cellRenderer: params => <Typography color='#000000'>{params.data.parentLocation}</Typography>,
//         headerClass: 'header-spacing',
//         cellStyle: {
//           display: 'flex',
//           alignItems: 'center',
//           padding: '0 10px'
//         }
//       },
//       {
//         headerName: 'Status',
//         field: 'status',
//         width: 250,
//         filter: 'agSetColumnFilter',
//         filterParams: {
//           values: ['Active', 'Inactive'],
//           suppressSelectAll: true
//         },
//         cellRenderer: params => (
//           <Chip
//             label={params.data.status}
//             variant='tonal'
//             color={productStatusObj[params.data.status].color}
//             size='small'
//           />
//         ),
//         headerClass: 'header-spacing',
//         cellStyle: {
//           display: 'flex',
//           alignItems: 'center',
//           padding: '0 10px'
//         }
//       },
//       {
//         headerName: 'Created Date',
//         field: 'createdDate',
//         width: 250,
//         filter: 'agDateColumnFilter',
//         filterParams: {
//           comparator: (filterLocalDateAtMidnight, cellValue) => {
//             const cellDate = new Date(cellValue)
//             const filterDate = new Date(filterLocalDateAtMidnight)

//             return cellDate.setHours(0, 0, 0, 0) - filterDate.setHours(0, 0, 0, 0)
//           },
//           browserDatePicker: true
//         },
//         cellRenderer: params => {
//           const date = new Date(params.data.createdDate)
//           const day = ('0' + date.getDate()).slice(-2)
//           const month = ('0' + (date.getMonth() + 1)).slice(-2)
//           const year = date.getFullYear()
//           const formattedDate = `${day}-${month}-${year}`

//           return <Typography color='#000000'>{formattedDate}</Typography>
//         },
//         headerClass: 'header-spacing',
//         cellStyle: {
//           display: 'flex',
//           alignItems: 'center',
//           padding: '0 10px'
//         }
//       },
//        {
//         headerName: 'Actions',
//         field: 'actions',
//         width: 200,
//         sortable: false,
//         filter: false,
//         cellRenderer: params => (
//           <div className='flex items-center gap-1 h-full'>
//             <IconButton
//               size='small'
//               onClick={() => handleEditClick(params.data.id)}
//               className='hover:bg-blue-50'
//               aria-label='Edit location'
//             >
//               <i className='ri-edit-line text-lg text-blue-500 hover:text-blue-600' />
//             </IconButton>
//             <IconButton
//               size='small'
//               onClick={() => handleViewClick(params.data.id)}
//               className='hover:bg-yellow-50'
//               aria-label='View location'
//             >
//               <i className='ri-eye-line text-lg text-yellow-500 hover:text-yellow-600' />
//             </IconButton>
//             <IconButton
//               size='small'
//               onClick={() => handleDeleteClick(params.data.id)}
//               className='hover:bg-red-50'
//               aria-label='Delete location'
//             >
//               <Trash2 className='w-5 h-5 text-red-500 hover:text-red-600' strokeWidth={1.5} />
//             </IconButton>
//           </div>
//         ),
//         headerClass: 'header-spacing',
//         cellStyle: {
//           display: 'flex',
//           alignItems: 'center',
//           padding: '0 10px'
//         }
//       },
//     ],
//     []
//   )

//   const handleFilterChange = useCallback(
//     value => {
//       setGlobalFilter(value)

//       if (value) {
//         const filtered = data.filter(
//           item =>
//             item.locationName.toLowerCase().includes(value.toLowerCase()) ||
//             item.parentLocation.toLowerCase().includes(value.toLowerCase()) ||
//             item.status.toLowerCase().includes(value.toLowerCase()) ||
//             new Date(item.createdDate).toISOString().split('T')[0].toLowerCase().includes(value.toLowerCase())
//         )

//         setFilteredData(filtered)
//       } else {
//         setFilteredData(data)
//       }
//     },
//     [data]
//   )

//   return (
//     <>
//       <Card className='flex flex-col'>
//         <div className='flex flex-col'>
//           <CardHeader title='Asset Locations' />
//           {/* <LocationFilter
//             setData={setFilteredData}
//             productData={data}
//           /> */}
//           <Divider />
//         </div>

//         <div>
//           <div className='flex justify-between flex-col items-start sm:flex-row sm:items-center gap-y-4 p-5'>
//             <DebouncedInput
//               value={globalFilter}
//               onChange={handleFilterChange}
//               placeholder='Search locations'
//               className='max-sm:is-full'
//             />
//             <div className='flex items-center max-sm:flex-col gap-4 max-sm:is-full is-auto'>
//               <Button
//                 color='secondary'
//                 variant='outlined'
//                 className='max-sm:is-full is-auto'
//                 startIcon={<i className='ri-upload-2-line' />}
//                 disabled
//               >
//                 Export
//               </Button>
//               <Button
//                 variant='contained'
//                 color='primary'
//                 className='max-sm:is-full'
//                 startIcon={<i className='ri-add-line' />}
//                 onClick={() => setAddLocationOpen(true)}
//               >
//                 Add Location
//               </Button>
//             </div>
//           </div>

//        <div className='px-6'>
//                  <AgGridWrapper rowData={filteredData} columnDefs={columnDefs} />
//                </div>
//         </div>

//         <AssetAddLocationDrawer
//           open={addLocationOpen}
//           handleClose={() => setAddLocationOpen(false)}
//           setData={setData}
//           customerData={data}
//           refreshData={fetchData}
//         />
//         <LocationEditDrawer
//           open={editLocationOpen}
//           handleClose={() => setEditLocationOpen(false)}
//           setData={setData}
//           customerData={data}
//           categoryId={selectedRowId}
//         />
//         <LocationViewDrawer
//           open={viewLocationOpen}
//           handleClose={() => setViewLocationOpen(false)}
//           customerData={data}
//           categoryId={selectedRowId}
//         />
//         <Dialog
//           open={openConfirm}
//           onClose={() => setOpenConfirm(false)}
//           aria-labelledby='confirm-dialog-title'
//           aria-describedby='confirm-dialog-description'
//         >
//           <DialogTitle id='confirm-dialog-title'>Confirm</DialogTitle>
//           <DialogContent id='confirm-dialog-description'>Are you sure you want to delete this location?</DialogContent>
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

// export default LocationListTable
'use client';

// React Imports
import { useEffect, useMemo, useState, useCallback } from 'react';

// MUI Imports
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import CircularProgress from '@mui/material/CircularProgress';

// Third-party Imports
import { AgGridReact } from 'ag-grid-react';
import { ModuleRegistry, AllCommunityModule } from 'ag-grid-community';
import { Trash2 } from 'lucide-react';
import { toast } from 'react-toastify';

// Component Imports
import LocationFilter from './LocationFilter';
import LocationViewDrawer from './LocationViewDrawer';
import LocationEditDrawer from './LocationEditDrawer';
import AssetAddLocationDrawer from './AssetAddLocationDrawer';
import AgGridWrapper from '../agGrid/AgGridWrapper';

import axiosInstance from '@/utils/axiosinstance';
import PaginationComponent from '../pagination/pagination';

// Register AG Grid Community Modules
ModuleRegistry.registerModules([AllCommunityModule]);

const productStatusObj = {
  Active: { title: 'Active', color: 'success' },
  Inactive: { title: 'Inactive', color: 'error' },
};

const DebouncedInput = ({ value: initialValue, onChange, debounce = 500, ...props }) => {
  const [value, setValue] = useState(initialValue);

  useEffect(() => {
    setValue(initialValue);
  }, [initialValue]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      onChange(value);
    }, debounce);

    return () => clearTimeout(timeout);
  }, [value, onChange, debounce]);

  return <TextField {...props} value={value} onChange={e => setValue(e.target.value)} size='small' />;
};

// Custom No Rows Overlay Component
const NoRowsOverlay = () => (
  <div className='flex justify-center items-center h-64'>
    <Typography color='#000000'>No locations found</Typography>
  </div>
);

const LocationListTable = () => {
  const defaultPageSize = parseInt(localStorage.getItem('locationPageSize')) || 10;

  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [globalFilter, setGlobalFilter] = useState('');
  const [addLocationOpen, setAddLocationOpen] = useState(false);
  const [editLocationOpen, setEditLocationOpen] = useState(false);
  const [viewLocationOpen, setViewLocationOpen] = useState(false);
  const [openConfirm, setOpenConfirm] = useState(false);
  const [selectedRowId, setSelectedRowId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [pagination, setPagination] = useState({
    totalItems: 0,
    totalPages: 1,
    currentPage: 1,
    pageSize: defaultPageSize,
  });

  const fetchData = async (page = 1, pageSize = pagination.pageSize) => {
    setIsLoading(true);

    try {
      const response = await axiosInstance.get('location/all', {
        params: { page, pageSize },
      });

      if (response.status === 200 && Array.isArray(response.data?.data)) {
        const mappedData = response.data.data.map(item => ({
          id: item._id,
          locationName: item.location || 'N/A',
          parentLocation: item.parent_location?.location || 'None',
          parentLocationId: item.parent_location?._id || null,
          status: item.status ? 'Active' : 'Inactive',
          createdBy: item.created_by?.user_name || 'Unknown',
          createdDate: item.created_date || new Date().toISOString(),
          location_lat: Number(item.location_lat) || 0,
          location_lng: Number(item.location_lng) || 0,
        }));

        setData(mappedData);
        setFilteredData(mappedData);

        if (response.data.pagination) {
          setPagination({
            totalItems: response.data.pagination.totalItems || 0,
            totalPages: response.data.pagination.totalPages || 1,
            currentPage: response.data.pagination.currentPage || 1,
            pageSize: response.data.pagination.pageSize || pageSize,
          });
        }
      } else {
        toast.error('Failed to fetch locations');
      }
    } catch (error) {
      console.error('Error fetching locations:', error);
      const errorMessage = error.response?.data?.message || error.message || 'Unknown error';

      if (error.response?.status === 401) {
        toast.error('Session expired. Please log in again.');
      } else {
        toast.error(`Failed to fetch locations: ${errorMessage}`);
      }
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch data on mount and when pagination changes
  useEffect(() => {
    fetchData(pagination.currentPage, pagination.pageSize);
  }, [pagination.currentPage, pagination.pageSize]);

  const handleDeleteConfirm = useCallback(async () => {
    try {
      const response = await axiosInstance.delete(`location/${selectedRowId}`);

      if (response.status === 200 || response.status === 204) {
        setData(data => data.filter(item => item.id !== selectedRowId));
        setFilteredData(filteredData => filteredData.filter(item => item.id !== selectedRowId));
        toast.success('Location deleted successfully');
      } else {
        toast.error('Failed to delete location');
      }
    } catch (error) {
      console.error('Error deleting location:', error);
      const errorMessage = error.response?.data?.message || error.message || 'Unknown error';

      if (error.response?.status === 401) {
        toast.error('Session expired. Please log in again.');
      } else {
        toast.error(`Failed to delete location: ${errorMessage}`);
      }
    }

    setOpenConfirm(false);
    setSelectedRowId(null);
  }, [selectedRowId]);

  const handleEditClick = useCallback(id => {
    setSelectedRowId(id);
    setEditLocationOpen(true);
  }, []);

  const handleViewClick = useCallback(id => {
    setSelectedRowId(id);
    setViewLocationOpen(true);
  }, []);

  const handleDeleteClick = useCallback(id => {
    setSelectedRowId(id);
    setOpenConfirm(true);
  }, []);

  const handlePageChange = useCallback((event, newPage) => {
    setPagination(prev => ({ ...prev, currentPage: newPage }));
  }, []);

  const handlePageSizeChange = useCallback((newSize) => {
    setPagination(prev => ({
      ...prev,
      pageSize: newSize,
      currentPage: 1, // Reset to first page when page size changes
      totalPages: Math.ceil(prev.totalItems / newSize),
    }));
  }, []);

  const handleFilterChange = useCallback(
    value => {
      setGlobalFilter(value);

      if (value) {
        const filtered = data.filter(
          item =>
            item.locationName.toLowerCase().includes(value.toLowerCase()) ||
            item.parentLocation.toLowerCase().includes(value.toLowerCase()) ||
            item.status.toLowerCase().includes(value.toLowerCase()) ||
            new Date(item.createdDate).toISOString().split('T')[0].toLowerCase().includes(value.toLowerCase())
        );

        setFilteredData(filtered);
      } else {
        setFilteredData(data);
      }
    },
    [data]
  );

  const columnDefs = useMemo(
    () => [
      {
        headerName: 'Location Name',
        field: 'locationName',
        width: 250,
        filter: 'agTextColumnFilter',
        filterParams: {
          filterOptions: ['contains', 'startsWith', 'endsWith'],
          suppressAndOrCondition: true,
        },
        cellRenderer: params => (
          <Typography className='font-medium' color='#000000'>
            {params.data.locationName}
          </Typography>
        ),
        headerClass: 'header-spacing',
        cellStyle: {
          display: 'flex',
          alignItems: 'center',
          padding: '0 10px',
        },
      },
      {
        headerName: 'Parent Location',
        field: 'parentLocation',
        width: 250,
        filter: 'agTextColumnFilter',
        filterParams: {
          filterOptions: ['contains', 'startsWith', 'endsWith'],
          suppressAndOrCondition: true,
        },
        cellRenderer: params => <Typography color='#000000'>{params.data.parentLocation}</Typography>,
        headerClass: 'header-spacing',
        cellStyle: {
          display: 'flex',
          alignItems: 'center',
          padding: '0 10px',
        },
      },
      {
        headerName: 'Status',
        field: 'status',
        width: 250,
        filter: 'agSetColumnFilter',
        filterParams: {
          values: ['Active', 'Inactive'],
          suppressSelectAll: true,
        },
        cellRenderer: params => (
          <Chip
            label={params.data.status}
            variant='tonal'
            color={productStatusObj[params.data.status].color}
            size='small'
          />
        ),
        headerClass: 'header-spacing',
        cellStyle: {
          display: 'flex',
          alignItems: 'center',
          padding: '0 10px',
        },
      },
      {
        headerName: 'Created Date',
        field: 'createdDate',
        width: 250,
        filter: 'agDateColumnFilter',
        filterParams: {
          comparator: (filterLocalDateAtMidnight, cellValue) => {
            const cellDate = new Date(cellValue);
            const filterDate = new Date(filterLocalDateAtMidnight);

            return cellDate.setHours(0, 0, 0, 0) - filterDate.setHours(0, 0, 0, 0);
          },
          browserDatePicker: true,
        },
        cellRenderer: params => {
          const date = new Date(params.data.createdDate);
          const day = ('0' + date.getDate()).slice(-2);
          const month = ('0' + (date.getMonth() + 1)).slice(-2);
          const year = date.getFullYear();
          const formattedDate = `${day}-${month}-${year}`;

          return <Typography color='#000000'>{formattedDate}</Typography>;
        },
        headerClass: 'header-spacing',
        cellStyle: {
          display: 'flex',
          alignItems: 'center',
          padding: '0 10px',
        },
      },
      {
        headerName: 'Actions',
        field: 'actions',
        width: 200,
        sortable: false,
        filter: false,
        cellRenderer: params => (
          <div className='flex items-center gap-1 h-full'>
            <IconButton
              size='small'
              onClick={() => handleEditClick(params.data.id)}
              className='hover:bg-blue-50'
              aria-label='Edit location'
            >
              <i className='ri-edit-line text-lg text-blue-500 hover:text-blue-600' />
            </IconButton>
            <IconButton
              size='small'
              onClick={() => handleViewClick(params.data.id)}
              className='hover:bg-yellow-50'
              aria-label='View location'
            >
              <i className='ri-eye-line text-lg text-yellow-500 hover:text-yellow-600' />
            </IconButton>
            <IconButton
              size='small'
              onClick={() => handleDeleteClick(params.data.id)}
              className='hover:bg-red-50'
              aria-label='Delete location'
            >
              <Trash2 className='w-5 h-5 text-red-500 hover:text-red-600' strokeWidth={1.5} />
            </IconButton>
          </div>
        ),
        headerClass: 'header-spacing',
        cellStyle: {
          display: 'flex',
          alignItems: 'center',
          padding: '0 10px',
        },
      },
    ],
    []
  );

  if (isLoading) {
    return (
      <div className='flex justify-center items-center h-64'>
        <CircularProgress />
      </div>
    );
  }

  return (
    <>
      <Card className='flex flex-col'>
        <div className='flex flex-col'>
          <CardHeader title='Asset Locations' />
          <LocationFilter setData={setFilteredData} productData={data} />
          <Divider />
        </div>

        <div>
          <div className='flex justify-between flex-col items-start sm:flex-row sm:items-center gap-y-4 p-5'>
            <DebouncedInput
              value={globalFilter}
              onChange={handleFilterChange}
              placeholder='Search locations'
              className='max-sm:is-full'
            />
            <div className='flex items-center max-sm:flex-col gap-4 max-sm:is-full is-auto'>
              <Button
                color='secondary'
                variant='outlined'
                className='max-sm:is-full is-auto'
                startIcon={<i className='ri-upload-2-line' />}
                disabled
              >
                Export
              </Button>
              <Button
                variant='contained'
                color='primary'
                className='max-sm:is-full'
                startIcon={<i className='ri-add-line' />}
                onClick={() => setAddLocationOpen(true)}
              >
                Add Location
              </Button>
            </div>
          </div>

          <div className='px-6'>
            <AgGridWrapper rowData={filteredData} columnDefs={columnDefs} />
          </div>

          <PaginationComponent
            totalItems={pagination.totalItems}
            totalPages={pagination.totalPages}
            currentPage={pagination.currentPage}
            pageSize={pagination.pageSize}
            onPageChange={handlePageChange}
            onPageSizeChange={handlePageSizeChange}
            storageKey='locationPageSize'
          />
        </div>

        <AssetAddLocationDrawer
          open={addLocationOpen}
          handleClose={() => setAddLocationOpen(false)}
          setData={setData}
          customerData={data}
          refreshData={fetchData}
        />
        <LocationEditDrawer
          open={editLocationOpen}
          handleClose={() => setEditLocationOpen(false)}
          setData={setData}
          customerData={data}
          categoryId={selectedRowId}
        />
        <LocationViewDrawer
          open={viewLocationOpen}
          handleClose={() => setViewLocationOpen(false)}
          customerData={data}
          categoryId={selectedRowId}
        />
        <Dialog
          open={openConfirm}
          onClose={() => setOpenConfirm(false)}
          aria-labelledby='confirm-dialog-title'
          aria-describedby='confirm-dialog-description'
        >
          <DialogTitle id='confirm-dialog-title'>Confirm</DialogTitle>
          <DialogContent id='confirm-dialog-description'>Are you sure you want to delete this location?</DialogContent>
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
  );
};

export default LocationListTable;
