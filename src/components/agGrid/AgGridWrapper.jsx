// import { AgGridReact } from 'ag-grid-react'
// import { themeBalham, ModuleRegistry, provideGlobalGridOptions } from 'ag-grid-community'

// provideGlobalGridOptions({ theme: 'legacy' })
// const myTheme = themeBalham.withParams({ accentColor: 'red' })

// ModuleRegistry.registerModules([])

// const AgGridWrapper = ({ gridRef, columnDefs, rowModelType, serverSideDatasource, pageSize, ...gridProps }) => {
//   return (
//     <div className='ag-theme-alpine' style={{ height: '500px', width: '100%' }}>
//       <AgGridReact
//         ref={gridRef}
//         columnDefs={columnDefs}
//         rowModelType={rowModelType || 'clientSide'}
//         serverSideDatasource={serverSideDatasource}
//         paginationPageSize={pageSize}
//         cacheBlockSize={pageSize}
//         maxBlocksInCache={10}
//         getRowHeight={() => 50}
//         headerHeight={50}
//         defaultColDef={{
//           filter: true,
//           sortable: true,
//           resizable: true,
//           floatingFilter: false
//         }}
//         {...gridProps}
//       />
//     </div>
//   )
// }

// export default AgGridWrapper









import { AgGridReact } from 'ag-grid-react'
import { themeBalham, ModuleRegistry, provideGlobalGridOptions, AllCommunityModule } from 'ag-grid-community'
import 'ag-grid-community/styles/ag-grid.css'
import 'ag-grid-community/styles/ag-theme-balham.css'

provideGlobalGridOptions({ theme: 'balham' })
const myTheme = themeBalham.withParams({ accentColor: 'red' })

// ModuleRegistry.registerModules([])
// Import ModuleRegistry and the required module
// import {
//     ModuleRegistry,
//     AllCommunityModule, // or AllEnterpriseModule
// } from 'ag-grid-community';

// Register the module
ModuleRegistry.registerModules([
    AllCommunityModule, // or AllEnterpriseModule
]);

const AgGridWrapper = ({ gridRef, columnDefs, rowData, pageSize, ...gridProps }) => {
  return (
    <div className='ag-theme-balham' style={{ height: '500px', width: '100%' }}>
      <AgGridReact
        ref={gridRef} theme={"legacy"}
        columnDefs={columnDefs}
        rowData={rowData}
        rowModelType='clientSide'
        paginationPageSize={pageSize}
        cacheBlockSize={pageSize}
        maxBlocksInCache={10}
        getRowHeight={() => 50}
        headerHeight={50}
        defaultColDef={{
          filter: true,
          sortable: true,
          resizable: true,
          floatingFilter: false
        }}
        {...gridProps}
      />
    </div>
  )
}

export default AgGridWrapper
