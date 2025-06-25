// 'use client';

// import { useState } from 'react';

// import { useRouter } from 'next/navigation';

// import {
//   Button,
//   CardContent,
//   Grid,
//   Modal,
//   Box,
//   Typography,
//   TextField,
//   MenuItem
// } from '@mui/material';

// import { FaFilter } from 'react-icons/fa';
// import { Ban, Columns4, ArrowLeftRight } from 'lucide-react';


// const AssetFilter = ({ onFilterApply }) => {
//   const router = useRouter();
//   const [isFilterOpen, setIsFilterOpen] = useState(false);

//   const [filters, setFilters] = useState({
//     model: '',
//     category: '',
//     location: '',
//     status: '',
//     brand: ''
//   });

//   const filterOptions = {
//     model: [
//       { id: '1', name: 'XUV700' },
//       { id: '2', name: 'Kia' },
//       { id: '3', name: 'Thar' }
//     ],
//     category: [
//       { id: '1', name: 'Laptop' },
//       { id: '2', name: 'Phone' },
//       { id: '3', name: 'Monitor' },
//       { id: '4', name: 'Printer' }
//     ],
//     location: [
//       { id: '1', name: 'Mumbai' },
//       { id: '2', name: 'Delhi' },
//       { id: '3', name: 'Bangalore' }
//     ],
//     status: [
//       { id: '1', name: 'Active' },
//       { id: '2', name: 'In Maintenance' },
//       { id: '3', name: 'Retired' }
//     ],
//     brand: [
//       { id: '1', name: 'Apple' },
//       { id: '2', name: 'Dell' },
//       { id: '3', name: 'HP' }
//     ]
//   };

//   const labelMap = {
//     model: 'Model',
//     category: 'Category',
//     location: 'Location',
//     status: 'Status',
//     brand: 'Brand'
//   };

//   const handleFilterChange = (e) => {
//     const { name, value } = e.target;

//     setFilters((prev) => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const handleApplyFilter = () => {
//     onFilterApply(filters);
//     setIsFilterOpen(false);
//   };

//   const handleResetFilter = () => {
//     setFilters({
//       model: '',
//       category: '',
//       location: '',
//       status: '',
//       brand: ''
//     });
//     onFilterApply({});
//     setIsFilterOpen(false);
//   };

//   return (
//     <>
//       <CardContent>
//         <Grid container spacing={2} justifyContent="space-between" alignItems="center">
//           <Grid item>
//             <Grid container spacing={2}>
//               <Grid item>
//                 <Button
//                   variant="contained"
//                   color="primary"
//                   className="max-sm:is-full"
//                   startIcon={<Columns4 size={18} />}
//                   onClick={() => router.push('/asset-managements/genrate-sticker')}
//                 >
//                   Generate Stickers
//                 </Button>
//               </Grid>
//               <Grid item>
//                 <Button
//                   variant="contained"
//                   color="primary"
//                   className="max-sm:is-full"
//                   startIcon={<ArrowLeftRight size={18} />}
//                   onClick={() => router.push('/asset-managements/asset-transfer')}
//                 >
//                   Asset Transfer
//                 </Button>
//               </Grid>
//               <Grid item>
//                 <Button
//                   variant="contained"
//                   color="primary"
//                   className="max-sm:is-full"
//                   startIcon={<Ban size={18} />}
//                   onClick={() => router.push('/asset-managements/asset-discard')}
//                 >
//                   Discard or Sell
//                 </Button>
//               </Grid>
//             </Grid>
//           </Grid>

//           <Grid item>
//             <Button
//               variant="outlined"
//               startIcon={<FaFilter />}
//               onClick={() => setIsFilterOpen(true)}
//               sx={{
//                 backgroundColor: Object.values(filters).some((f) => f !== '') ? '#f0f0f0' : 'inherit'
//               }}
//             >
//               Filter
//             </Button>
//           </Grid>
//         </Grid>
//       </CardContent>

//       <Modal
//         open={isFilterOpen}
//         onClose={() => setIsFilterOpen(false)}
//         aria-labelledby="filter-modal-title"
//       >
//         <Box
//           sx={{
//             position: 'absolute',
//             top: '10%',
//             left: '50%',
//             transform: 'translate(-50%, 0)', // Horizontally center only
//             width: 400,
//             bgcolor: 'background.paper',
//             boxShadow: 24,
//             p: 4,
//             borderRadius: 2,
//             outline: 'none'
//           }}
//         >
//           <Typography variant="h6" gutterBottom>
//             Filter Assets
//           </Typography>

//           <Grid container spacing={2}>
//             {Object.entries(filterOptions).map(([key, options]) => (
//               <Grid item xs={12} key={key}>
//                 <TextField
//                   select
//                   fullWidth
//                   label={labelMap[key]}
//                   name={key}
//                   value={filters[key]}
//                   onChange={handleFilterChange}
//                 >
//                   <MenuItem value="">All {labelMap[key]}</MenuItem>
//                   {options.map((option) => (
//                     <MenuItem key={option.id} value={option.id}>
//                       {option.name}
//                     </MenuItem>
//                   ))}
//                 </TextField>
//               </Grid>
//             ))}
//           </Grid>

