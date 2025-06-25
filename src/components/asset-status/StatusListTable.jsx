// 'use client'

// // React Imports
// import { useEffect, useMemo, useState, useCallback } from 'react'

// // Next Imports
// import { useParams } from 'next/navigation'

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

// // Third-party Imports
// import { AgGridReact } from 'ag-grid-react'
// import 'ag-grid-community/styles/ag-grid.css'
// import 'ag-grid-community/styles/ag-theme-alpine.css'
// import { ModuleRegistry, AllCommunityModule } from 'ag-grid-community'
// import { Trash2 } from 'lucide-react'

// // Component Imports
// import CustomAvatar from '@core/components/mui/Avatar'

// // Util Imports
// import { getLocalizedUrl } from '@/utils/i18n'
// import StatusViewDrawer from './StatusViewDrawer'
// import StatusEditDrawer from './StatusEditDrawer'
// import AssetAddStatusDrawer from './AssetAddStatusDrawer'
// import StatusFilter from './StatusFilter'

// // Register AG Grid Community Modules
// ModuleRegistry.registerModules([AllCommunityModule])

// // Sample Data
// const initialData = [
//   {
//     id: 1,
//     productName: 'Main Office',
//     productBrand: 'HQ',
//     category: 'Office',
//     status: 'Published',
//     sku: '2025-01-15',
//     image: '/images/office.jpg'
//   },
//   {
//     id: 2,
//     productName: 'Warehouse A',
//     productBrand: 'Storage',
//     category: 'Storage',
//     status: 'Inactive',
//     sku: '2025-02-20',
//     image: '/images/warehouse.jpg'
//   }
// ]

// const productCategoryObj = {
//   Office: { icon: 'ri-briefcase-line', color: 'warning' },
//   Storage: { icon: 'ri-building-line', color: 'info' }
// }

// const productStatusObj = {
//   Published: { title: 'Publish', color: 'success' },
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

// const StatusListTable = () => {
//   const [data, setData] = useState(initialData)
//   const [filteredData, setFilteredData] = useState(data)
//   const [globalFilter, setGlobalFilter] = useState('')
//   const [customerUserOpen, setCustomerUserOpen] = useState(false)
//   const [categoryEditUserOpen, setCategoryEditUserOpen] = useState(false)
//   const [categoryViewUserOpen, setCategoryViewUserOpen] = useState(false)
//   const [openConfirm, setOpenConfirm] = useState(false)
//   const [selectedRowId, setSelectedRowId] = useState(null)

//   const { lang: locale } = useParams()

//   const columnDefs = useMemo(
//     () => [
//       {
//         headerName: '',
//         field: 'checkbox',
//         checkboxSelection: true,
//         headerCheckboxSelection: true,
//         width: 100,
//         maxWidth: 100,
//         headerClass: 'header-spacing'
//       },

//       {
//         headerName: 'Status',
//         field: 'status',
//         width: 300,
//         filter: 'agSetColumnFilter',
//         filterParams: {
//           values: Object.keys(productStatusObj),
//           suppressSelectAll: true
//         },
//         cellRenderer: params => (
//           <Chip
//             label={productStatusObj[params.data.status]?.title}
//             variant='tonal'
//             color={productStatusObj[params.data.status]?.color}
//             size='small'
//           />
//         ),
//         headerClass: 'header-spacing'
//       },
//       {
//         headerName: 'Created Date',
//         field: 'sku',
//         width: 300,
//         filter: 'agDateColumnFilter',
//         filterParams: {
//           comparator: (filterLocalDateAtMidnight, cellValue) => {
//             const cellDate = new Date(cellValue)
//             const filterDate = new Date(filterLocalDateAtMidnight)

//             return cellDate.getTime() - filterDate.getTime()
//           },
//           browserDatePicker: true
//         },
//         cellRenderer: params => <Typography>{params.data.sku}</Typography>,
//         headerClass: 'header-spacing'
//       },
//       {
//         headerName: 'Actions',
//         field: 'actions',
//         width: 300,
//         sortable: false,
//         filter: false,
//         cellRenderer: params => (
//           <div className='flex items-center gap-1 h-full'>
//             <IconButton
//               size='small'
//               onClick={() => {
//                 setCategoryEditUserOpen(true)
//               }}
//               className='hover:bg-blue-50'
//             >
//               <i className='ri-edit-line text-lg text-blue-500 hover:text-blue-600' />
//             </IconButton>
//             <IconButton
//               size='small'
//               onClick={() => {
//                 setCategoryViewUserOpen(true)
//               }}
//               className='hover:bg-yellow-50'
//             >
//               <i className='ri-eye-line text-lg text-yellow-500 hover:text-yellow-600' />
//             </IconButton>
//             <IconButton
//               size='small'
//               onClick={() => {
//                 setSelectedRowId(params.data.id)
//                 setOpenConfirm(true)
//               }}
//               className='hover:bg-red-50'
//             >
//               <Trash2 className='w-5 h-5 text-red-500 hover:text-red-600' strokeWidth={1.5} />
//             </IconButton>
//           </div>
//         ),
//         headerClass: 'header-spacing'
//       }
//     ],
//     [data]
//   )

