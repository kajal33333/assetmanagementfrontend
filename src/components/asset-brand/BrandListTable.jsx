// 'use client'

// // React Imports
// import { useEffect, useMemo, useState } from 'react'

// // Next Imports
// import Link from 'next/link'
// import { useParams } from 'next/navigation'

// // MUI Imports
// import Card from '@mui/material/Card'
// import CardHeader from '@mui/material/CardHeader'
// import Button from '@mui/material/Button'
// import Chip from '@mui/material/Chip'
// import Checkbox from '@mui/material/Checkbox'
// import Divider from '@mui/material/Divider'
// import IconButton from '@mui/material/IconButton'
// import Switch from '@mui/material/Switch'
// import TablePagination from '@mui/material/TablePagination'
// import TextField from '@mui/material/TextField'
// import Typography from '@mui/material/Typography'

// // Third-party Imports
// import classnames from 'classnames'
// import { rankItem } from '@tanstack/match-sorter-utils'
// import {
//   createColumnHelper,
//   flexRender,
//   getCoreRowModel,
//   useReactTable,
//   getFilteredRowModel,
//   getFacetedRowModel,
//   getFacetedUniqueValues,
//   getFacetedMinMaxValues,
//   getPaginationRowModel,
//   getSortedRowModel
// } from '@tanstack/react-table'

// // Component Imports
// //import TableFilters from './TableFilters'
// import { ButtonBase, Dialog, DialogActions, DialogContent, DialogTitle } from '@mui/material'

// import CustomAvatar from '@core/components/mui/Avatar'



// import OptionMenu from '@core/components/option-menu'

// // Util Imports
// import { getLocalizedUrl } from '@/utils/i18n'

// // Style Imports
// import tableStyles from '@core/styles/table.module.css'
// import AddCustomerDrawer from '../../views/apps/ecommerce/customers/list/AddCustomerDrawer'


// import BrandAddDrawer from './BrandAdDrawer'
// import BrandEditDrawer from './BrandEditDrawer'
// import BrandViewDrawer from './BrandViewDrawer'
// import BrandTableFilters from './BrandTableFilters'

// const fuzzyFilter = (row, columnId, value, addMeta) => {
//   // Rank the item
//   const itemRank = rankItem(row.getValue(columnId), value)

//   // Store the itemRank info
//   addMeta({
//     itemRank
//   })

//   // Return if the item should be filtered in/out
//   return itemRank.passed
// }

// const DebouncedInput = ({ value: initialValue, onChange, debounce = 500, ...props }) => {
//   // States
//   const [value, setValue] = useState(initialValue)

//   useEffect(() => {
//     setValue(initialValue)
//   }, [initialValue])
//   useEffect(() => {
//     const timeout = setTimeout(() => {
//       onChange(value)
//     }, debounce)

//     return () => clearTimeout(timeout)
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [value])

//   return <TextField {...props} value={value} onChange={e => setValue(e.target.value)} size='small' />
// }

// const handleDeleteConfirm = () => {
//   setData(data?.filter(product => product.id !== row.original.id))
//   setOpenConfirm(false)
// }

// // Vars
// const productCategoryObj = {
//   Accessories: { icon: 'ri-headphone-line', color: 'error' },
//   'Home Decor': { icon: 'ri-home-6-line', color: 'info' },
//   Electronics: { icon: 'ri-computer-line', color: 'primary' },
//   Shoes: { icon: 'ri-footprint-line', color: 'success' },
//   Office: { icon: 'ri-briefcase-line', color: 'warning' },
//   Games: { icon: 'ri-gamepad-line', color: 'secondary' }
// }

// const productStatusObj = {
//   Scheduled: { title: 'Scheduled', color: 'warning' },
//   Published: { title: 'Publish', color: 'success' },
//   Inactive: { title: 'Inactive', color: 'error' }
// }

// // Column Definitions
// const columnHelper = createColumnHelper()

// const BrandListTable = ({ productData }) => {
//   const [openConfirm, setOpenConfirm] = useState(false)
  
