

// 'use client'

// import { useEffect, useMemo, useState, useCallback } from 'react'
// import {
//   Card,
//   CardHeader,
//   Button,
//   Chip,
//   Dialog,
//   DialogActions,
//   DialogContent,
//   DialogTitle,
//   TextField,
//   Divider,
//   IconButton,
//   CircularProgress
// } from '@mui/material'
// import { AgGridReact } from 'ag-grid-react'
// import 'ag-grid-community/styles/ag-grid.css'
// import 'ag-grid-community/styles/ag-theme-alpine.css'
// import { ModuleRegistry, AllCommunityModule } from 'ag-grid-community'
// import { Trash2 } from 'lucide-react'
// import axios from 'axios'

// import DepartmentEditDrawer from './DepartmentEditDrawer'
// import DepartmentViewDrawer from './DepartmentViewDrawer'
// import DepartmentAddDrawer from './DepartmentAddDrawer'

// import { ToastContainer, toast } from 'react-toastify'
// import 'react-toastify/dist/ReactToastify.css'
// import axiosInstance from '@/utils/axiosinstance'
// import AgGridWrapper from '../agGrid/AgGridWrapper'

// ModuleRegistry.registerModules([AllCommunityModule])

// const productStatusObj = {
//   true: { title: 'Active', color: 'success' },
//   false: { title: 'Inactive', color: 'error' }
// }

// const formatDate = iso => {
//   const d = new Date(iso)
//   const day = String(d.getDate()).padStart(2, '0')
//   const month = String(d.getMonth() + 1).padStart(2, '0')
//   const year = d.getFullYear()
//   return `${day}-${month}-${year}`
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

// const DepartmentListTable = () => {
//   const [data, setData] = useState([])
//   const [filteredData, setFilteredData] = useState([])
//   const [globalFilter, setGlobalFilter] = useState('')
//   const [customerUserOpen, setCustomerUserOpen] = useState(false)
//   const [categoryEditOpen, setCategoryEditOpen] = useState(false)
//   const [categoryViewOpen, setCategoryViewOpen] = useState(false)
//   const [openConfirm, setOpenConfirm] = useState(false)
//   const [loading, setLoading] = useState(false)
//   const [deleteLoading, setDeleteLoading] = useState(false)
//   const [selectedRow, setSelectedRow] = useState(null)

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         setLoading(true)
//         const response = await axiosInstance.get('dept/all')

//         if (response.data?.status === 200 && Array.isArray(response.data?.data)) {
//           const mappedData = response.data.data.map(item => ({
//             id: item._id,
//             departmentName: item.department,
//             status: item.status.toString(),
//             createdBy: item.created_by?.user_name || 'Unknown',
//             createdDate: item.created_date,
//             updatedDate: item.updated_date
//           }))

//           setData(mappedData)
//           setFilteredData(mappedData)
//         } else {
//           toast.error(response.data.message)
//         }
//       } catch (error) {
//         console.error('Error fetching data:', error)
//         toast.error(error?.response?.data?.message || 'Failed to fetch departments.')
//       } finally {
//         setLoading(false)
//       }
//     }

//     fetchData()
//   }, [])

//   const columnDefs = useMemo(() => [


//     {
//       headerName: 'Department Name',
//       field: 'departmentName',
//       width: 250,
//       filter: 'agTextColumnFilter'
//     },
//     {
//       headerName: 'Status',
//       field: 'status',
//       width: 250,
//       filter: 'agSetColumnFilter',
//       cellRenderer: params => (
//         <Chip
//           label={productStatusObj[params.data.status]?.title}
//           variant='tonal'
//           color={productStatusObj[params.data.status]?.color}
//           size='small'
//         />
//       )
//     },
//     {
//       headerName: 'Created By',
//       field: 'createdBy',
//       width: 240,
//       filter: 'agTextColumnFilter'
//     },
//     {
//       headerName: 'Created Date',
//       field: 'createdDate',
//       width: 240,
//       filter: 'agDateColumnFilter',
//       valueFormatter: params => formatDate(params.value)
//     },
//       {
//       headerName: 'Actions',
//       field: 'actions',
//       width: 220,
//       sortable: false,
//       filter: false,
//       cellRenderer: params => (
//         <div className='flex items-center gap-1 h-full'>
//           <IconButton onClick={() => { setSelectedRow(params.data); setCategoryEditOpen(true) }}>
//             <i className='ri-edit-line text-lg text-blue-500 hover:text-blue-600' />
//           </IconButton>
//           <IconButton onClick={() => { setSelectedRow(params.data); setCategoryViewOpen(true) }}>
//             <i className='ri-eye-line text-lg text-yellow-500 hover:text-yellow-600' />
//           </IconButton>
//           <IconButton onClick={() => { setSelectedRow(params.data); setOpenConfirm(true) }}>
//             <Trash2 className='w-5 h-5 text-red-500 hover:text-red-600' strokeWidth={1.5} />
//           </IconButton>
//         </div>
//       )
//     }
//   ], [])

