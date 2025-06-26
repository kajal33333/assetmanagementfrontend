// // 'use client'

// // // React Imports
// // import { useEffect, useMemo, useState } from 'react'

// // // Next Imports
// // import Link from 'next/link'
// // import { useParams } from 'next/navigation'

// // // MUI Imports
// // import Card from '@mui/material/Card'
// // import CardHeader from '@mui/material/CardHeader'
// // import Button from '@mui/material/Button'
// // import Chip from '@mui/material/Chip'
// // import Checkbox from '@mui/material/Checkbox'
// // import Divider from '@mui/material/Divider'
// // import IconButton from '@mui/material/IconButton'
// // import Switch from '@mui/material/Switch'
// // import TablePagination from '@mui/material/TablePagination'
// // import TextField from '@mui/material/TextField'
// // import Typography from '@mui/material/Typography'

// // // Third-party Imports
// // import classnames from 'classnames'
// // import { rankItem } from '@tanstack/match-sorter-utils'
// // import {
// //   createColumnHelper,
// //   flexRender,
// //   getCoreRowModel,
// //   useReactTable,
// //   getFilteredRowModel,
// //   getFacetedRowModel,
// //   getFacetedUniqueValues,
// //   getFacetedMinMaxValues,
// //   getPaginationRowModel,
// //   getSortedRowModel
// // } from '@tanstack/react-table'

// // // Component Imports
// // import { ButtonBase, Dialog, DialogActions, DialogContent, DialogTitle } from '@mui/material'

// // import TableFilters from '../../views/apps/ecommerce/products/list/TableFilters'
// // import CustomAvatar from '@core/components/mui/Avatar'
// // import OptionMenu from '@core/components/option-menu'

// // // Util Imports
// // import { getLocalizedUrl } from '@/utils/i18n'

// // // Style Imports
// // import tableStyles from '@core/styles/table.module.css'
// // import AddCustomerDrawer from '../../views/apps/ecommerce/customers/list/AddCustomerDrawer'
// // import AssetTableFilters from '../../views/apps/ecommerce/products/list/AssetTableFilters'
// // import AssetAddCustomerDrawer from '../../views/apps/ecommerce/customers/list/AssetAddCustomerDrawer'
// // import AssetEditCustomerDrawer from '../../views/apps/ecommerce/customers/list/AssetEditCustomerDrawer'
// // import AssetViewCustomerDrawer from '../../views/apps/ecommerce/customers/list/AssetViewCustomerDrawer'
// // import LocationViewDrawer from '../asset-location/LocationViewDrawer'
// // import LocationFilter from '../asset-location/LocationFilter'
// // import LocationEditDrawer from '../asset-location/LocationEditDrawer'
// // import AssetAddLocationDrawer from '../asset-location/AssetAddLocationDrawer'
// // import TaxFilter from './TaxFilter'
// // import TaxViewDrawer from './TaxViewDrawer'
// // import TaxEditDrawer from './TaxEditDrawer'
// // import AssetAddTaxDrawer from './AssetAddTaxDrawer'

// // const fuzzyFilter = (row, columnId, value, addMeta) => {
// //   // Rank the item
// //   const itemRank = rankItem(row.getValue(columnId), value)

// //   // Store the itemRank info
// //   addMeta({
// //     itemRank
// //   })

// //   // Return if the item should be filtered in/out
// //   return itemRank.passed
// // }

// // const DebouncedInput = ({ value: initialValue, onChange, debounce = 500, ...props }) => {
// //   // States
// //   const [value, setValue] = useState(initialValue)

// //   useEffect(() => {
// //     setValue(initialValue)
// //   }, [initialValue])
// //   useEffect(() => {
// //     const timeout = setTimeout(() => {
// //       onChange(value)
// //     }, debounce)

// //     return () => clearTimeout(timeout)
// //     // eslint-disable-next-line react-hooks/exhaustive-deps
// //   }, [value])

// //   return <TextField {...props} value={value} onChange={e => setValue(e.target.value)} size='small' />
// // }

// // const handleDeleteConfirm = () => {
// //   setData(data?.filter(product => product.id !== row.original.id))
// //   setOpenConfirm(false)
// // }

// // // Vars
// // const productCategoryObj = {
// //   Accessories: { icon: 'ri-headphone-line', color: 'error' },
// //   'Home Decor': { icon: 'ri-home-6-line', color: 'info' },
// //   Electronics: { icon: 'ri-computer-line', color: 'primary' },
// //   Shoes: { icon: 'ri-footprint-line', color: 'success' },
// //   Office: { icon: 'ri-briefcase-line', color: 'warning' },
// //   Games: { icon: 'ri-gamepad-line', color: 'secondary' }
// // }