//   const [customerUserOpen, setCustomerUserOpen] = useState(false)
//   const [categoryEditUserOpen, setCategoryEditUserOpen] = useState(false)
//   const [categoryViewUserOpen, setCategoryViewUserOpen] = useState(false)
//   const [rowSelection, setRowSelection] = useState({})
//   const [data, setData] = useState(...[productData])
//   const [filteredData, setFilteredData] = useState(data)
//   const [globalFilter, setGlobalFilter] = useState('')

//   // Hooks
//   const { lang: locale } = useParams()

//   const columns = useMemo(
//     () => [
//       {
//         id: 'select',
//         header: ({ table }) => (
//           <Checkbox
//             {...{
//               checked: table.getIsAllRowsSelected(),
//               indeterminate: table.getIsSomeRowsSelected(),
//               onChange: table.getToggleAllRowsSelectedHandler()
//             }}
//           />
//         ),
//         cell: ({ row }) => (
//           <Checkbox
//             {...{
//               checked: row.getIsSelected(),
//               disabled: !row.getCanSelect(),
//               indeterminate: row.getIsSomeSelected(),
//               onChange: row.getToggleSelectedHandler()
//             }}
//           />
//         )
//       },
//       columnHelper.accessor('CategoryName', {
//         header: 'Brand Name',
//         cell: ({ row }) => (
//           <div className='flex items-center gap-3'>
//             <img src={row.original.image} width={38} height={38} className='rounded-md bg-actionHover' />
//             <div className='flex flex-col'>
//               <Typography className='font-medium' color='text.primary'>
//                 {row.original.productName}
//               </Typography>
//               <Typography variant='body2'>{row.original.productBrand}</Typography>
//             </div>
//           </div>
//         )
//       }),
     
//       columnHelper.accessor('status', {
//         header: 'Status',
//         cell: ({ row }) => (
//           <Chip
//             label={productStatusObj[row.original.status].title}
//             variant='tonal'
//             color={productStatusObj[row.original.status].color}
//             size='small'
//           />
//         )
//       }),
//       columnHelper.accessor('CreatedDate', {
//         header: 'Created Date',
//         cell: ({ row }) => <Typography>{row.original.sku}</Typography>
//       }),
//       columnHelper.accessor('actions', {
//         header: 'Actions',
//         cell: ({ row }) => (
//           <div className='flex items-center'>
//             <IconButton size='small'>
//               {/* <i className='ri-edit-box-line text-[22px] text-textSecondary' /> */}
//             </IconButton>
//             <OptionMenu
//               iconButtonProps={{
//                 size: 'small',
//                 className:
//                   'border border-gray-300 rounded px-3 py-1 text-sm font-medium text-Secondary bg-gray-100 hover:bg-gray-100'
//               }}
//               iconClassName='text-Secondary text-[22px] border border-gray-300 rounded-none px-3 py-1 text-sm text-primary font-medium hover:bg-gray-100 transition-all'
//               icon={
//                 <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
//                   Action
//                   <i className='ri-arrow-down-s-line'></i> {/* using Remix Icon dropdown */}
//                 </span>
//               }
//               options={[
//                 {
//                   text: 'Edit',
//                   icon: 'ri-edit-line',
//                   menuItemProps: { onClick: () => setCategoryEditUserOpen(!categoryEditUserOpen) }
//                 },
//                 {
//                   text: 'View',
//                   icon: 'ri-eye-line ',
//                   menuItemProps: { onClick: () => setCategoryViewUserOpen(!categoryViewUserOpen) }
//                 },
//                 {
//                   text: 'Delete',
//                   icon: 'ri-delete-bin-7-line',
//                   menuItemProps: {
//                     onClick: () => setOpenConfirm(true)
//                   }
//                 }
               
//               ]}
//             />
//           </div>
//         ),
//         enableSorting: false
//       })
//     ],
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//     [data, filteredData]
//   )

