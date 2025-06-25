// 'use client'

// import { useState } from 'react'

// import { useRouter } from 'next/navigation';

// import Card from '@mui/material/Card'
// import Grid from '@mui/material/Grid2'
// import Button from '@mui/material/Button'
// import Select from '@mui/material/Select'
// import Divider from '@mui/material/Divider'
// import MenuItem from '@mui/material/MenuItem'
// import TextField from '@mui/material/TextField'
// import Typography from '@mui/material/Typography'
// import CardHeader from '@mui/material/CardHeader'
// import CardContent from '@mui/material/CardContent'
// import CardActions from '@mui/material/CardActions'
// import FormControl from '@mui/material/FormControl'
// import InputLabel from '@mui/material/InputLabel'

// import { CloudUpload } from 'lucide-react';

// const TransferAsset = () => {
//    const router = useRouter();

//   const [formData, setFormData] = useState({
//     assetCode: '',
//     assetName: '',
//     department: '',
//     condition: '',
//     currentOwner: '',
//     soldValue: '',
//     purchasePrice: '',
//     priceDifference: '',
//     netBookValue: null,
//     remarks1: '',
//     newLocation: '',
//     transferStatus: '',
//     transferCC: '',
//     remarks2: '',
//     file: null
//   })



//   const handleReset = () => {
//     setFormData({
//       assetCode: '',
//       assetName: '',
//       department: '',
//       condition: '',
//       currentOwner: '',
//       soldValue: '',
//       purchasePrice: '',
//       priceDifference: '',
//       netBookValue: null,
//       remarks1: '',
//       newLocation: '',
//       transferStatus: '',
//       transferCC: '',
//       remarks2: '',
//       file: null
//     })
//   }

//   const handleFileChange = (e) => {
//     if (e.target.files && e.target.files.length > 0) {
//       setFormData({ ...formData, file: e.target.files[0] })
//     }
//   }

//   return (
//     <Card>
//      <div className='flex justify-between items-center px-6 pt-4'>
//        <Typography variant='h5' fontWeight={600} gutterBottom>Transfer Asset
//        </Typography>
     
//      </div>
//       <Divider />

//       {/* Filter Section */}
//       <CardContent>
//         <CardContent>
//   <Typography variant='body2' fontWeight={600} mb={3}>
//     Asset Details
//   </Typography>

//   {/* Scrollable filter container if fields > 5 */}
//   <div style={{ overflowX: 'auto', maxWidth: '100%' }}>
//     <div
//       style={{
//         display: 'flex',
//         gap: '16px',
//         flexWrap: 'nowrap',
//         paddingBottom: '8px',
//         minWidth: '1200px', // ensures horizontal scroll kicks in if screen is narrow
//       }}
//     >
//       <TextField
//         label='Asset Code'
//         value={formData.assetCode}
//         onChange={e => setFormData({ ...formData, assetCode: e.target.value })}
//         sx={{ minWidth: '200px' }}
//       />
//       <TextField
//         label='Asset Name'
//         value={formData.assetName}
//         onChange={e => setFormData({ ...formData, assetName: e.target.value })}
//         sx={{ minWidth: '200px' }}
//       />
//       <TextField
//         label='Department'
//         value={formData.department}
//         onChange={e => setFormData({ ...formData, department: e.target.value })}
//         sx={{ minWidth: '200px' }}
//       />
//       <TextField
//         label='Condition'
//         value={formData.condition}
//         onChange={e => setFormData({ ...formData, condition: e.target.value })}
//         sx={{ minWidth: '200px' }}
//       />
//       <TextField
//         label='Current Owner'
//         value={formData.currentOwner}
//         onChange={e => setFormData({ ...formData, currentOwner: e.target.value })}
//         sx={{ minWidth: '200px' }}
//       />
//       <TextField
//         label='Sold Value'
//         value={formData.soldValue}
//         onChange={e => setFormData({ ...formData, soldValue: e.target.value })}
//         sx={{ minWidth: '200px' }}
//       />
//       <TextField
//         label='Purchase Price'
//         value={formData.purchasePrice}
//         onChange={e => setFormData({ ...formData, purchasePrice: e.target.value })}
//         sx={{ minWidth: '200px' }}
//       />
//     </div>
//   </div>
// </CardContent>


//       </CardContent>

//       <Divider />

