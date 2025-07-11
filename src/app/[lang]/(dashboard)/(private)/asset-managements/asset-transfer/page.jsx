// // // Next Imports
// // import Link from 'next/link'

// // // MUI Imports
// // import Grid from '@mui/material/Grid2'
// // import Typography from '@mui/material/Typography'

// // // Component Imports
// // import ProductListTable from '@views/apps/ecommerce/products/list/ProductListTable'
// // import ProductCard from '@views/apps/ecommerce/products/list/ProductCard'

// // // Data Imports
// // import { getEcommerceData } from '@/app/server/asset-category'
// // import AssetListTable from '@/components/asset-list/AssetListTable'
// // import AddAsset from '@/components/add-asset/Addasset'
// // import EditAsset from '@/components/edit-asset/edit-asset'
// // import TransferAsset from '@/components/assetTransfer/assettransfer'

// // // Component Imports
// // // import MaterialTable from '@/views/material-table/materialTable'
// // // import ProductCard from '@/views/apps/ecommerce/products/list/ProductCard'
// // // import ProductListTable from '@/views/apps/ecommerce/products/list/ProductListTable'

// // const AssetEdit = async () => {
// //   // Vars
// //   const data = await getEcommerceData()

// //   return (
// //     <Grid container spacing={6}>
// //       {/* <Grid size={{ xs: 12 }}>
// //         <Typography variant='h4'>Asset Category</Typography>
// //       </Grid> */}
// //       {/* <Grid size={{ xs: 12 }}>
// //         <ProductCard />
// //       </Grid> */}
// //       <Grid size={{ xs: 12 }}>
// //         <TransferAsset productData={data?.products} />
// //       </Grid>
// //     </Grid>
// //   )
// // }

// // export default AssetEdit
// // Next Imports
// import Link from 'next/link'

// // MUI Imports
// import Grid from '@mui/material/Grid2'
// import Typography from '@mui/material/Typography'

// // Component Imports
// import ProductListTable from '@views/apps/ecommerce/products/list/ProductListTable'
// import ProductCard from '@views/apps/ecommerce/products/list/ProductCard'

// // Data Imports
// import { getEcommerceData } from '@/app/server/asset-category'
// import AssetListTable from '@/components/asset-list/AssetListTable'
// import TransferApprovalListTable from '@/components/transfer-approval/transferApprovalListTable'
// import TransferListTable from '@/components/assetTransfer/assetTransferList'

// // Component Imports
// // import MaterialTable from '@/views/material-table/materialTable'
// // import ProductCard from '@/views/apps/ecommerce/products/list/ProductCard'
// // import ProductListTable from '@/views/apps/ecommerce/products/list/ProductListTable'

// const AssetList = async () => {
//   // Vars
//   const data = await getEcommerceData()

//   return (

//    <Grid container spacing={6}>
//       {/* <Grid size={{ xs: 12 }}>
//         <Typography variant='h4'>Asset Category</Typography>
//       </Grid> */}
//       {/* <Grid size={{ xs: 12 }}>
//         <ProductCard />
//       </Grid> */}
//       <Grid size={{ xs: 12 }}>
//         <TransferListTable productData={data?.products} />
//       </Grid>
//     </Grid>
//   )
// }

// export default AssetList

// Next Imports
import Link from 'next/link'

// MUI Imports
import Grid from '@mui/material/Grid2'
import Typography from '@mui/material/Typography'

// Component Imports
import ProductListTable from '@views/apps/ecommerce/products/list/ProductListTable'
import ProductCard from '@views/apps/ecommerce/products/list/ProductCard'

// Data Imports
import { getEcommerceData } from '@/app/server/asset-category'
import AssetListTable from '@/components/asset-list/AssetListTable'
import TransferApprovalListTable from '@/components/transfer-approval/transferApprovalListTable'
import DiscardListTable from '@/components/discardAsset/disCardList'
import TransferListTable from '@/components/assetTransfer/transferList'

// Component Imports
// import MaterialTable from '@/views/material-table/materialTable'
// import ProductCard from '@/views/apps/ecommerce/products/list/ProductCard'
// import ProductListTable from '@/views/apps/ecommerce/products/list/ProductListTable'

const AssetList = async () => {
  // Vars
  const data = await getEcommerceData()

  return (
    <Grid container spacing={6}>
      {/* <Grid size={{ xs: 12 }}>
        <Typography variant='h4'>Asset Category</Typography>
      </Grid> */}
      {/* <Grid size={{ xs: 12 }}>
        <ProductCard />
      </Grid> */}
      <Grid size={{ xs: 12 }}>
        <TransferListTable productData={data?.products} />
      </Grid>
    </Grid>
  )
}

export default AssetList
