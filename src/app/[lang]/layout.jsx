
import { headers } from 'next/headers'

// MUI Imports
import InitColorSchemeScript from '@mui/material/InitColorSchemeScript'

// Third-party Imports
import 'react-perfect-scrollbar/dist/css/styles.css'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

// Component Imports

import { AllCommunityModule, ModuleRegistry } from 'ag-grid-community';

ModuleRegistry.registerModules([AllCommunityModule]);

// HOC Imports
import TranslationWrapper from '@/hocs/TranslationWrapper'

// Config Imports
import { i18n } from '@configs/i18n'

// Util Imports
import { getSystemMode } from '@core/utils/serverHelpers'

// Style Imports
import '@/app/globals.css'

// Generated Icon CSS Imports
import '@assets/iconify-icons/generated-icons.css'

// Metadata
export const metadata = {
  title: 'Materialize - Material Next.js Admin Template',
  description: 'Materialize - Material Next.js Admin Template'
}

const RootLayout = async props => {
  const params = await props.params
  const { children } = props

  // Vars
  const headersList = await headers()
  const systemMode = await getSystemMode()
  const direction = i18n.langDirection[params.lang]

  return (
    <TranslationWrapper headersList={headersList} lang={params.lang}>
      <html id='__next' lang={params.lang} dir={direction} suppressHydrationWarning>
        <head>
          <link
            href="https://cdn.jsdelivr.net/npm/remixicon/fonts/remixicon.css"
            rel="stylesheet"
          />
        </head>
        <body className='flex is-full min-bs-full flex-auto flex-col'>
          <InitColorSchemeScript attribute='data' defaultMode={systemMode} />

          {children}

          {/* Toast notifications */}
          <ToastContainer
            position='top-right'
            autoClose={3000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={direction === 'rtl'}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme='light'
          />
        </body>
      </html>
    </TranslationWrapper>
  )
}

export default RootLayout







// import { headers } from 'next/headers'

// // MUI Imports
// import InitColorSchemeScript from '@mui/material/InitColorSchemeScript'

// // Third-party Imports
// import 'react-perfect-scrollbar/dist/css/styles.css'
// import { ToastContainer } from 'react-toastify'
// import 'react-toastify/dist/ReactToastify.css'

// // Component Imports
// import { AllCommunityModule, ModuleRegistry } from 'ag-grid-community'
// ModuleRegistry.registerModules([AllCommunityModule])

// // HOC Imports
// import TranslationWrapper from '@/hocs/TranslationWrapper'

// // Config Imports
// import { i18n } from '@configs/i18n'

// // Util Imports
// import { getSystemMode } from '@core/utils/serverHelpers'

// // Style Imports
// import '@/app/globals.css'

// // Generated Icon CSS Imports
// import '@assets/iconify-icons/generated-icons.css'

// // Metadata
// export const metadata = {
//   title: 'Materialize - Material Next.js Admin Template',
//   description: 'Materialize - Material Next.js Admin Template'
// }

// const RootLayout = async ({ children, params }) => {
//   // Vars
//   const headersList = headers()
//   const systemMode = await getSystemMode()
//   const direction = i18n.langDirection[params.lang]

//   return (
//     <TranslationWrapper headersList={headersList} lang={params.lang}>
//       <html id='__next' lang={params.lang} dir={direction} suppressHydrationWarning>
//         <head>
//           <link
//             href="https://cdn.jsdelivr.net/npm/remixicon/fonts/remixicon.css"
//             rel="stylesheet"
//           />
//         </head>
//         <body className='flex is-full min-bs-full flex-auto flex-col'>
//           <InitColorSchemeScript attribute='data' defaultMode={systemMode} />
//           {children}

//           {/* Toast notifications */}
//           <ToastContainer
//             position='top-right'
//             autoClose={3000}
//             hideProgressBar={false}
//             newestOnTop={false}
//             closeOnClick
//             rtl={direction === 'rtl'}
//             pauseOnFocusLoss
//             draggable
//             pauseOnHover
//             theme='light'
//           />
//         </body>
//       </html>
//     </TranslationWrapper>
//   )
// }


// export default RootLayout