//   const handleDeleteConfirm = useCallback(async () => {
//     if (!selectedRow) return
//     try {
//       setDeleteLoading(true)
//       const response = await axiosInstance.delete(`dept/${selectedRow.id}`)
//       if (response.data?.status === 200) {
//         setData(prev => prev.filter(item => item.id !== selectedRow.id))
//         setFilteredData(prev => prev.filter(item => item.id !== selectedRow.id))
//         toast.success(response.data.message)
//       } else {
//         toast.error(response.data?.message || 'Failed to delete department.')
//       }
//     } catch (error) {
//       toast.error(error.response?.data?.message || 'Error deleting department.')
//     } finally {
//       setOpenConfirm(false)
//       setSelectedRow(null)
//       setDeleteLoading(false)
//     }
//   }, [selectedRow])

//   const handleFilterChange = useCallback(value => {
//     setGlobalFilter(value)
//     if (value) {
//       const filtered = data.filter(item =>
//         item.departmentName.toLowerCase().includes(value.toLowerCase()) ||
//         item.createdBy.toLowerCase().includes(value.toLowerCase()) ||
//         formatDate(item.createdDate).toLowerCase().includes(value.toLowerCase())
//       )
//       setFilteredData(filtered)
//     } else {
//       setFilteredData(data)
//     }
//   }, [data])

//   if (loading) {
//     return (
//       <div className='flex justify-center items-center h-64'>
//         <CircularProgress />
//       </div>
//     )
//   }

//   return (
//     <>
//       <Card>
//         <CardHeader title='Asset Department' />
//         <Divider />
//         <div className='p-5 flex justify-between items-center flex-wrap gap-4'>
//           <DebouncedInput
//             value={globalFilter}
//             onChange={handleFilterChange}
//             placeholder='Search department...'
//           />
//           <div className='flex gap-3'>
//             <Button variant='outlined' color='secondary' startIcon={<i className='ri-upload-2-line' />}>Export</Button>
//             <Button variant='contained' onClick={() => setCustomerUserOpen(true)} startIcon={<i className='ri-add-line' />}>
//               Add Department
//             </Button>
//           </div>
//         </div>
//        <div className='px-6'>
//           <AgGridWrapper rowData={filteredData} columnDefs={columnDefs} />
//         </div>
//       </Card>

//       <DepartmentAddDrawer
//         open={customerUserOpen}
//         handleClose={() => setCustomerUserOpen(false)}
//         setData={setData}
//         customerData={data}
//       />
//       <DepartmentEditDrawer
//         open={categoryEditOpen}
//         handleClose={() => setCategoryEditOpen(false)}
//         setData={setData}
//         customerData={data}
//         categoryId={selectedRow?.id}
//       />
//       <DepartmentViewDrawer
//         open={categoryViewOpen}
//         handleClose={() => setCategoryViewOpen(false)}
//         departmentData={selectedRow}
//       />

//       <Dialog open={openConfirm} onClose={() => setOpenConfirm(false)}>
//         <DialogTitle>Confirm</DialogTitle>
//         <DialogContent>Are you sure you want to delete this department?</DialogContent>
//         <DialogActions>
//           <Button onClick={() => setOpenConfirm(false)}>Cancel</Button>
//           <Button onClick={handleDeleteConfirm} color='error' variant='contained' disabled={deleteLoading}>
//             {deleteLoading ? <CircularProgress size={20} /> : 'Delete'}
//           </Button>
//         </DialogActions>
//       </Dialog>