// // const productStatusObj = {
// //   Scheduled: { title: 'Scheduled', color: 'warning' },
// //   Published: { title: 'Publish', color: 'success' },
// //   Inactive: { title: 'Inactive', color: 'error' }
// // }

// // // Column Definitions
// // const columnHelper = createColumnHelper()

// // const TaxListTable = ({ productData }) => {
// //   const [openConfirm, setOpenConfirm] = useState(false)

// //   // States
// //   const [customerUserOpen, setCustomerUserOpen] = useState(false)
// //   const [categoryEditUserOpen, setCategoryEditUserOpen] = useState(false)
// //   const [categoryViewUserOpen, setCategoryViewUserOpen] = useState(false)
// //   const [rowSelection, setRowSelection] = useState({})
// //   const [data, setData] = useState(...[productData])
// //   const [filteredData, setFilteredData] = useState(data)
// //   const [globalFilter, setGlobalFilter] = useState('')

// //   // Hooks
// //   const { lang: locale } = useParams()

// //   const columns = useMemo(
// //     () => [
// //       {
// //         id: 'select',
// //         header: ({ table }) => (
// //           <Checkbox
// //             {...{
// //               checked: table.getIsAllRowsSelected(),
// //               indeterminate: table.getIsSomeRowsSelected(),
// //               onChange: table.getToggleAllRowsSelectedHandler()
// //             }}
// //           />
// //         ),
// //         cell: ({ row }) => (
// //           <Checkbox
// //             {...{
// //               checked: row.getIsSelected(),
// //               disabled: !row.getCanSelect(),
// //               indeterminate: row.getIsSomeSelected(),
// //               onChange: row.getToggleSelectedHandler()
// //             }}
// //           />
// //         )
// //       },
// //       columnHelper.accessor('Taxcode', {
// //         header: 'Tax_Code',
// //         cell: ({ row }) => (
// //           <div className='flex items-center gap-3'>
// //             <img src={row.original.image} width={38} height={38} className='rounded-md bg-actionHover' />
// //             <div className='flex flex-col'>
// //               <Typography className='font-medium' color='text.primary'>
// //                 {row.original.productName}
// //               </Typography>
// //               <Typography variant='body2'>{row.original.productBrand}</Typography>
// //             </div>
// //           </div>
// //         )
// //       }),
// //       columnHelper.accessor('taxtype', {
// //         header: 'Tax_Type',
// //         cell: ({ row }) => (
// //           <div className='flex items-center gap-3'>
// //             <CustomAvatar skin='light' color={productCategoryObj[row.original.category].color} size={30}>
// //               <i className={classnames(productCategoryObj[row.original.category].icon, 'text-lg')} />
// //             </CustomAvatar>
// //             <Typography color='text.primary'>{row.original.category}</Typography>
// //           </div>
// //         )
// //       }),
// //       columnHelper.accessor('taxpercentage', {
// //         header: 'Tax_Percentage',
// //         cell: ({ row }) => (
// //           <div className='flex items-center gap-3'>
// //             <CustomAvatar skin='light' color={productCategoryObj[row.original.category].color} size={30}>
// //               <i className={classnames(productCategoryObj[row.original.category].icon, 'text-lg')} />
// //             </CustomAvatar>
// //             <Typography color='text.primary'>{row.original.category}</Typography>
// //           </div>
// //         )
// //       }),
// //       columnHelper.accessor('description', {
// //         header: 'Description',
// //         cell: ({ row }) => (
// //           <div className='flex items-center gap-3'>
// //             <CustomAvatar skin='light' color={productCategoryObj[row.original.category].color} size={30}>
// //               <i className={classnames(productCategoryObj[row.original.category].icon, 'text-lg')} />
// //             </CustomAvatar>
// //             <Typography color='text.primary'>{row.original.category}</Typography>
// //           </div>
// //         )
// //       }),
// //       columnHelper.accessor('gsttype', {
// //         header: 'GST_Type',
// //         cell: ({ row }) => (
// //           <div className='flex items-center gap-3'>
// //             <CustomAvatar skin='light' color={productCategoryObj[row.original.category].color} size={30}>
// //               <i className={classnames(productCategoryObj[row.original.category].icon, 'text-lg')} />
// //             </CustomAvatar>
// //             <Typography color='text.primary'>{row.original.category}</Typography>
// //           </div>
// //         )
// //       }),
// //       columnHelper.accessor('stratetype', {
// //         header: 'Strate_Type',
// //         cell: ({ row }) => (
// //           <div className='flex items-center gap-3'>
// //             <CustomAvatar skin='light' color={productCategoryObj[row.original.category].color} size={30}>
// //               <i className={classnames(productCategoryObj[row.original.category].icon, 'text-lg')} />
// //             </CustomAvatar>
// //             <Typography color='text.primary'>{row.original.category}</Typography>
// //           </div>
// //         )
// //       }),
// //       columnHelper.accessor('status', {
// //         header: 'Status',
// //         cell: ({ row }) => (
// //           <Chip
// //             label={productStatusObj[row.original.status].title}
// //             variant='tonal'
// //             color={productStatusObj[row.original.status].color}
// //             size='small'
// //           />
// //         )
// //       }),
// //       columnHelper.accessor('CreatedDate', {
// //         header: 'Created Date',
// //         cell: ({ row }) => <Typography>{row.original.sku}</Typography>
// //       }),
// //       columnHelper.accessor('actions', {
// //         header: 'Actions',
// //         cell: ({ row }) => (
// //           <div className='flex items-center'>
// //             <IconButton size='small'>
// //               {/* <i className='ri-edit-box-line text-[22px] text-textSecondary' /> */}
// //             </IconButton>
// //             <OptionMenu
// //               iconButtonProps={{
// //                 size: 'small',
// //                 className:
// //                   'border border-gray-300 rounded px-3 py-1 text-sm font-medium text-Secondary bg-gray-100 hover:bg-gray-100'
// //               }}
// //               iconClassName='text-Secondary text-[22px] border border-gray-300 rounded-none px-3 py-1 text-sm text-primary font-medium hover:bg-gray-100 transition-all'
// //               icon={
// //                 <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
// //                   Action
// //                   <i className='ri-arrow-down-s-line'></i> {/* using Remix Icon dropdown */}
// //                 </span>
// //               }
// //               options={[
// //                 {
// //                   text: 'Edit',
// //                   icon: 'ri-edit-line',
// //                   menuItemProps: { onClick: () => setCategoryEditUserOpen(!categoryEditUserOpen) }
// //                 },
// //                 {
// //                   text: 'View',
// //                   icon: 'ri-eye-line ',
// //                   menuItemProps: { onClick: () => setCategoryViewUserOpen(!categoryViewUserOpen) }
// //                 },
// //                 {
// //                   text: 'Delete',
// //                   icon: 'ri-delete-bin-7-line',
// //                   menuItemProps: {
// //                     onClick: () => setOpenConfirm(true)
// //                   }
// //                 }