//   const table = useReactTable({
//     data: filteredData,
//     columns,
//     filterFns: {
//       fuzzy: fuzzyFilter
//     },
//     state: {
//       rowSelection,
//       globalFilter
//     },
//     initialState: {
//       pagination: {
//         pageSize: 10
//       }
//     },
//     enableRowSelection: true, //enable row selection for all rows
//     // enableRowSelection: row => row.original.age > 18, // or enable row selection conditionally per row
//     globalFilterFn: fuzzyFilter,
//     onRowSelectionChange: setRowSelection,
//     getCoreRowModel: getCoreRowModel(),
//     onGlobalFilterChange: setGlobalFilter,
//     getFilteredRowModel: getFilteredRowModel(),
//     getSortedRowModel: getSortedRowModel(),
//     getPaginationRowModel: getPaginationRowModel(),
//     getFacetedRowModel: getFacetedRowModel(),
//     getFacetedUniqueValues: getFacetedUniqueValues(),
//     getFacetedMinMaxValues: getFacetedMinMaxValues()
//   })

//   return (
//     <>
//       <Card className='flex-flex-col'>
//         <div className='flex flex-col'>
//           <CardHeader title='Asset Brand' />
//           <BrandTableFilters setData={setFilteredData} productData={data} />
//           <Divider />
//         </div>
//         <div className=''>
//           <div className='flex justify-between flex-col items-start sm:flex-row sm:items-center gap-y-4 p-5'>
//             <DebouncedInput
//               value={globalFilter ?? ''}
//               onChange={value => setGlobalFilter(String(value))}
//               placeholder='Search Product'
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
//               {/* <Button
//                 variant='contained'
//                 component={Link}
//                 href={getLocalizedUrl('/apps/ecommerce/products/add', locale)}
//                 startIcon={<i className='ri-add-line' />}
//                 className='max-sm:is-full is-auto'
//               >
//                 Add Product
//               </Button> */}
//               <Button
//                 variant='contained'
//                 color='primary'
//                 className='max-sm:is-full'
//                 startIcon={<i className='ri-add-line' />}
//                 onClick={() => setCustomerUserOpen(!customerUserOpen)}
//               >
//                 Add Brand
//               </Button>
//             </div>
//           </div>
//           <div className='overflow-x-auto'>
//             <table className={tableStyles.table}>
//               <thead>
//                 {table.getHeaderGroups().map(headerGroup => (
//                   <tr key={headerGroup.id}>
//                     {headerGroup.headers.map(header => (
//                       <th key={header.id}>
//                         {header.isPlaceholder ? null : (
//                           <>
//                             <div
//                               className={classnames({
//                                 'flex items-center': header.column.getIsSorted(),
//                                 'cursor-pointer select-none': header.column.getCanSort()
//                               })}
//                               onClick={header.column.getToggleSortingHandler()}
//                             >
//                               {flexRender(header.column.columnDef.header, header.getContext())}
//                               {{
//                                 asc: <i className='ri-arrow-up-s-line text-xl' />,
//                                 desc: <i className='ri-arrow-down-s-line text-xl' />
//                               }[header.column.getIsSorted()] ?? null}
//                             </div>
//                           </>
//                         )}
//                       </th>
//                     ))}
//                   </tr>
//                 ))}
//               </thead>
//               {table.getFilteredRowModel().rows.length === 0 ? (
//                 <tbody>
//                   <tr>
//                     <td colSpan={table.getVisibleFlatColumns().length} className='text-center'>
//                       No data available
//                     </td>
//                   </tr>
//                 </tbody>
//               ) : (
//                 <tbody>
//                   {table
//                     .getRowModel()
//                     .rows.slice(0, table.getState().pagination.pageSize)
//                     .map(row => {
//                       return (
//                         <tr key={row.id} className={classnames({ selected: row.getIsSelected() })}>
//                           {row.getVisibleCells().map(cell => (
//                             <td key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>
//                           ))}
//                         </tr>
//                       )
//                     })}
//                 </tbody>
//               )}
//             </table>
//           </div>
//           <TablePagination
//             rowsPerPageOptions={[10, 25, 50]}
//             component='div'
//             className='border-bs'
//             count={table.getFilteredRowModel().rows.length}
//             rowsPerPage={table.getState().pagination.pageSize}
//             page={table.getState().pagination.pageIndex}
//             onPageChange={(_, page) => {
//               table.setPageIndex(page)
//             }}
//             onRowsPerPageChange={e => table.setPageSize(Number(e.target.value))}
//           />
//         </div>
//         <BrandAddDrawer
//           open={customerUserOpen}
//           handleClose={() => setCustomerUserOpen(!customerUserOpen)}
//           setData={setData}
//           customerData={data}
//         />
//         {/* edit */}
//         <BrandEditDrawer
//           open={categoryEditUserOpen}
//           handleClose={() => setCategoryEditUserOpen(!categoryEditUserOpen)}
//           setData={setData}
//           customerData={data}
//         />
//         {/* view */}
//         <BrandViewDrawer
//           open={categoryViewUserOpen}
//           handleClose={() => setCategoryViewUserOpen(!categoryViewUserOpen)}
//           setData={setData}
//           customerData={data}
//         />

       
//          {/* Delete Confirmation Dialog */}
//                 <Dialog open={openConfirm} onClose={() => setOpenConfirm(false)}>
//                   <DialogTitle>Confirm</DialogTitle>
//                   <DialogContent>Are you sure you want to delete?</DialogContent>
//                   <DialogActions>
//                     <Button onClick={() => setOpenConfirm(false)} color='inherit'>
//                       Cancel
//                     </Button>
//                     <Button onClick={handleDeleteConfirm} color='error' variant='contained'>
//                       Delete
//                     </Button>
//                   </DialogActions>
//                 </Dialog>
//       </Card>
//     </>
//   )
// }