//           <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3, gap: 2 }}>
//             <Button onClick={handleResetFilter}>Reset</Button>
//             <Button color="primary" variant="contained" onClick={handleApplyFilter}>
//               Apply
//             </Button>
//              <Button variant='outlined' color='secondary' >
//                         Cancel
//                       </Button>
//           </Box>
//         </Box>
//       </Modal>
//     </>
//   );
// };

// export default AssetFilter;
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Button,
  CardContent,
  Grid,
  Modal,
  Box,
  Typography,
  TextField,
  MenuItem
} from '@mui/material';
import { FaFilter } from 'react-icons/fa';
import { Ban, Columns4, ArrowLeftRight } from 'lucide-react';

const AssetFilter = ({ onFilterApply }) => {
  const router = useRouter();
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const [filters, setFilters] = useState({
    model: '',
    category: '',
    location: '',
    status: '',
    brand: ''
  });

  const filterOptions = {
    model: [
      { id: '1', name: 'XUV700' },
      { id: '2', name: 'Kia' },
      { id: '3', name: 'Thar' }
    ],
    category: [
      { id: '1', name: 'Laptop' },
      { id: '2', name: 'Phone' },
      { id: '3', name: 'Monitor' },
      { id: '4', name: 'Printer' }
    ],
    location: [
      { id: '1', name: 'Mumbai' },
      { id: '2', name: 'Delhi' },
      { id: '3', name: 'Bangalore' }
    ],
    status: [
      { id: '1', name: 'Active' },
      { id: '2', name: 'In Maintenance' },
      { id: '3', name: 'Retired' }
    ],
    brand: [
      { id: '1', name: 'Apple' },
      { id: '2', name: 'Dell' },
      { id: '3', name: 'HP' }
    ]
  };

  const labelMap = {
    model: 'Model',
    category: 'Category',
    location: 'Location',
    status: 'Status',
    brand: 'Brand'
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;

    setFilters((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleApplyFilter = () => {
    onFilterApply(filters);
    setIsFilterOpen(false);
  };

  const handleResetFilter = () => {
    setFilters({
      model: '',
      category: '',
      location: '',
      status: '',
      brand: ''
    });
    onFilterApply({});
    setIsFilterOpen(false);
  };

  return (
    <>
      <CardContent>
        <Grid container spacing={2} justifyContent="space-between" alignItems="center">
          <Grid item>
            <Grid container spacing={2}>
              <Grid item>
                <Button
                  variant="contained"
                  color="primary"
                  className="max-sm:is-full"
                  startIcon={<Columns4 size={18} />}
                  onClick={() => router.push('/asset-managements/genrate-sticker')}
                >
                  Generate Stickers
                </Button>
              </Grid>
              <Grid item>
                <Button
                  variant="contained"
                  color="primary"
                  className="max-sm:is-full"
                  startIcon={<ArrowLeftRight size={18} />}
                  onClick={() => router.push('/asset-managements/asset-transfer')}
                >
                  Asset Transfer
                </Button>
              </Grid>
              <Grid item>
                <Button
                  variant="contained"
                  color="primary"
                  className="max-sm:is-full"
                  startIcon={<Ban size={18} />}
                  onClick={() => router.push('/asset-managements/asset-discard')}
                >
                  Discard or Sell
                </Button>
              </Grid>
            </Grid>
          </Grid>

          <Grid item>
            <Button
              variant="outlined"
              startIcon={<FaFilter />}
              onClick={() => setIsFilterOpen(true)}
              sx={{
                backgroundColor: Object.values(filters).some((f) => f !== '') ? '#f0f0f0' : 'inherit'
              }}
            >
              Filter
            </Button>
          </Grid>
        </Grid>
      </CardContent>

      <Modal
        open={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        aria-labelledby="filter-modal-title"
      >
        <Box
          sx={{
            position: 'absolute',
            top: '10%',
            left: '50%',
            transform: 'translate(-50%, 0)', // Horizontally center only
            width: 400,
            bgcolor: 'background.paper',
            boxShadow: 24,
            p: 4,
            borderRadius: 2,
            outline: 'none'
          }}
        >
          <Typography variant="h6" gutterBottom>
            Filter Assets
          </Typography>

          <Grid container spacing={2}>
            {Object.entries(filterOptions).map(([key, options]) => (
              <Grid item xs={12} key={key}>
                <TextField
                  select
                  fullWidth
                  label={labelMap[key]}
                  name={key}
                  value={filters[key]}
                  onChange={handleFilterChange}
                >
                  <MenuItem value="">All {labelMap[key]}</MenuItem>
                  {options.map((option) => (
                    <MenuItem key={option.id} value={option.id}>
                      {option.name}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>
            ))}
          </Grid>

          <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3, gap: 2 }}>
            <Button onClick={handleResetFilter}>Reset</Button>
            <Button color="primary" variant="contained" onClick={handleApplyFilter}>
              Apply
            </Button>
            <Button variant="outlined" color="secondary" onClick={() => setIsFilterOpen(false)}>
              Cancel
            </Button>
          </Box>
        </Box>
      </Modal>
    </>
  );
};

export default AssetFilter;