// //                 // { text: 'Duplicate', icon: 'ri-stack-line' }
// //               ]}
// //             />
// //           </div>
// //         ),
// //         enableSorting: false
// //       })
// //     ],
// //     // eslint-disable-next-line react-hooks/exhaustive-deps
// //     [data, filteredData]
// //   )

// //   const table = useReactTable({
// //     data: filteredData,
// //     columns,
// //     filterFns: {
// //       fuzzy: fuzzyFilter
// //     },
// //     state: {
// //       rowSelection,
// //       globalFilter
// //     },
// //     initialState: {
// //       pagination: {
// //         pageSize: 10
// //       }
// //     },
// //     enableRowSelection: true, //enable row selection for all rows
// //     // enableRowSelection: row => row.original.age > 18, // or enable row selection conditionally per row
// //     globalFilterFn: fuzzyFilter,
// //     onRowSelectionChange: setRowSelection,
// //     getCoreRowModel: getCoreRowModel(),
// //     onGlobalFilterChange: setGlobalFilter,
// //     getFilteredRowModel: getFilteredRowModel(),
// //     getSortedRowModel: getSortedRowModel(),
// //     getPaginationRowModel: getPaginationRowModel(),
// //     getFacetedRowModel: getFacetedRowModel(),
// //     getFacetedUniqueValues: getFacetedUniqueValues(),
// //     getFacetedMinMaxValues: getFacetedMinMaxValues()
// //   })