// export default BrandListTable
// 'use client'

// // React Imports
// import { useEffect, useMemo, useState } from 'react'

// // Next Imports
// import Link from 'next/link'
// import { useParams } from 'next/navigation'

// // MUI Imports
// import Card from '@mui/material/Card'
// import CardHeader from '@mui/material/CardHeader'
// import Button from '@mui/material/Button'
// import Chip from '@mui/material/Chip'
// import Checkbox from '@mui/material/Checkbox'
// import Divider from '@mui/material/Divider'
// import IconButton from '@mui/material/IconButton'
// import Switch from '@mui/material/Switch'
// import TablePagination from '@mui/material/TablePagination'
// import TextField from '@mui/material/TextField'
// import Typography from '@mui/material/Typography'

// // Third-party Imports
// import classnames from 'classnames'
// import { rankItem } from '@tanstack/match-sorter-utils'
// import {
//   createColumnHelper,
//   flexRender,
//   getCoreRowModel,
//   useReactTable,
//   getFilteredRowModel,
//   getFacetedRowModel,
//   getFacetedUniqueValues,
//   getFacetedMinMaxValues,
//   getPaginationRowModel,
//   getSortedRowModel
// } from '@tanstack/react-table'

// // Component Imports
// //import TableFilters from './TableFilters'
// import { ButtonBase, Dialog, DialogActions, DialogContent, DialogTitle } from '@mui/material'

// import CustomAvatar from '@core/components/mui/Avatar'
// import OptionMenu from '@core/components/option-menu'

// // Util Imports
// import { getLocalizedUrl } from '@/utils/i18n'

// // Style Imports
// import tableStyles from '@core/styles/table.module.css'
// import AddCustomerDrawer from '../../views/apps/ecommerce/customers/list/AddCustomerDrawer'

// // import AssetViewCustomerDrawer from '../../views/apps/ecommerce/customers/list/AssetViewCustomerDrawer'