//     </>
//   )
// }

// export default DepartmentListTable
'use client';

// React Imports
import { useEffect, useMemo, useState, useCallback } from 'react';

// MUI Imports
import {
  Card,
  CardHeader,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  Divider,
  IconButton,
  CircularProgress,
} from '@mui/material';

// AG Grid Imports
import { AgGridReact } from 'ag-grid-react';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
import { ModuleRegistry, AllCommunityModule } from 'ag-grid-community';
import { Trash2 } from 'lucide-react';

// Toast
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Axios
import axiosInstance from '@/utils/axiosinstance';

// Drawer Components
import DepartmentEditDrawer from './DepartmentEditDrawer';
import DepartmentViewDrawer from './DepartmentViewDrawer';
import DepartmentAddDrawer from './DepartmentAddDrawer';
import AgGridWrapper from '../agGrid/AgGridWrapper';
import PaginationComponent from '../pagination/pagination';
//import PaginationComponent from './PaginationComponent'; // Import the reusable PaginationComponent

// Register AG Grid Community Modules
ModuleRegistry.registerModules([AllCommunityModule]);

const productStatusObj = {
  true: { title: 'Active', color: 'success' },
  false: { title: 'Inactive', color: 'error' },
};

const formatDate = iso => {
  const d = new Date(iso);
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const year = d.getFullYear();
  return `${day}-${month}-${year}`;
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

const DepartmentListTable = () => {
  const defaultPageSize = parseInt(localStorage.getItem('departmentPageSize')) || 10;

  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [globalFilter, setGlobalFilter] = useState('');
  const [customerUserOpen, setCustomerUserOpen] = useState(false);
  const [categoryEditOpen, setCategoryEditOpen] = useState(false);
  const [categoryViewOpen, setCategoryViewOpen] = useState(false);
  const [openConfirm, setOpenConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);
  const [pagination, setPagination] = useState({
    totalItems: 0,
    totalPages: 1,
    currentPage: 1,
    pageSize: defaultPageSize,
  });

  const fetchData = async (page = 1, pageSize = pagination.pageSize) => {
    try {
      setLoading(true);
      const response = await axiosInstance.get('dept/all', {
        params: { page, pageSize },
      });

      if (response.data?.status === 200 && Array.isArray(response.data?.data)) {
        const mappedData = response.data.data.map(item => ({
          id: item._id,
          departmentName: item.department,
          status: item.status.toString(),
          createdBy: item.created_by?.user_name || 'Unknown',
          createdDate: item.created_date,
          updatedDate: item.updated_date,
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
        toast.error(response.data.message || 'Failed to fetch departments.');
      }
    } catch (error) {
      console.error('Error fetching data:', error);
      toast.error(error?.response?.data?.message || 'Failed to fetch departments.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData(pagination.currentPage, pagination.pageSize);
  }, [pagination.currentPage, pagination.pageSize]);

  const columnDefs = useMemo(
    () => [
      {
        headerName: 'Department Name',
        field: 'departmentName',
        width: 250,
        filter: 'agTextColumnFilter',
      },
      {
        headerName: 'Status',
        field: 'status',
        width: 250,
        filter: 'agSetColumnFilter',
        cellRenderer: params => (
          <Chip
            label={productStatusObj[params.data.status]?.title}
            variant='tonal'
            color={productStatusObj[params.data.status]?.color}
            size='small'
          />
        ),
      },
      {
        headerName: 'Created By',
        field: 'createdBy',
        width: 240,
        filter: 'agTextColumnFilter',
      },
      {
        headerName: 'Created Date',
        field: 'createdDate',
        width: 240,
        filter: 'agDateColumnFilter',
        valueFormatter: params => formatDate(params.value),
      },
      {
        headerName: 'Actions',
        field: 'actions',
        width: 220,
        sortable: false,
        filter: false,
        cellRenderer: params => (
          <div className='flex items-center gap-1 h-full'>
            <IconButton
              onClick={() => {
                setSelectedRow(params.data);
                setCategoryEditOpen(true);
              }}
            >
              <i className='ri-edit-line text-lg text-blue-500 hover:text-blue-600' />
            </IconButton>
            <IconButton
              onClick={() => {
                setSelectedRow(params.data);
                setCategoryViewOpen(true);
              }}
            >
              <i className='ri-eye-line text-lg text-yellow-500 hover:text-yellow-600' />
            </IconButton>
            <IconButton
              onClick={() => {
                setSelectedRow(params.data);
                setOpenConfirm(true);
              }}
            >
              <Trash2 className='w-5 h-5 text-red-500 hover:text-red-600' strokeWidth={1.5} />
            </IconButton>
          </div>
        ),
      },
    ],
    []
  );

  const handleDeleteConfirm = useCallback(async () => {
    if (!selectedRow) return;
    try {
      setDeleteLoading(true);
      const response = await axiosInstance.delete(`dept/${selectedRow.id}`);
      if (response.data?.status === 200) {
        setData(prev => prev.filter(item => item.id !== selectedRow.id));
        setFilteredData(prev => prev.filter(item => item.id !== selectedRow.id));
        toast.success(response.data.message || 'Department deleted successfully');
      } else {
        toast.error(response.data?.message || 'Failed to delete department.');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error deleting department.');
    } finally {
      setOpenConfirm(false);
      setSelectedRow(null);
      setDeleteLoading(false);
    }
  }, [selectedRow]);

  const handleFilterChange = useCallback(
    value => {
      setGlobalFilter(value);
      if (value) {
        const filtered = data.filter(
          item =>
            item.departmentName.toLowerCase().includes(value.toLowerCase()) ||
            item.createdBy.toLowerCase().includes(value.toLowerCase()) ||
            formatDate(item.createdDate).toLowerCase().includes(value.toLowerCase())
        );
        setFilteredData(filtered);
      } else {
        setFilteredData(data);
      }
    },
    [data]
  );

  const handlePageChange = useCallback((event, newPage) => {
    setPagination(prev => ({ ...prev, currentPage: newPage }));
  }, []);

  const handlePageSizeChange = useCallback(newSize => {
    setPagination(prev => ({
      ...prev,
      pageSize: newSize,
      currentPage: 1,
      totalPages: Math.ceil(prev.totalItems / newSize),
    }));
  }, []);

  if (loading) {
    return (
      <div className='flex justify-center items-center h-64'>
        <CircularProgress />
      </div>
    );
  }

  return (
    <>
      <ToastContainer />
      <Card>
        <CardHeader title='Asset Department' />
        <Divider />
        <div className='p-5 flex justify-between items-center flex-wrap gap-4'>
          <DebouncedInput
            value={globalFilter}
            onChange={handleFilterChange}
            placeholder='Search department...'
          />
          <div className='flex gap-3'>
            <Button variant='outlined' color='secondary' startIcon={<i className='ri-upload-2-line' />}>
              Export
            </Button>
            <Button
              variant='contained'
              onClick={() => setCustomerUserOpen(true)}
              startIcon={<i className='ri-add-line' />}
            >
              Add Department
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
          storageKey='departmentPageSize'
        />
      </Card>

      <DepartmentAddDrawer
        open={customerUserOpen}
        handleClose={() => setCustomerUserOpen(false)}
        setData={setData}
        customerData={data}
      />
      <DepartmentEditDrawer
        open={categoryEditOpen}
        handleClose={() => setCategoryEditOpen(false)}
        setData={setData}
        customerData={data}
        categoryId={selectedRow?.id}
      />
      <DepartmentViewDrawer
        open={categoryViewOpen}
        handleClose={() => setCategoryViewOpen(false)}
        departmentData={selectedRow}
      />

      <Dialog open={openConfirm} onClose={() => setOpenConfirm(false)}>
        <DialogTitle>Confirm</DialogTitle>
        <DialogContent>Are you sure you want to delete this department?</DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenConfirm(false)}>Cancel</Button>
          <Button
            onClick={handleDeleteConfirm}
            color='error'
            variant='contained'
            disabled={deleteLoading}
          >
            {deleteLoading ? <CircularProgress size={20} /> : 'Delete'}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default DepartmentListTable;