//   const handleDeleteConfirm = useCallback(() => {
//     setData(data.filter(item => item.id !== selectedRowId))
//     setFilteredData(filteredData.filter(item => item.id !== selectedRowId))
//     setOpenConfirm(false)
//     setSelectedRowId(null)
//   }, [data, filteredData, selectedRowId])

//   const handleFilterChange = useCallback(
//     value => {
//       setGlobalFilter(value)

//       if (value) {
//         const filtered = data.filter(
//           item =>
//             item.productName.toLowerCase().includes(value.toLowerCase()) ||
//             item.productBrand.toLowerCase().includes(value.toLowerCase()) ||
//             item.category.toLowerCase().includes(value.toLowerCase()) ||
//             item.status.toLowerCase().includes(value.toLowerCase()) ||
//             item.sku.toLowerCase().includes(value.toLowerCase())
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
//       <style jsx>{`
//         .ag-theme-alpine .ag-filter {
//           background-color: #fff;
//           z-index: 1000;
//           border: 1px solid #ccc;
//           box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
//         }
//         .ag-theme-alpine .ag-filter input,
//         .ag-theme-alpine .ag-filter select {
//           background-color: #fff;
//           border: 1px solid #ccc;
//           padding: 5px;
//         }
//         .ag-theme-alpine .ag-floating-filter input {
//           background-color: #fff;
//           border: 1px solid #ccc;
//         }
//         .ag-theme-alpine .ag-cell {
//           overflow: visible !important;
//         }
//         .ag-theme-alpine .header-spacing {
//           padding-left: 12px !important;
//           padding-right: 12px !important;
//         }
//       `}</style>
//       <Card className='flex flex-col'>
//         <div className='flex flex-col'>
//           <CardHeader title='Asset Status' />
//           <StatusFilter setData={setFilteredData} productData={data} />
//           <Divider />
//         </div>
//         <div>
//           <div className='flex justify-between flex-col items-start sm:flex-row sm:items-center gap-y-4 p-5'>
//             <DebouncedInput
//               value={globalFilter}
//               onChange={handleFilterChange}
//               placeholder='Search Status'
//               className='max-sm:is-full'
//             />
//             <div className='flex items-center max-sm:flex-col gap-4 max-sm:is-full is-auto'>
//               <Button
//                 color='secondary'
//                 variant='outlined'
//                 className='max-sm:is-full is-auto'
//                 startIcon={<i className='ri-upload-2-line' />}
//               >
//                 Export
//               </Button>
//               <Button
//                 variant='contained'
//                 color='primary'
//                 className='max-sm:is-full'
//                 startIcon={<i className='ri-add-line' />}
//                 onClick={() => setCustomerUserOpen(!customerUserOpen)}
//               >
//                 Add Status
//               </Button>
//             </div>
//           </div>

//           {/* 🔽 Added padding horizontally here */}
//           <div className='px-6'>
//             <div className='ag-theme-alpine' style={{ height: 400, width: '100%' }}>
//               <AgGridReact
//                 rowData={filteredData}
//                 columnDefs={columnDefs}
//                 pagination={true}
//                 paginationPageSize={10}
//                 getRowHeight={() => 50}
//                 headerHeight={50}
//                 rowSelection='multiple'
//                 domLayout='normal'
//                 defaultColDef={{
//                   cellStyle: { padding: '0 10px' },
//                   filter: true
//                 }}
//                 floatingFilter={true}
//               />
//             </div>
//           </div>
//         </div>

//         <AssetAddStatusDrawer
//           open={customerUserOpen}
//           handleClose={() => setCustomerUserOpen(!customerUserOpen)}
//           setData={setData}
//           customerData={data}
//         />
//         <StatusEditDrawer
//           open={categoryEditUserOpen}
//           handleClose={() => setCategoryEditUserOpen(false)}
//           setData={setData}
//           customerData={data}
//         />
//         <StatusViewDrawer
//           open={categoryViewUserOpen}
//           handleClose={() => setCategoryViewUserOpen(false)}
//           setData={setData}
//           customerData={data}
//         />
//         <Dialog open={openConfirm} onClose={() => setOpenConfirm(false)}>
//           <DialogTitle>Confirm</DialogTitle>
//           <DialogContent>Are you sure you want to delete?</DialogContent>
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