// import DepartmentAddDrawer from './DepartmentAddDrawer'
// import DepartmentEditDrawer from './DepartmentEditDrawer'
// import DepartmentViewDrawer from './DepartmentViewDrawer'
// import DepartmentTableFilter from './DepartmentTableFilter'

// const fuzzyFilter = (row, columnId, value, addMeta) => {
  
//   // Rank the item
//   const itemRank = rankItem(row.getValue(columnId), value)

//   // Store the itemRank info
//   addMeta({
//     itemRank
//   })

//   // Return if the item should be filtered in/out
//   return itemRank.passed
// }

// const DebouncedInput = ({ value: initialValue, onChange, debounce = 500, ...props }) => {
//   // States
//   const [value, setValue] = useState(initialValue)

//   useEffect(() => {
//     setValue(initialValue)
//   }, [initialValue])
//   useEffect(() => {
//     const timeout = setTimeout(() => {
//       onChange(value)
//     }, debounce)

//     return () => clearTimeout(timeout)
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [value])

//   return <TextField {...props} value={value} onChange={e => setValue(e.target.value)} size='small' />
// }

// const handleDeleteConfirm = () => {
//   setData(data?.filter(product => product.id !== row.original.id))
//   setOpenConfirm(false)
// }

// // Vars
// const productCategoryObj = {
//   Accessories: { icon: 'ri-headphone-line', color: 'error' },
//   'Home Decor': { icon: 'ri-home-6-line', color: 'info' },
//   Electronics: { icon: 'ri-computer-line', color: 'primary' },
//   Shoes: { icon: 'ri-footprint-line', color: 'success' },
//   Office: { icon: 'ri-briefcase-line', color: 'warning' },
//   Games: { icon: 'ri-gamepad-line', color: 'secondary' }
// }

// const productStatusObj = {
//   Scheduled: { title: 'Scheduled', color: 'warning' },
//   Published: { title: 'Publish', color: 'success' },
//   Inactive: { title: 'Inactive', color: 'error' }
// }

// // Column Definitions
// const columnHelper = createColumnHelper()

// const DepartmentListTable = ({ productData }) => {
//   const [openConfirm, setOpenConfirm] = useState(false)

//   const [customerUserOpen, setCustomerUserOpen] = useState(false)
//   const [categoryEditUserOpen, setCategoryEditUserOpen] = useState(false)
//   const [categoryViewUserOpen, setCategoryViewUserOpen] = useState(false)
//   const [rowSelection, setRowSelection] = useState({})
//   const [data, setData] = useState(...[productData])
//   const [filteredData, setFilteredData] = useState(data)
//   const [globalFilter, setGlobalFilter] = useState('')

//   // Hooks
//   const { lang: locale } = useParams()

//   const columns = useMemo(
//     () => [
//       {
//         id: 'select',
//         header: ({ table }) => (
//           <Checkbox
//             {...{
//               checked: table.getIsAllRowsSelected(),
//               indeterminate: table.getIsSomeRowsSelected(),
//               onChange: table.getToggleAllRowsSelectedHandler()
//             }}
//           />
//         ),
//         cell: ({ row }) => (
//           <Checkbox
//             {...{
//               checked: row.getIsSelected(),
//               disabled: !row.getCanSelect(),
//               indeterminate: row.getIsSomeSelected(),
//               onChange: row.getToggleSelectedHandler()
//             }}
//           />
//         )
//       },
//       columnHelper.accessor('CategoryName', {
//         header: 'Department Name',
//         cell: ({ row }) => (
//           <div className='flex items-center gap-3'>
//             <img src={row.original.image} width={38} height={38} className='rounded-md bg-actionHover' />
//             <div className='flex flex-col'>
//               <Typography className='font-medium' color='text.primary'>
//                 {row.original.productName}
//               </Typography>
//               <Typography variant='body2'>{row.original.productBrand}</Typography>
//             </div>
//           </div>
//         )
//       }),
    