//       {/* Form Section */}
//       <form onSubmit={e => e.preventDefault()}>
//         <CardContent>
//           <Typography variant='body2' fontWeight={600} mb={3}> Transfer Details</Typography>
//           <Grid container spacing={5}>
//             <Grid size={{ xs: 12, sm: 4 }}>
//               <TextField fullWidth label='New Location' value={formData.newLocation} onChange={e => setFormData({ ...formData, newLocation: e.target.value })} />
//             </Grid>
//              <Grid size={{ xs: 12, sm: 4 }}>
//                            <FormControl fullWidth>
//                              <InputLabel>Status</InputLabel>
//                              <Select
//                                label='status'
//                                value={formData.transferStatus}
//                                onChange={e => setFormData({ ...formData, transferStatus: e.target.value })}
//                              >
//                                <MenuItem value='GST 5%'>GST 5%</MenuItem>
//                                <MenuItem value='GST 12%'>GST 12%</MenuItem>
//                                <MenuItem value='GST 18%'>GST 18%</MenuItem>
//                                <MenuItem value='GST 28%'>GST 28%</MenuItem>
//                              </Select>
//                            </FormControl>
//                          </Grid>
//             <Grid size={{ xs: 12, sm: 4 }}>
//                           <FormControl fullWidth>
//                             <InputLabel>Transfer CC</InputLabel>
//                             <Select
//                               label='transfer cc'
//                               value={formData.transferCC}
//                               onChange={e => setFormData({ ...formData, transferCC: e.target.value })}
//                             >
//                               <MenuItem value='GST 5%'>GST 5%</MenuItem>
//                               <MenuItem value='GST 12%'>GST 12%</MenuItem>
//                               <MenuItem value='GST 18%'>GST 18%</MenuItem>
//                               <MenuItem value='GST 28%'>GST 28%</MenuItem>
//                             </Select>
//                           </FormControl>
//                         </Grid>
//             <Grid size={{ xs: 12, sm: 4 }}>
//               <TextField fullWidth label='Remarks' value={formData.remarks1} onChange={e => setFormData({ ...formData, remarks1: e.target.value })} />
//             </Grid>
//             <Grid size={{ xs: 12, sm: 4 }}>
//               <Button variant='outlined' component='label' fullWidth className='h-[56px] text-gray-500 border-gray-300'>
//               <CloudUpload className='text-gray-500'/>Attach File
//                 <input type='file' hidden onChange={handleFileChange} className='text-gray-500' />
//               </Button>
//               {formData.file && (
//                 <Typography variant='body2' mt={1}>
//                   {formData.file.name}
//                 </Typography>
//               )}
//             </Grid>
//           </Grid>
//         </CardContent>

//         <Divider />
//         <CardActions>
//           <Button type='submit' variant='contained'>
//             Update
//           </Button>
//           {/* <Button type='button' variant='outlined' onClick={handleReset}>
//             Cancel
//           </Button> */}
//           <Button variant='outlined' color='secondary' onClick={() => window.history.back()}>
//                       Cancel
//                     </Button>
//         </CardActions>
//       </form>
//     </Card>
//   )
// }

// export default TransferAsset
'use client'

// React Imports
import { useState } from 'react'

// Next Imports
import { useRouter } from 'next/navigation'

// MUI Imports
import Card from '@mui/material/Card'
import Grid from '@mui/material/Grid2'
import Divider from '@mui/material/Divider'
import Button from '@mui/material/Button'
import Select from '@mui/material/Select'
import MenuItem from '@mui/material/MenuItem'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import CardContent from '@mui/material/CardContent'
import CardActions from '@mui/material/CardActions'
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'

// Third-party Imports
import { AgGridReact } from 'ag-grid-react'
import 'ag-grid-community/styles/ag-grid.css'
import 'ag-grid-community/styles/ag-theme-material.css'
import { ModuleRegistry, AllCommunityModule } from 'ag-grid-community'

// Icon Imports
import { CloudUpload } from 'lucide-react'

// Register AG Grid Community Modules
ModuleRegistry.registerModules([AllCommunityModule])