// export default StatusListTable
'use client'

// React Imports
import { useEffect, useMemo, useState, useCallback } from 'react'

// Next Imports
import { useParams } from 'next/navigation'

// MUI Imports
import Card from '@mui/material/Card'
import CardHeader from '@mui/material/CardHeader'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import Divider from '@mui/material/Divider'
import IconButton from '@mui/material/IconButton'

// Third-party Imports
import { AgGridReact } from 'ag-grid-react'
import 'ag-grid-community/styles/ag-grid.css'
import 'ag-grid-community/styles/ag-theme-alpine.css'
import { ModuleRegistry, AllCommunityModule } from 'ag-grid-community'
import { Trash2 } from 'lucide-react'

// Component Imports
import CustomAvatar from '@core/components/mui/Avatar'



// Util Imports
import { getLocalizedUrl } from '@/utils/i18n'
import StatusFilter from './StatusFilter'
import AssetAddStatusDrawer from './AssetAddStatusDrawer'
import StatusEditDrawer from './StatusEditDrawer'
import StatusViewDrawer from './StatusViewDrawer'

// Register AG Grid Community Modules
ModuleRegistry.registerModules([AllCommunityModule])

const initialData = [
  {
    id: 1,
    productName: 'Main Office',
    productBrand: 'HQ',
    category: 'Office',
    status: 'Published',
    sku: '2025-01-15',
    image: '/images/office.jpg'
  },
  {
    id: 2,
    productName: 'Warehouse A',
    productBrand: 'Storage',
    category: 'Storage',
    status: 'Inactive',
    sku: '2025-02-20',
    image: '/images/warehouse.jpg'
  },
  
]

const productCategoryObj = {
  Office: { icon: 'ri-briefcase-line', color: 'warning' },
  Storage: { icon: 'ri-building-line', color: 'info' }
}

const productStatusObj = {
  Published: { title: 'Publish', color: 'success' },
  Inactive: { title: 'Inactive', color: 'error' }
}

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
  }, [value, onChange, debounce])

  return <TextField {...props} value={value} onChange={e => setValue(e.target.value)} size='small' />
}