//       //   header: 'Parent Category',
//       //   cell: ({ row }) => (
//       //     <div className='flex items-center gap-3'>
//       //       <CustomAvatar skin='light' color={productCategoryObj[row.original.category].color} size={30}>
//       //         <i className={classnames(productCategoryObj[row.original.category].icon, 'text-lg')} />
//       //       </CustomAvatar>
//       //       <Typography color='text.primary'>{row.original.category}</Typography>
//       //     </div>
//       //   )
//       // }),
//       columnHelper.accessor('status', {
//         header: 'Status',
//         cell: ({ row }) => (
//           <Chip
//             label={productStatusObj[row.original.status].title}
//             variant='tonal'
//             color={productStatusObj[row.original.status].color}
//             size='small'
//           />
//         )
//       }),
//       columnHelper.accessor('CreatedDate', {
//         header: 'Created Date',
//         cell: ({ row }) => <Typography>{row.original.sku}</Typography>
//       }),
//       columnHelper.accessor('actions', {
//         header: 'Actions',
//         cell: ({ row }) => (
//           <div className='flex items-center'>
//             <IconButton size='small'>
//               {/* <i className='ri-edit-box-line text-[22px] text-textSecondary' /> */}
//             </IconButton>
//             <OptionMenu
//               iconButtonProps={{
//                 size: 'small',
//                 className:
//                   'border border-gray-300 rounded px-3 py-1 text-sm font-medium text-Secondary bg-gray-100 hover:bg-gray-100'
//               }}
//               iconClassName='text-Secondary text-[22px] border border-gray-300 rounded-none px-3 py-1 text-sm text-primary font-medium hover:bg-gray-100 transition-all'
//               icon={
//                 <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
//                   Action
//                   <i className='ri-arrow-down-s-line'></i> {/* using Remix Icon dropdown */}
//                 </span>
//               }
//               options={[
//                 {
//                   text: 'Edit',
//                   icon: 'ri-edit-line',
//                   menuItemProps: { onClick: () => setCategoryEditUserOpen(!categoryEditUserOpen) }
//                 },
//                 {
//                   text: 'View',
//                   icon: 'ri-eye-line ',
//                   menuItemProps: { onClick: () => setCategoryViewUserOpen(!categoryViewUserOpen) }
//                 },
//                 {
//                   text: 'Delete',
//                   icon: 'ri-delete-bin-7-line',
//                   menuItemProps: {
//                     onClick: () => setOpenConfirm(true)
//                   }
//                 }
              
//               ]}
//             />
//           </div>
//         ),
//         enableSorting: false
//       })
//     ],
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//     [data, filteredData]
//   )

//   const table = useReactTable({
//     data: filteredData,
//     columns,
//     filterFns: {
//       fuzzy: fuzzyFilter
//     },
//     state: {
//       rowSelection,
//       globalFilter
//     },
//     initialState: {
//       pagination: {
//         pageSize: 10
//       }
//     },
//     enableRowSelection: true, //enable row selection for all rows
//     // enableRowSelection: row => row.original.age > 18, // or enable row selection conditionally per row
//     globalFilterFn: fuzzyFilter,
//     onRowSelectionChange: setRowSelection,
//     getCoreRowModel: getCoreRowModel(),
//     onGlobalFilterChange: setGlobalFilter,
//     getFilteredRowModel: getFilteredRowModel(),
//     getSortedRowModel: getSortedRowModel(),
//     getPaginationRowModel: getPaginationRowModel(),
//     getFacetedRowModel: getFacetedRowModel(),
//     getFacetedUniqueValues: getFacetedUniqueValues(),
//     getFacetedMinMaxValues: getFacetedMinMaxValues()
//   })