const TransferAsset = () => {
  const router = useRouter()

  // Sample data for AG Grid
  const rowData = [
    {
      assetCode: 'AC001',
      assetName: 'Laptop Dell XPS',
      department: 'IT',
      condition: 'Good',
      currentOwner: 'Shivay prajapati',
      soldValue: 800,
      purchasePrice: 1200,
    },
    {
      assetCode: 'AC002',
      assetName: 'Projector',
      department: 'Operations',
      condition: 'Good',
      currentOwner: 'Anshika patel',
      soldValue: 300,
      purchasePrice: 500,
    },
    {
      assetCode: 'AC003',
      assetName: 'HP laptop',
      department: 'IT',
      condition: 'Excellent',
      currentOwner: 'Bhumi Shishodia',
      soldValue: 1500,
      purchasePrice: 2000,
    },
    {
      assetCode: 'AC004',
      assetName: 'Office Chair',
      department: 'HR',
      condition: 'Poor',
      currentOwner: 'Agni Malhotra',
      soldValue: 50,
      purchasePrice: 150,
    },
    {
      assetCode: 'AC005',
      assetName: 'Printer',
      department: 'Admin',
      condition: 'Good',
      currentOwner: 'Prisha Tomer',
      soldValue: 200,
      purchasePrice: 350,
    },
  ]

  // Column Definitions for AG Grid
  const columnDefs = [
    {
      headerName: 'Asset Code',
      field: 'assetCode',
      sortable: true,
      filter: 'agTextColumnFilter',
      cellStyle: { display: 'flex', alignItems: 'center' },
    },
    {
      headerName: 'Asset Name',
      field: 'assetName',
      sortable: true,
      filter: 'agTextColumnFilter',
      cellStyle: { display: 'flex', alignItems: 'center' },
    },
    {
      headerName: 'Department',
      field: 'department',
      sortable: true,
      filter: 'agTextColumnFilter',
      cellStyle: { display: 'flex', alignItems: 'center' },
    },
    {
      headerName: 'Condition',
      field: 'condition',
      sortable: true,
      filter: 'agTextColumnFilter',
      cellStyle: { display: 'flex', alignItems: 'center' },
    },
    {
      headerName: 'Current Owner',
      field: 'currentOwner',
      sortable: true,
      filter: 'agTextColumnFilter',
      cellStyle: { display: 'flex', alignItems: 'center' },
    },
    {
      headerName: 'Sold Value',
      field: 'soldValue',
      sortable: true,
      filter: 'agNumberColumnFilter',
      cellStyle: { display: 'flex', alignItems: 'center' },
    },
    {
      headerName: 'Purchase Price',
      field: 'purchasePrice',
      sortable: true,
      filter: 'agNumberColumnFilter',
      cellStyle: { display: 'flex', alignItems: 'center' },
    },
  ]

  // Default Column Settings
  const defaultColDef = {
    sortable: true,
    filter: true,
    resizable: true,
    suppressMenu: false,
    cellStyle: { display: 'flex', alignItems: 'center' },
  }

  // Form state for transfer details
  const [formData, setFormData] = useState({
    newLocation: '',
    transferStatus: '',
    transferCC: '',
    remarks1: '',
    file: null,
  })

  // Handle form reset
  const handleReset = () => {
    setFormData({
      newLocation: '',
      transferStatus: '',
      transferCC: '',
      remarks1: '',
      file: null,
    })
  }

  // Handle file upload
  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      setFormData({ ...formData, file: e.target.files[0] })
    }
  }

  // Handle form submission (placeholder)
  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    
  }

  return (
    <Card>
      <div className='flex justify-between items-center px-6 pt-4'>
        <Typography variant='h5' fontWeight={600} gutterBottom>
          Transfer Asset
        </Typography>
      </div>
      <Divider />

      {/* Asset Details Table */}
      <CardContent>
        <Typography variant='body2' fontWeight={600} mb={3}>
          Asset Details
        </Typography>
        <div className='ag-theme-material' style={{ height: 250, width: '100%' }}>
          <AgGridReact
            rowData={rowData}
            columnDefs={columnDefs}
            defaultColDef={defaultColDef}
            pagination={true}
               getRowHeight={() => 30}
            paginationPageSize={5}
            animateRows={true}
            rowSelection='single'
            suppressRowClickSelection={false}
          />
        </div>
      </CardContent>

      <Divider />

      {/* Transfer Details Form */}
      <form onSubmit={handleSubmit}>
        <CardContent>
          <Typography variant='body2' fontWeight={600} mb={3}>
            Transfer Details
          </Typography>
          <Grid container spacing={5}>
            <Grid size={{ xs: 12, sm: 4 }}>
              <TextField
                fullWidth
                label='New Location'
                value={formData.newLocation}
                onChange={(e) => setFormData({ ...formData, newLocation: e.target.value })}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}>
              <FormControl fullWidth>
                <InputLabel>Status</InputLabel>
                <Select
                  label='Status'
                  value={formData.transferStatus}
                  onChange={(e) => setFormData({ ...formData, transferStatus: e.target.value })}
                >
                  <MenuItem value='GST 5%'>GST 5%</MenuItem>
                  <MenuItem value='GST 12%'>GST 12%</MenuItem>
                  <MenuItem value='GST 18%'>GST 18%</MenuItem>
                  <MenuItem value='GST 28%'>GST 28%</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}>
              <FormControl fullWidth>
                <InputLabel>Transfer CC</InputLabel>
                <Select
                  label='Transfer CC'
                  value={formData.transferCC}
                  onChange={(e) => setFormData({ ...formData, transferCC: e.target.value })}
                >
                  <MenuItem value='GST 5%'>GST 5%</MenuItem>
                  <MenuItem value='GST 12%'>GST 12%</MenuItem>
                  <MenuItem value='GST 18%'>GST 18%</MenuItem>
                  <MenuItem value='GST 28%'>GST 28%</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}>
              <TextField
                fullWidth
                label='Remarks'
                value={formData.remarks1}
                onChange={(e) => setFormData({ ...formData, remarks1: e.target.value })}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}>
              <Button
                variant='outlined'
                component='label'
                fullWidth
                className='h-[56px] text-gray-500 border-gray-300'
              >
                <CloudUpload className='text-gray-500' />
                Attach File
                <input type='file' hidden onChange={handleFileChange} className='text-gray-500' />
              </Button>
              {formData.file && (
                <Typography variant='body2' mt={1}>
                  {formData.file.name}
                </Typography>
              )}
            </Grid>
          </Grid>
        </CardContent>

        <Divider />
        <CardActions>
          <Button type='submit' variant='contained'>
            Update
          </Button>
          <Button variant='outlined' color='secondary' onClick={() => window.history.back()}>
            Cancel
          </Button>
        </CardActions>
      </form>
    </Card>
  )
}

export default TransferAsset