// //   return (
// //     <>
// //       <Card className='flex-flex-col'>
// //         <div className='flex flex-col'>
// //           <CardHeader title='Tax Master' />
// //           <TaxFilter setData={setFilteredData} productData={data} />
// //           <Divider />
// //         </div>
// //         <div className=''>
// //           <div className='flex justify-between flex-col items-start sm:flex-row sm:items-center gap-y-4 p-5'>
// //             <DebouncedInput
// //               value={globalFilter ?? ''}
// //               onChange={value => setGlobalFilter(String(value))}
// //               placeholder='Search Product'
// //               className='max-sm:is-full'
// //             />
// //             <div className='flex items-center max-sm:flex-col gap-4 max-sm:is-full is-auto'>
// //               <Button
// //                 color='secondary'
// //                 variant='outlined'
// //                 className='max-sm:is-full is-auto'
// //                 startIcon={<i className='ri-upload-2-line' />}
// //               >
// //                 Export
// //               </Button>
// //               {/* <Button
// //                 variant='contained'
// //                 component={Link}
// //                 href={getLocalizedUrl('/apps/ecommerce/products/add', locale)}
// //                 startIcon={<i className='ri-add-line' />}
// //                 className='max-sm:is-full is-auto'
// //               >
// //                 Add Product
// //               </Button> */}
// //               <Button
// //                 variant='contained'
// //                 color='primary'
// //                 className='max-sm:is-full'
// //                 startIcon={<i className='ri-add-line' />}
// //                 onClick={() => setCustomerUserOpen(!customerUserOpen)}
// //               >
// //                 Add Tax
// //               </Button>
// //             </div>
// //           </div>
// //           <div className='overflow-x-auto'>
// //             <table className={tableStyles.table}>
// //               <thead>
// //                 {table.getHeaderGroups().map(headerGroup => (
// //                   <tr key={headerGroup.id}>
// //                     {headerGroup.headers.map(header => (
// //                       <th key={header.id}>
// //                         {header.isPlaceholder ? null : (
// //                           <>
// //                             <div
// //                               className={classnames({
// //                                 'flex items-center': header.column.getIsSorted(),
// //                                 'cursor-pointer select-none': header.column.getCanSort()
// //                               })}
// //                               onClick={header.column.getToggleSortingHandler()}
// //                             >
// //                               {flexRender(header.column.columnDef.header, header.getContext())}
// //                               {{
// //                                 asc: <i className='ri-arrow-up-s-line text-xl' />,
// //                                 desc: <i className='ri-arrow-down-s-line text-xl' />
// //                               }[header.column.getIsSorted()] ?? null}
// //                             </div>
// //                           </>
// //                         )}
// //                       </th>
// //                     ))}
// //                   </tr>
// //                 ))}
// //               </thead>
// //               {table.getFilteredRowModel().rows.length === 0 ? (
// //                 <tbody>
// //                   <tr>
// //                     <td colSpan={table.getVisibleFlatColumns().length} className='text-center'>
// //                       No data available
// //                     </td>
// //                   </tr>
// //                 </tbody>
// //               ) : (
// //                 <tbody>
// //                   {table
// //                     .getRowModel()
// //                     .rows.slice(0, table.getState().pagination.pageSize)
// //                     .map(row => {
// //                       return (
// //                         <tr key={row.id} className={classnames({ selected: row.getIsSelected() })}>
// //                           {row.getVisibleCells().map(cell => (
// //                             <td key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>
// //                           ))}
// //                         </tr>
// //                       )
// //                     })}
// //                 </tbody>
// //               )}
// //             </table>
// //           </div>
// //           <TablePagination
// //             rowsPerPageOptions={[10, 25, 50]}
// //             component='div'
// //             className='border-bs'
// //             count={table.getFilteredRowModel().rows.length}
// //             rowsPerPage={table.getState().pagination.pageSize}
// //             page={table.getState().pagination.pageIndex}
// //             onPageChange={(_, page) => {
// //               table.setPageIndex(page)
// //             }}
// //             onRowsPerPageChange={e => table.setPageSize(Number(e.target.value))}
// //           />
// //         </div>
// //         <AssetAddTaxDrawer
// //           open={customerUserOpen}
// //           handleClose={() => setCustomerUserOpen(!customerUserOpen)}
// //           setData={setData}
// //           customerData={data}
// //         />
// //         {/* edit */}
// //         <TaxEditDrawer
// //           open={categoryEditUserOpen}
// //           handleClose={() => setCategoryEditUserOpen(!categoryEditUserOpen)}
// //           setData={setData}
// //           customerData={data}
// //         />
// //         {/* view */}
// //         <TaxViewDrawer
// //           open={categoryViewUserOpen}
// //           handleClose={() => setCategoryViewUserOpen(!categoryViewUserOpen)}
// //           setData={setData}
// //           customerData={data}
// //         />