//   return (
//     <>
//       <Card className='flex-flex-col'>
//         <div className='flex flex-col'>
//           <CardHeader title='Asset Department' />
//           <DepartmentTableFilter setData={setFilteredData} productData={data} />
//           <Divider />
//         </div>
//         <div className=''>
//           <div className='flex justify-between flex-col items-start sm:flex-row sm:items-center gap-y-4 p-5'>
//             <DebouncedInput
//               value={globalFilter ?? ''}
//               onChange={value => setGlobalFilter(String(value))}
//               placeholder='Search Product'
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
//               {/* <Button
//                 variant='contained'
//                 component={Link}
//                 href={getLocalizedUrl('/apps/ecommerce/products/add', locale)}
//                 startIcon={<i className='ri-add-line' />}
//                 className='max-sm:is-full is-auto'
//               >
//                 Add Product
//               </Button> */}
//               <Button
//                 variant='contained'
//                 color='primary'
//                 className='max-sm:is-full'
//                 startIcon={<i className='ri-add-line' />}
//                 onClick={() => setCustomerUserOpen(!customerUserOpen)}
//               >
//                 Add Department
//               </Button>
//             </div>
//           </div>
//           <div className='overflow-x-auto'>
//             <table className={tableStyles.table}>
//               <thead>
//                 {table.getHeaderGroups().map(headerGroup => (
//                   <tr key={headerGroup.id}>
//                     {headerGroup.headers.map(header => (
//                       <th key={header.id}>
//                         {header.isPlaceholder ? null : (
//                           <>
//                             <div
//                               className={classnames({
//                                 'flex items-center': header.column.getIsSorted(),
//                                 'cursor-pointer select-none': header.column.getCanSort()
//                               })}
//                               onClick={header.column.getToggleSortingHandler()}
//                             >
//                               {flexRender(header.column.columnDef.header, header.getContext())}
//                               {{
//                                 asc: <i className='ri-arrow-up-s-line text-xl' />,
//                                 desc: <i className='ri-arrow-down-s-line text-xl' />
//                               }[header.column.getIsSorted()] ?? null}
//                             </div>
//                           </>
//                         )}
//                       </th>
//                     ))}
//                   </tr>
//                 ))}
//               </thead>
//               {table.getFilteredRowModel().rows.length === 0 ? (
//                 <tbody>
//                   <tr>
//                     <td colSpan={table.getVisibleFlatColumns().length} className='text-center'>
//                       No data available
//                     </td>
//                   </tr>
//                 </tbody>
//               ) : (
//                 <tbody>
//                   {table
//                     .getRowModel()
//                     .rows.slice(0, table.getState().pagination.pageSize)
//                     .map(row => {
//                       return (
//                         <tr key={row.id} className={classnames({ selected: row.getIsSelected() })}>
//                           {row.getVisibleCells().map(cell => (
//                             <td key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>
//                           ))}
//                         </tr>
//                       )
//                     })}
//                 </tbody>
//               )}
//             </table>
//           </div>
//           <TablePagination
//             rowsPerPageOptions={[10, 25, 50]}
//             component='div'
//             className='border-bs'
//             count={table.getFilteredRowModel().rows.length}
//             rowsPerPage={table.getState().pagination.pageSize}
//             page={table.getState().pagination.pageIndex}
//             onPageChange={(_, page) => {
//               table.setPageIndex(page)
//             }}
//             onRowsPerPageChange={e => table.setPageSize(Number(e.target.value))}
//           />
//         </div>
//         <DepartmentAddDrawer
//           open={customerUserOpen}
//           handleClose={() => setCustomerUserOpen(!customerUserOpen)}
//           setData={setData}
//           customerData={data}
//         />
//         {/* edit */}
//         <DepartmentEditDrawer
//           open={categoryEditUserOpen}
//           handleClose={() => setCategoryEditUserOpen(!categoryEditUserOpen)}
//           setData={setData}
//           customerData={data}
//         />
//         {/* view */}
//         <DepartmentViewDrawer
//           open={categoryViewUserOpen}
//           handleClose={() => setCategoryViewUserOpen(!categoryViewUserOpen)}
//           setData={setData}
//           customerData={data}
//         />

//         {/* Delete Confirmation Dialog */}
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

// export default DepartmentListTable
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
// import BrandTableFilters from './BrandTableFilters'
// import BrandAddDrawer from './BrandAdDrawer'
// import BrandEditDrawer from './BrandEditDrawer'
// import BrandViewDrawer from './BrandViewDrawer'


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