const StatusListTable = () => {
  const [data, setData] = useState(initialData)
  const [filteredData, setFilteredData] = useState(data)
  const [globalFilter, setGlobalFilter] = useState('')
  const [customerUserOpen, setCustomerUserOpen] = useState(false)
  const [categoryEditUserOpen, setCategoryEditUserOpen] = useState(false)
  const [categoryViewUserOpen, setCategoryViewUserOpen] = useState(false)
  const [openConfirm, setOpenConfirm] = useState(false)
  const [selectedRowId, setSelectedRowId] = useState(null)

  const { lang: locale } = useParams()

  const columnDefs = useMemo(
    () => [
      {
        headerName: '',
        field: 'checkbox',
        checkboxSelection: true,
        headerCheckboxSelection: true,
        width: 100,
        maxWidth: 100,
        headerClass: 'header-spacing'
      },
    
      {
        headerName: 'Status',
        field: 'status',
        width: 300,
        filter: 'agSetColumnFilter',
        filterParams: {
          values: Object.keys(productStatusObj),
          suppressSelectAll: true
        },
        cellRenderer: params => (
          <Chip
            label={productStatusObj[params.data.status]?.title}
            variant='tonal'
            color={productStatusObj[params.data.status]?.color}
            size='small'
          />
        ),
        headerClass: 'header-spacing'
      },
      {
        headerName: 'Created Date',
        field: 'sku',
        width: 300,
        filter: 'agDateColumnFilter',
        filterParams: {
          comparator: (filterLocalDateAtMidnight, cellValue) => {
            const cellDate = new Date(cellValue)
            const filterDate = new Date(filterLocalDateAtMidnight)

            return cellDate.getTime() - filterDate.getTime()
          },
          browserDatePicker: true
        },
        cellRenderer: params => <Typography>{params.data.sku}</Typography>,
        headerClass: 'header-spacing'
      },
      {
        headerName: 'Actions',
        field: 'actions',
        width: 310,
        sortable: false,
        filter: false,
        cellRenderer: params => (
          <div className='flex items-center gap-1 h-full'>
            <IconButton
              size='small'
              onClick={() => setCategoryEditUserOpen(true)}
              className='hover:bg-blue-50'
            >
              <i className='ri-edit-line text-lg text-blue-500 hover:text-blue-600' />
            </IconButton>
            <IconButton
              size='small'
              onClick={() => setCategoryViewUserOpen(true)}
              className='hover:bg-yellow-50'
            >
              <i className='ri-eye-line text-lg text-yellow-500 hover:text-yellow-600' />
            </IconButton>
            <IconButton
              size='small'
              onClick={() => {
                setSelectedRowId(params.data.id)
                setOpenConfirm(true)
              }}
              className='hover:bg-red-50'
            >
              <Trash2 className='w-5 h-5 text-red-500 hover:text-red-600' strokeWidth={1.5} />
            </IconButton>
          </div>
        ),
        headerClass: 'header-spacing'
      }
    ],
    [data]
  )

  const handleDeleteConfirm = useCallback(() => {
    setData(data.filter(item => item.id !== selectedRowId))
    setFilteredData(filteredData.filter(item => item.id !== selectedRowId))
    setOpenConfirm(false)
    setSelectedRowId(null)
  }, [data, filteredData, selectedRowId])

  const handleFilterChange = useCallback(
    value => {
      setGlobalFilter(value)

      if (value) {
        const filtered = data.filter(
          item =>
            item.productName.toLowerCase().includes(value.toLowerCase()) ||
            item.productBrand.toLowerCase().includes(value.toLowerCase()) ||
            item.category.toLowerCase().includes(value.toLowerCase()) ||
            item.status.toLowerCase().includes(value.toLowerCase()) ||
            item.sku.toLowerCase().includes(value.toLowerCase())
        )

        setFilteredData(filtered)
      } else {
        setFilteredData(data)
      }
    },
    [data]
  )

  return (
    <>
      <style jsx>{`
        .ag-theme-alpine .ag-filter {
          background-color: #fff;
          z-index: 1000;
          border: 1px solid #ccc;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
        }
        .ag-theme-alpine .ag-filter input,
        .ag-theme-alpine .ag-filter select {
          background-color: #fff;
          border: 1px solid #ccc;
          padding: 5px;
        }
        .ag-theme-alpine .ag-floating-filter input {
          background-color: #fff;
          border: 1px solid #ccc;
        }
        .ag-theme-alpine .ag-cell {
          overflow: visible !important;
        }
        .ag-theme-alpine .header-spacing {
          padding-left: 12px !important;
          padding-right: 12px !important;
        }
      `}</style>

      <Card className='flex flex-col'>
        <div className='flex flex-col'>
          <CardHeader title='Asset Status' />
          <StatusFilter setData={setFilteredData} productData={data} />
          <Divider />
        </div>

        <div>
          <div className='flex justify-between flex-col items-start sm:flex-row sm:items-center gap-y-4 p-5'>
            <DebouncedInput
              value={globalFilter}
              onChange={handleFilterChange}
              placeholder='Search Status'
              className='max-sm:is-full'
            />
            <div className='flex items-center max-sm:flex-col gap-4 max-sm:is-full is-auto'>
              <Button
                color='secondary'
                variant='outlined'
                className='max-sm:is-full is-auto'
                startIcon={<i className='ri-upload-2-line' />}
              >
                Export
              </Button>
              <Button
                variant='contained'
                color='primary'
                className='max-sm:is-full'
                startIcon={<i className='ri-add-line' />}
                onClick={() => setCustomerUserOpen(!customerUserOpen)}
              >
                Add Status
              </Button>
            </div>
          </div>

          <div className='px-6'>
            <div className='ag-theme-alpine w-full'>
              <AgGridReact
                rowData={filteredData}
                columnDefs={columnDefs}
                pagination={true}
                paginationPageSize={10}
                getRowHeight={() => 50}
                headerHeight={50}
                rowSelection='multiple'
                domLayout='autoHeight'
                defaultColDef={{
                  cellStyle: { padding: '0 10px' },
                  filter: true
                }}
                floatingFilter={true}
              />
            </div>
          </div>
        </div>

        <AssetAddStatusDrawer
          open={customerUserOpen}
          handleClose={() => setCustomerUserOpen(!customerUserOpen)}
          setData={setData}
          customerData={data}
        />
        <StatusEditDrawer
          open={categoryEditUserOpen}
          handleClose={() => setCategoryEditUserOpen(false)}
          setData={setData}
          customerData={data}
        />
        <StatusViewDrawer
          open={categoryViewUserOpen}
          handleClose={() => setCategoryViewUserOpen(false)}
          setData={setData}
          customerData={data}
        />
        <Dialog open={openConfirm} onClose={() => setOpenConfirm(false)}>
          <DialogTitle>Confirm</DialogTitle>
          <DialogContent>Are you sure you want to delete?</DialogContent>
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

export default StatusListTable