// //         {/* Delete Confirmation Dialog */}
// //         <Dialog open={openConfirm} onClose={() => setOpenConfirm(false)}>
// //           <DialogTitle>Confirm</DialogTitle>
// //           <DialogContent>Are you sure you want to delete?</DialogContent>
// //           <DialogActions>
// //             <Button onClick={() => setOpenConfirm(false)} color='inherit'>
// //               Cancel
// //             </Button>
// //             <Button onClick={handleDeleteConfirm} color='error' variant='contained'>
// //               Delete
// //             </Button>
// //           </DialogActions>
// //         </Dialog>
// //       </Card>
// //     </>
// //   )
// // }

// // export default TaxListTable
// // export default ProductListTable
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

// import TaxViewDrawer from './TaxViewDrawer'
// import TaxEditDrawer from './TaxEditDrawer'
// import AssetAddTaxDrawer from './AssetAddTaxDrawer'
// import TaxFilter from './TaxFilter'

// // Register AG Grid Community Modules
// ModuleRegistry.registerModules([AllCommunityModule])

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
//   },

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

// const TaxListTable = () => {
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
//         width: 60,
//         maxWidth: 60,
//         headerClass: 'header-spacing'
//       },
//       {
//         headerName: 'Tax code ',
//         field: 'productName',
//         width: 250,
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
//         headerName: 'Tax type',
//         field: 'category',
//         width: 200,
//         filter: 'agSetColumnFilter',
//         filterParams: {
//           values: Object.keys(productCategoryObj),
//           suppressSelectAll: true
//         },
//         cellRenderer: params => (
//           <div className='flex items-center gap-3'>
//             <CustomAvatar skin='light' color={productCategoryObj[params.data.category]?.color} size={30}>
//               <i className={productCategoryObj[params.data.category]?.icon} />
//             </CustomAvatar>
//             <Typography color='text.primary'>{params.data.category}</Typography>
//           </div>
//         ),
//         headerClass: 'header-spacing'
//       },
//         {
//         headerName: 'Tax percenatge ',
//         field: 'productName',
//         width: 250,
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
//         {
//         headerName: 'Description',
//         field: 'productName',
//         width: 250,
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
//         {
//         headerName: 'Gst type',
//         field: 'productName',
//         width: 250,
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
//         {
//         headerName: 'Strate type',
//         field: 'productName',
//         width: 250,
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
//         headerName: 'Status',
//         field: 'status',
//         width: 200,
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
//         width: 200,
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
//         width: 200,
//         sortable: false,
//         filter: false,
//         cellRenderer: params => (
//           <div className='flex items-center gap-1 h-full'>
//             <IconButton
//               size='small'
//               onClick={() => setCategoryEditUserOpen(true)}
//               className='hover:bg-blue-50'
//             >
//               <i className='ri-edit-line text-lg text-blue-500 hover:text-blue-600' />
//             </IconButton>
//             <IconButton
//               size='small'
//               onClick={() => setCategoryViewUserOpen(true)}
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
//           <CardHeader title='Asset Tax' />
//           <TaxFilter setData={setFilteredData} productData={data} />
//           <Divider />
//         </div>

//         <div>
//           <div className='flex justify-between flex-col items-start sm:flex-row sm:items-center gap-y-4 p-5'>
//             <DebouncedInput
//               value={globalFilter}
//               onChange={handleFilterChange}
//               placeholder='Search category'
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
//                 Add Tax
//               </Button>
//             </div>
//           </div>

//           <div className='px-6'>
//             <div className='ag-theme-alpine w-full'>
//               <AgGridReact
//                 rowData={filteredData}
//                 columnDefs={columnDefs}
//                 pagination={true}
//                 paginationPageSize={10}
//                 getRowHeight={() => 50}
//                 headerHeight={50}
//                 rowSelection='multiple'
//                 domLayout='autoHeight'
//                 defaultColDef={{
//                   cellStyle: { padding: '0 10px' },
//                   filter: true
//                 }}
//                 floatingFilter={true}
//               />
//             </div>
//           </div>
//         </div>

//        <AssetAddTaxDrawer
//           open={customerUserOpen}
//           handleClose={() => setCustomerUserOpen(!customerUserOpen)}
//           setData={setData}
//           customerData={data}
//         />
//         <TaxEditDrawer
//           open={categoryEditUserOpen}
//           handleClose={() => setCategoryEditUserOpen(false)}
//           setData={setData}
//           customerData={data}
//         />
//         <TaxViewDrawer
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

// export default TaxListTable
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
import CircularProgress from '@mui/material/CircularProgress'

// Third-party Imports
import { AgGridReact } from 'ag-grid-react'
import 'ag-grid-community/styles/ag-grid.css'
import 'ag-grid-community/styles/ag-theme-alpine.css'
import { ModuleRegistry, AllCommunityModule } from 'ag-grid-community'
import { Trash2 } from 'lucide-react'
import { toast } from 'react-toastify'
import axiosInstance from '@/utils/axiosinstance'