// const BrandListTable = () => {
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
//   {
//         headerName: 'BRAND NAME',
//         field: 'productName',
//         width: 300,
//         filter: 'agTextColumnFilter',
//         filterParams: {
//           filterOptions: ['contains', 'startsWith', 'endsWith'],
//           suppressAndOrCondition: true
//         },
//         cellRenderer: params => (
//           <div className='flex items-center gap-3'>
//             <img src={params.data.image} width={38} height={38} className='rounded-md bg-actionHover' />
//             <div className='flex flex-col'>
//               <Typography className='font-medium' color='text.primary'>
//                 {params.data.productName}
//               </Typography>
//               <Typography variant='body2'>{params.data.productBrand}</Typography>
//             </div>
//           </div>
//         ),
//         headerClass: 'header-spacing'
//       },
    
//       {
//         headerName: 'STATUS',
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
//         headerName: 'CREATED DATE',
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
//           <CardHeader title='Asset Brand' />
//         <BrandTableFilters setData={setFilteredData} productData={data} />
//           <Divider />
//         </div>
//         <div>
//           <div className='flex justify-between flex-col items-start sm:flex-row sm:items-center gap-y-4 p-5'>
//             <DebouncedInput
//               value={globalFilter}
//               onChange={handleFilterChange}
//               placeholder='Search Brand'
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
//                 Add Brand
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

//          <BrandAddDrawer
//           open={customerUserOpen}
//           handleClose={() => setCustomerUserOpen(!customerUserOpen)}
//           setData={setData}
//           customerData={data}
//         />
//      <BrandEditDrawer 
//           open={categoryEditUserOpen}
//           handleClose={() => setCategoryEditUserOpen(false)}
//           setData={setData}
//           customerData={data}
//         />
//         <BrandViewDrawer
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

// export default BrandListTable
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

import BrandViewDrawer from './BrandViewDrawer'
import BrandEditDrawer from './BrandEditDrawer'
import BrandAddDrawer from './BrandAdDrawer'
import BrandTableFilters from './BrandTableFilters'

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

const BrandListTable = () => {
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
        width: 60,
        maxWidth: 60,
        headerClass: 'header-spacing'
      },
      {
        headerName: 'Brand name',
        field: 'productName',
        width: 250,
        filter: 'agTextColumnFilter',
        filterParams: {
          filterOptions: ['contains', 'startsWith', 'endsWith'],
          suppressAndOrCondition: true
        },
        cellRenderer: params => (
          <div className='flex items-center gap-3'>
            <img src={params.data.image} width={38} height={38} className='rounded-md bg-actionHover' />
            <div className='flex flex-col'>
              <Typography className='font-medium' color='text.primary'>
                {params.data.productName}
              </Typography>
              <Typography variant='body2'>{params.data.productBrand}</Typography>
            </div>
          </div>
        ),
        headerClass: 'header-spacing'
      },
   
      {
        headerName: 'Status',
        field: 'status',
        width: 200,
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
        width: 200,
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
        width: 200,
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
          <CardHeader title='Asset Brand' />
          <BrandTableFilters setData={setFilteredData} productData={data} />
          <Divider />
        </div>

        <div>
          <div className='flex justify-between flex-col items-start sm:flex-row sm:items-center gap-y-4 p-5'>
            <DebouncedInput
              value={globalFilter}
              onChange={handleFilterChange}
              placeholder='Search location'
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
                Add Brand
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

        <BrandAddDrawer
          open={customerUserOpen}
          handleClose={() => setCustomerUserOpen(!customerUserOpen)}
          setData={setData}
          customerData={data}
        />
        <BrandEditDrawer
          open={categoryEditUserOpen}
          handleClose={() => setCategoryEditUserOpen(false)}
          setData={setData}
          customerData={data}
        />
        <BrandViewDrawer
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

export default BrandListTable