// Component Imports
import CustomAvatar from '@core/components/mui/Avatar'
import TaxFilter from './TaxFilter'
import TaxViewDrawer from './TaxViewDrawer'
import TaxEditDrawer from './TaxEditDrawer'
import AssetAddTaxDrawer from './AssetAddTaxDrawer'

// Register AG Grid Community Modules
ModuleRegistry.registerModules([AllCommunityModule])

const taxTypeObj = {
  GST: { icon: 'ri-percent-line', color: 'info' },
  VAT: { icon: 'ri-percent-line', color: 'warning' }
}

const productStatusObj = {
  true: { title: 'Active', color: 'success' },
  false: { title: 'Inactive', color: 'error' }
}
const formatDate = isoString => {
  if (!isoString) return ''
  const date = new Date(isoString)
  const day = String(date.getDate()).padStart(2, '0')
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const year = date.getFullYear()
  return `${day}-${month}-${year}`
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

const TaxListTable = () => {
  const [data, setData] = useState([])
  const [filteredData, setFilteredData] = useState([])
  const [globalFilter, setGlobalFilter] = useState('')
  const [customerUserOpen, setCustomerUserOpen] = useState(false)
  const [categoryEditUserOpen, setCategoryEditUserOpen] = useState(false)
  const [categoryViewUserOpen, setCategoryViewUserOpen] = useState(false)
  const [openConfirm, setOpenConfirm] = useState(false)
  const [loading, setLoading] = useState(false)
  const [deleteLoading, setDeleteLoading] = useState(false)
  const [selectedRowId, setSelectedRowId] = useState(null)
  const { lang: locale } = useParams()
  const instance = axiosInstance()
  const fetchTaxes = useCallback(async () => {
    try {
      setLoading(true)
      const response = await axiosInstance.get('tax/all')
      if (response.status === 200 && Array.isArray(response.data?.data)) {
        const mappedData = response.data.data.map(item => ({
          id: item._id,
          tax_code: item.tax_code || 'N/A',
          tax_type: item.tax_type || 'GST',
          tax_percentage: item.tax_perc?.$numberDecimal ? parseFloat(item.tax_perc.$numberDecimal) : null,
          description: item.description || 'No description',
          gst_type: item.gst_type || 'N/A',
          state_type: item.state_type || 'N/A',
          status: item.status,
          createdBy: item.created_by?.user_name || 'Unknown',
          createdDate: item.created_date || new Date().toISOString()
        }))
        setData(mappedData)
        setFilteredData(mappedData)
      } else {
        toast.error('Invalid API response')
      }
    } catch (error) {
      console.error('Error fetching taxes:', error)
      const errorMessage = error.response?.data?.message || error.message || 'Unknown error'
      if (error.response?.status === 401) {
        toast.error('Session expired. Please log in again.')
      } else {
        toast.error(`Failed to fetch taxes: ${errorMessage}`)
      }
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchTaxes()
  }, [fetchTaxes])

  const handleEditClick = useCallback(id => {
    setSelectedRowId(id)
    setCategoryEditUserOpen(true)
  }, [])

  const handleViewClick = useCallback(id => {
    setSelectedRowId(id)
    setCategoryViewUserOpen(true)
  }, [])

  const handleDeleteClick = useCallback(id => {
    setSelectedRowId(id)
    setOpenConfirm(true)
  }, [])

  const handleDeleteConfirm = useCallback(async () => {
    if (!selectedRowId) return

    try {
      setDeleteLoading(true)
      const response = await axiosInstance.delete(`tax/${selectedRowId}`)
      if (response.status === 200 || response.status === 204) {
        setData(prevData => prevData.filter(item => item.id !== selectedRowId))
        setFilteredData(prevData => prevData.filter(item => item.id !== selectedRowId))
        toast.success('Tax deleted successfully')
      } else {
        toast.error('Failed to delete tax')
      }
    } catch (error) {
      console.error('Error deleting tax:', error)
      const errorMessage = error.response?.data?.message || error.message || 'Unknown error'
      if (error.response?.status === 401) {
        toast.error('Session expired. Please log in again.')
      } else {
        toast.error(`Failed to delete tax: ${errorMessage}`)
      }
    } finally {
      setOpenConfirm(false)
      setSelectedRowId(null)
      setDeleteLoading(false)
    }
  }, [selectedRowId])

  const columnDefs = useMemo(
    () => [
      {
        headerName: '',
        field: 'checkbox',
        checkboxSelection: true,
        headerCheckboxSelection: true,
        width: 60,
        maxWidth: 60,
        headerClass: 'header-spacing',
        cellStyle: {
          display: 'flex',
          alignItems: 'center',
          padding: '0 10px'
        }
      },
      {
        headerName: 'Actions',
        field: 'actions',
        width: 200,
        sortable: false,
        filter: false,
        cellRenderer: params => (
          <div className='flex items-center gap-1 h-full'>
            <IconButton size='small' onClick={() => handleEditClick(params.data.id)} className='hover:bg-blue-50'>
              <i className='ri-edit-line text-lg text-blue-500 hover:text-blue-600' />
            </IconButton>
            <IconButton size='small' onClick={() => handleViewClick(params.data.id)} className='hover:bg-yellow-50'>
              <i className='ri-eye-line text-lg text-yellow-500 hover:text-yellow-600' />
            </IconButton>
            <IconButton size='small' onClick={() => handleDeleteClick(params.data.id)} className='hover:bg-red-50'>
              <Trash2 className='w-5 h-5 text-red-500 hover:text-red-600' strokeWidth={1.5} />
            </IconButton>
          </div>
        ),
        headerClass: 'header-spacing',
        cellStyle: {
          display: 'flex',
          alignItems: 'center',
          padding: '0 10px'
        }
      },
      {
        headerName: 'Tax Code',
        field: 'tax_code',
        width: 200,
        filter: 'agTextColumnFilter',
        filterParams: {
          filterOptions: ['contains', 'startsWith', 'endsWith'],
          suppressAndOrCondition: true
        },
        cellRenderer: params => (
          <Typography className='font-medium' color='#000000'>
            {params.data.tax_code}
          </Typography>
        ),
        headerClass: 'header-spacing',
        cellStyle: {
          display: 'flex',
          alignItems: 'center',
          padding: '0 10px'
        }
      },
      {
        headerName: 'Tax Type',
        field: 'tax_type',
        width: 200,
        filter: 'agSetColumnFilter',
        filterParams: {
          values: Object.keys(taxTypeObj),
          suppressSelectAll: true
        },
        cellRenderer: params => (
          <div className='flex items-center gap-3'>
            {/* <CustomAvatar skin='light' color={taxTypeObj[params.data.tax_type]?.color || 'info'} size={30}> */}
            <i className={taxTypeObj[params.data.tax_type] || 'ri-percent-line'} />
            {/* </CustomAvatar> */}
            <Typography color='#000000'>{params.data.tax_type}</Typography>
          </div>
        ),
        headerClass: 'header-spacing',
        cellStyle: {
          display: 'flex',
          alignItems: 'center',
          padding: '0 10px'
        }
      },
      {
        headerName: 'Tax Percentage',
        field: 'tax_percentage',
        width: 200,
        filter: 'agNumberColumnFilter',
        cellRenderer: params => (
          <Typography color='#000000'>
            {params.data.tax_percentage ? `${params.data.tax_percentage}%` : 'N/A'}
          </Typography>
        ),
        headerClass: 'header-spacing',
        cellStyle: {
          display: 'flex',
          alignItems: 'center',
          padding: '0 10px'
        }
      },
      {
        headerName: 'Description',
        field: 'description',
        width: 250,
        filter: 'agTextColumnFilter',
        filterParams: {
          filterOptions: ['contains', 'startsWith', 'endsWith'],
          suppressAndOrCondition: true
        },
        cellRenderer: params => <Typography color='#000000'>{params.data.description}</Typography>,
        headerClass: 'header-spacing',
        cellStyle: {
          display: 'flex',
          alignItems: 'center',
          padding: '0 10px'
        }
      },
      {
        headerName: 'GST Type',
        field: 'gst_type',
        width: 200,
        filter: 'agTextColumnFilter',
        cellRenderer: params => <Typography color='#000000'>{params.data.gst_type}</Typography>,
        headerClass: 'header-spacing',
        cellStyle: {
          display: 'flex',
          alignItems: 'center',
          padding: '0 10px'
        }
      },
      {
        headerName: 'State Type',
        field: 'state_type',
        width: 200,
        filter: 'agTextColumnFilter',
        cellRenderer: params => <Typography color='#000000'>{params.data.state_type}</Typography>,
        headerClass: 'header-spacing',
        cellStyle: {
          display: 'flex',
          alignItems: 'center',
          padding: '0 10px'
        }
      },
      {
        headerName: 'Status',
        field: 'status',
        width: 200,
        filter: 'agSetColumnFilter',
        filterParams: {
          values: ['true', 'false'],
          suppressSelectAll: true
        },
        cellRenderer: params => (
          <Chip
            label={productStatusObj[params.data.status]?.title || params.data.status}
            variant='tonal'
            color={productStatusObj[params.data.status]?.color || 'default'}
            size='small'
          />
        ),
        headerClass: 'header-spacing',
        cellStyle: {
          display: 'flex',
          alignItems: 'center',
          padding: '0 10px'
        }
      },
      {
        headerName: 'Created Date',
        field: 'createdDate',
        width: 200,
        filter: 'agDateColumnFilter',
        filterParams: {
          comparator: (filterLocalDateAtMidnight, cellValue) => {
            const cellDate = new Date(cellValue)
            const filterDate = new Date(filterLocalDateAtMidnight)
            return cellDate.setHours(0, 0, 0, 0) - filterDate.setHours(0, 0, 0, 0)
          },
          browserDatePicker: true
        },
        cellRenderer: params => {
          const date = new Date(params.data.createdDate)
          const day = ('0' + date.getDate()).slice(-2)
          const month = ('0' + (date.getMonth() + 1)).slice(-2)
          const year = date.getFullYear()
          const formattedDate = `${day}-${month}-${year}`

          return <Typography color='#000000'>{formattedDate}</Typography>
        },
        headerClass: 'header-spacing',
        cellStyle: {
          display: 'flex',
          alignItems: 'center',
          padding: '0 10px'
        }
      }
    ],
    []
  )

  const handleFilterChange = useCallback(
    value => {
      setGlobalFilter(value)
      if (value) {
        const filtered = data.filter(
          item =>
            item.tax_code.toLowerCase().includes(value.toLowerCase()) ||
            item.tax_type.toLowerCase().includes(value.toLowerCase()) ||
            (item.tax_percentage?.toString() || '').toLowerCase().includes(value.toLowerCase()) ||
            (item.description || '').toLowerCase().includes(value.toLowerCase()) ||
            (item.gst_type || '').toLowerCase().includes(value.toLowerCase()) ||
            (item.state_type || '').toLowerCase().includes(value.toLowerCase()) ||
            item.status.toString().toLowerCase().includes(value.toLowerCase()) ||
            new Date(item.createdDate).toLocaleDateString().toLowerCase().includes(value.toLowerCase())
        )
        setFilteredData(filtered)
      } else {
        setFilteredData(data)
      }
    },
    [data]
  )

  if (loading) {
    return (
      <div className='flex justify-center items-center h-64'>
        <CircularProgress />
      </div>
    )
  }

  return (
    <>
      <Card className='flex flex-col'>
        <div className='flex flex-col'>
          <CardHeader title='Asset Tax' />
          {/* <TaxFilter setData={setFilteredData} productData={data} /> */}
          <Divider />
        </div>

        <div>
          <div className='flex justify-between flex-col items-start sm:flex-row sm:items-center gap-y-4 p-5'>
            <DebouncedInput
              value={globalFilter}
              onChange={handleFilterChange}
              placeholder='Search tax'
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
                onClick={() => setCustomerUserOpen(true)}
              >
                Add Tax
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
                  filter: true,
                  sortable: true
                }}
                floatingFilter={true}
              />
            </div>
          </div>
        </div>

        <AssetAddTaxDrawer
          open={customerUserOpen}
          handleClose={() => setCustomerUserOpen(false)}
          setData={setData}
          customerData={data}
          fetchTaxes={fetchTaxes}
        />
        <TaxEditDrawer
          open={categoryEditUserOpen}
          handleClose={() => setCategoryEditUserOpen(false)}
          setData={setData}
          customerData={data}
          taxId={selectedRowId}
          refreshData={fetchTaxes}
        />
        <TaxViewDrawer
          open={categoryViewUserOpen}
          handleClose={() => setCategoryViewUserOpen(false)}
          customerData={data}
          taxId={selectedRowId}
        />
        <Dialog open={openConfirm} onClose={() => setOpenConfirm(false)}>
          <DialogTitle>Confirm</DialogTitle>
          <DialogContent>Are you sure you want to delete this tax?</DialogContent>
          <DialogActions>
            <Button onClick={() => setOpenConfirm(false)} color='inherit'>
              Cancel
            </Button>
            <Button onClick={handleDeleteConfirm} color='error' variant='contained' disabled={deleteLoading}>
              {deleteLoading ? <CircularProgress size={24} /> : 'Delete'}
            </Button>
          </DialogActions>
        </Dialog>
      </Card>
    </>
  )
}

export default TaxListTable
