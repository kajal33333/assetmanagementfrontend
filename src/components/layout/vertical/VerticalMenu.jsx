// // Next Imports
// import { useParams } from 'next/navigation'

// // MUI Imports
// import { useTheme } from '@mui/material/styles'
// import Chip from '@mui/material/Chip'

// // Third-party Imports
// import PerfectScrollbar from 'react-perfect-scrollbar'

// // Component Imports
// import { GraduationCap, LayoutDashboard, NotebookPen, Ticket } from 'lucide-react'

// import { Menu, SubMenu, MenuItem, MenuSection } from '@menu/vertical-menu'

// // import { GenerateVerticalMenu } from '@components/GenerateMenu'
// // Hook Imports
// import useVerticalNav from '@menu/hooks/useVerticalNav'

// // Styled Component Imports
// import StyledVerticalNavExpandIcon from '@menu/styles/vertical/StyledVerticalNavExpandIcon'

// // Style Imports
// import menuItemStyles from '@core/styles/vertical/menuItemStyles'
// import menuSectionStyles from '@core/styles/vertical/menuSectionStyles'

// const RenderExpandIcon = ({ open, transitionDuration }) => (
//   <StyledVerticalNavExpandIcon open={open} transitionDuration={transitionDuration}>
//     <i className='ri-arrow-right-s-line' />
//   </StyledVerticalNavExpandIcon>
// )

// const VerticalMenu = ({ dictionary, scrollMenu }) => {
//   // Hooks
//   const theme = useTheme()
//   const verticalNavOptions = useVerticalNav()
//   const params = useParams()

//   // Vars
//   const { isBreakpointReached, transitionDuration } = verticalNavOptions
//   const { lang: locale } = params
//   const ScrollWrapper = isBreakpointReached ? 'div' : PerfectScrollbar

//   return (
//     // eslint-disable-next-line lines-around-comment
//     /* Custom scrollbar instead of browser scroll, remove if you want browser scroll only */
//     <ScrollWrapper
//       {...(isBreakpointReached
//         ? {
//             className: 'bs-full overflow-y-auto overflow-x-hidden',
//             onScroll: container => scrollMenu(container, false)
//           }
//         : {
//             options: { wheelPropagation: false, suppressScrollX: true },
//             onScrollY: container => scrollMenu(container, true)
//           })}
//     >
//       {/* Incase you also want to scroll NavHeader to scroll with Vertical Menu, remove NavHeader from above and paste it below this comment */}
//       {/* Vertical Menu */}
//       <Menu
//         popoutMenuOffset={{ mainAxis: 17 }}
//         menuItemStyles={menuItemStyles(verticalNavOptions, theme)}
//         renderExpandIcon={({ open }) => <RenderExpandIcon open={open} transitionDuration={transitionDuration} />}
//         renderExpandedMenuItemIcon={{ icon: <i className='ri-home-smile-line' /> }}
//         menuSectionStyles={menuSectionStyles(verticalNavOptions, theme)}
//       >
//         <MenuItem
//           href={`/${locale}/dashboards/crm`}
//           icon={<i className='ri-dashboard-line' style={{ fontSize: '19px' }} />}
//         >
//           Dashboard
//           {dictionary['navigation'].dashboard}
//         </MenuItem>
//         {/* <SubMenu
//           label={dictionary['navigation'].dashboards}
//           icon={<i className='ri-home-smile-line' />}
//           suffix={<Chip label='5' size='small' color='error' />}
//         >
//           <MenuItem href={`/${locale}/dashboards/crm`}>{dictionary['navigation'].crm}</MenuItem>
//           <MenuItem href={`/${locale}/dashboards/analytics`}>{dictionary['navigation'].analytics}</MenuItem>
//           <MenuItem href={`/${locale}/dashboards/ecommerce`}>{dictionary['navigation'].eCommerce}</MenuItem>
//           <MenuItem href={`/${locale}/dashboards/academy`}>{dictionary['navigation'].academy}</MenuItem>
//           <MenuItem href={`/${locale}/dashboards/logistics`}>{dictionary['navigation'].logistics}</MenuItem>
//         </SubMenu> */}

//         {/* <SubMenu label={dictionary['navigation'].assetManagement} icon={<i className='ri-file-copy-line' />}> */}
//         <SubMenu label={dictionary['navigation'].assetManagement} icon={<i className='ri-pie-chart-line' />}>
//           {/* <MenuItem href='/asset-managements/add-asset' target='_blank'>
//             {dictionary['navigation'].addAsset}
//           </MenuItem> */}
//            <MenuItem href={`/${locale}/asset-managements/add-asset`}>{dictionary['navigation'].addAsset}</MenuItem>
//           <MenuItem href={`/${locale}/asset-managements/asset-list`}>{dictionary['navigation'].assetList}</MenuItem>
//            <MenuItem href={`/${locale}/asset-managements/genrate-sticker`}>{dictionary['navigation'].genrateSticker}</MenuItem>
//            <MenuItem href={`/${locale}/asset-managements/asset-transfer`}>{dictionary['navigation'].assetTransfer}</MenuItem>
//             <MenuItem href={`/${locale}/asset-managements/discard-sell`}>{dictionary['navigation'].discardSell}</MenuItem>

//            <MenuItem href={`/${locale}/asset-managements/transfer-approval`}>{dictionary['navigation'].transferApproval}</MenuItem>
//         </SubMenu>

//         {/* <SubMenu label={dictionary['navigation'].ticket} icon={<Ticket width={22} height={22} />}> */}
//         <SubMenu
//           label={dictionary['navigation'].ticket}
//           icon={<i className='ri-ticket-line' style={{ fontSize: '22px' }} />}
//         >
//           {/* <MenuItem href='/ticket/add-ticket' target='_blank'>
//             {dictionary['navigation'].addTicket}
//           </MenuItem> */}

//             <MenuItem href={`/${locale}/ticket/ticket-list`}>{dictionary['navigation'].ticketList}</MenuItem>
//               {/* <MenuItem href={`/${locale}/ticket/ticket-summary`}>{dictionary['navigation'].ticketSummary}</MenuItem> */}
//           <MenuItem href='/ticket/pending-ticket' target='_blank'>
//             {dictionary['navigation'].pendingTicket}
//           </MenuItem>
//           <MenuItem href='/ticket/pending-approval' target='_blank'>
//             {dictionary['navigation'].pendingForApporval}
//           </MenuItem>
//         </SubMenu>

//         {/* <SubMenu label={dictionary['navigation'].assetAudit} icon={<NotebookPen width={20} height={20} />}> */}
//         <SubMenu
//           label={dictionary['navigation'].assetAudit}
//           icon={<i className='ri-file-list-3-line' style={{ fontSize: '20px' }} />}
//         >
//           <MenuItem href='/assetAudit/manage-audit' target='_blank'>
//             {dictionary['navigation'].manageAudit}
//           </MenuItem>
//           <MenuItem href={`/${locale}/assetAudit/audit-config`}>{dictionary['navigation'].auditConfig}</MenuItem>
//           <MenuItem href='/assetAudit/self-audit' target='_blank'>
//             {dictionary['navigation'].selfAudit}
//           </MenuItem>
//         </SubMenu>

//         {/* <SubMenu label={dictionary['navigation'].reports} icon={<i className='ri-shield-keyhole-line' />}> */}
//         <SubMenu
//           label={dictionary['navigation'].reports}
//           icon={<i className='ri-file-chart-line' style={{ fontSize: '20px' }} />}
//         >

//   <MenuItem href={`/${locale}/assetreports/discard-report`}>{dictionary['navigation'].discardorsell}</MenuItem>
//    <MenuItem href={`/${locale}/assetreports/audit-report`}>{dictionary['navigation'].auditConfigReport}</MenuItem>
//     <MenuItem href={`/${locale}/assetreports/transfer-report`}>{dictionary['navigation'].transferReport}</MenuItem>
//             {/* <MenuItem href={`/${locale}/pages/assetreports/asset-report1`} target='_blank'>
//               {dictionary['navigation'].assetreport1}
//             </MenuItem> */}

//         </SubMenu>

//         {/* <SubMenu label={dictionary['navigation'].masters} icon={<GraduationCap width={22} height={22} />}> */}
//         <SubMenu
//           label={dictionary['navigation'].masters}
//           icon={<i className='ri-database-line' style={{ fontSize: '22px' }} />}
//         >
//           {/* <MenuItem href='/masters/asset-category' target='_blank'>
//             {dictionary['navigation'].assetCategory}
//           </MenuItem> */}
//            <MenuItem href={`/${locale}/masters/asset-category`}>{dictionary['navigation'].assetCategory}</MenuItem>
//           {/* <MenuItem href='/masters/asset-location' target='_blank'>
//             {dictionary['navigation'].assetLocation}
//           </MenuItem> */}
//            <MenuItem href={`/${locale}/masters/asset-location`}>{dictionary['navigation'].assetLocation}</MenuItem>
//           {/* <MenuItem href='/masters/asset-status' target='_blank'>
//             {dictionary['navigation'].assetStatus}
//           </MenuItem> */}
//            <MenuItem href={`/${locale}/masters/asset-status`}>{dictionary['navigation'].assetStatus}</MenuItem>
//           {/* <MenuItem href='/masters/asset-condition' target='_blank'>
//             {dictionary['navigation'].assetCondition}
//           </MenuItem> */}
//            <MenuItem href={`/${locale}/masters/asset-condition`}>{dictionary['navigation'].assetCondition}</MenuItem>
//           {/* <MenuItem href='/masters/asset-department' target='_blank'>
//             {dictionary['navigation'].assetDepartment}
//           </MenuItem> */}
//            <MenuItem href={`/${locale}/masters/asset-department`}>{dictionary['navigation'].assetDepartment}</MenuItem>
//           {/* <MenuItem href='/masters/asset-vendor' target='_blank'>
//             {dictionary['navigation'].assetVendor}
//           </MenuItem> */}
//            <MenuItem href={`/${locale}/masters/asset-vendor`}>{dictionary['navigation'].assetVendor}</MenuItem>
//           {/* <MenuItem href='/masters/asset-brand' target='_blank'>
//             {dictionary['navigation'].assetBrand}
//           </MenuItem> */}
//            <MenuItem href={`/${locale}/masters/asset-brand`}>{dictionary['navigation'].assetBrand}</MenuItem>
//           {/* <MenuItem href='/masters/asset-modal' target='_blank'>
//             {dictionary['navigation'].assetModal}
//           </MenuItem> */}
//            <MenuItem href={`/${locale}/masters/asset-modal`}>{dictionary['navigation'].assetModal}</MenuItem>
//           {/* <MenuItem href='/masters/tax-master' target='_blank'>
//             {dictionary['navigation'].taxMaster}
//           </MenuItem> */}
//            <MenuItem href={`/${locale}/masters/tax-master`}>{dictionary['navigation'].taxMaster}</MenuItem>
//             {/* <MenuItem href={`/${locale}/masters/menu-master`}>{dictionary['navigation'].menuMaster}</MenuItem> */}
//               <MenuItem href={`/${locale}/masters/user-role`}>{dictionary['navigation'].userRole}</MenuItem>
//                  <MenuItem href={`/${locale}/masters/user-master`}>{dictionary['navigation'].userMaster}</MenuItem>

//         </SubMenu>
//  <SubMenu
//           label={dictionary['navigation'].config}
//           icon={<i className='ri-file-chart-line' style={{ fontSize: '20px' }} />}
//         >

//   <MenuItem href={`/${locale}/config/menu-master`}>{dictionary['navigation'].menuMaster}</MenuItem>
//             {/* <MenuItem href={`/${locale}/pages/assetreports/asset-report1`} target='_blank'>
//               {dictionary['navigation'].assetreport1}
//             </MenuItem> */}

//         </SubMenu>
//         {/* <SubMenu label={dictionary['navigation'].frontPages} icon={<i className='ri-file-copy-line' />}>
//           <MenuItem href='/front-pages/landing-page' target='_blank'>
//             {dictionary['navigation'].landing}
//           </MenuItem>
//           <MenuItem href='/front-pages/pricing' target='_blank'>
//             {dictionary['navigation'].pricing}
//           </MenuItem>
//           <MenuItem href='/front-pages/payment' target='_blank'>
//             {dictionary['navigation'].payment}
//           </MenuItem>
//           <MenuItem href='/front-pages/checkout' target='_blank'>
//             {dictionary['navigation'].checkout}
//           </MenuItem>
//           <MenuItem href='/front-pages/help-center' target='_blank'>
//             {dictionary['navigation'].helpCenter}
//           </MenuItem>
//         </SubMenu> */}
//         {/* <MenuSection label={dictionary['navigation'].appsPages}>
//           <SubMenu label={dictionary['navigation'].eCommerce} icon={<i className='ri-shopping-bag-3-line' />}>
//             <MenuItem href={`/${locale}/apps/ecommerce/dashboard`}>{dictionary['navigation'].dashboard}</MenuItem>
//             <SubMenu label={dictionary['navigation'].products}>
//               <MenuItem href={`/${locale}/apps/ecommerce/products/list`}>{dictionary['navigation'].list}</MenuItem>
//               <MenuItem href={`/${locale}/apps/ecommerce/products/add`}>{dictionary['navigation'].add}</MenuItem>
//               <MenuItem href={`/${locale}/apps/ecommerce/products/category`}>
//                 {dictionary['navigation'].category}
//               </MenuItem>
//             </SubMenu>
//             <SubMenu label={dictionary['navigation'].orders}>
//               <MenuItem href={`/${locale}/apps/ecommerce/orders/list`}>{dictionary['navigation'].list}</MenuItem>
//               <MenuItem
//                 href={`/${locale}/apps/ecommerce/orders/details/5434`}
//                 exactMatch={false}
//                 activeUrl='/apps/ecommerce/orders/details'
//               >
//                 {dictionary['navigation'].details}
//               </MenuItem>
//             </SubMenu>
//             <SubMenu label={dictionary['navigation'].customers}>
//               <MenuItem href={`/${locale}/apps/ecommerce/customers/list`}>{dictionary['navigation'].list}</MenuItem>
//               <MenuItem
//                 href={`/${locale}/apps/ecommerce/customers/details/879861`}
//                 exactMatch={false}
//                 activeUrl='/apps/ecommerce/customers/details'
//               >
//                 {dictionary['navigation'].details}
//               </MenuItem>
//             </SubMenu>
//             <MenuItem href={`/${locale}/apps/ecommerce/manage-reviews`}>
//               {dictionary['navigation'].manageReviews}
//             </MenuItem>
//             <MenuItem href={`/${locale}/apps/ecommerce/referrals`}>{dictionary['navigation'].referrals}</MenuItem>
//             <MenuItem href={`/${locale}/apps/ecommerce/settings`}>{dictionary['navigation'].settings}</MenuItem>
//           </SubMenu>
//           <SubMenu label={dictionary['navigation'].academy} icon={<i className='ri-graduation-cap-line' />}>
//             <MenuItem href={`/${locale}/apps/academy/dashboard`}>{dictionary['navigation'].dashboard}</MenuItem>
//             <MenuItem href={`/${locale}/apps/academy/my-courses`}>{dictionary['navigation'].myCourses}</MenuItem>
//             <MenuItem href={`/${locale}/apps/academy/course-details`}>
//               {dictionary['navigation'].courseDetails}
//             </MenuItem>
//           </SubMenu>
//           <SubMenu label={dictionary['navigation'].logistics} icon={<i className='ri-car-line' />}>
//             <MenuItem href={`/${locale}/apps/logistics/dashboard`}>{dictionary['navigation'].dashboard}</MenuItem>
//             <MenuItem href={`/${locale}/apps/logistics/fleet`}>{dictionary['navigation'].fleet}</MenuItem>
//           </SubMenu>
//           <MenuItem
//             href={`/${locale}/apps/email`}
//             icon={<i className='ri-mail-open-line' />}
//             exactMatch={false}
//             activeUrl='/apps/email'
//           >
//             {dictionary['navigation'].email}
//           </MenuItem>
//           <MenuItem href={`/${locale}/apps/chat`} icon={<i className='ri-wechat-line' />}>
//             {dictionary['navigation'].chat}
//           </MenuItem>
//           <MenuItem href={`/${locale}/apps/calendar`} icon={<i className='ri-calendar-line' />}>
//             {dictionary['navigation'].calendar}
//           </MenuItem>
//           <MenuItem href={`/${locale}/apps/kanban`} icon={<i className='ri-drag-drop-line' />}>
//             {dictionary['navigation'].kanban}
//           </MenuItem>
//           <SubMenu label={dictionary['navigation'].invoice} icon={<i className='ri-bill-line' />}>
//             <MenuItem href={`/${locale}/apps/invoice/list`}>{dictionary['navigation'].list}</MenuItem>
//             <MenuItem
//               href={`/${locale}/apps/invoice/preview/4987`}
//               exactMatch={false}
//               activeUrl='/apps/invoice/preview'
//             >
//               {dictionary['navigation'].preview}
//             </MenuItem>
//             <MenuItem href={`/${locale}/apps/invoice/edit/4987`} exactMatch={false} activeUrl='/apps/invoice/edit'>
//               {dictionary['navigation'].edit}
//             </MenuItem>
//             <MenuItem href={`/${locale}/apps/invoice/add`}>{dictionary['navigation'].add}</MenuItem>
//           </SubMenu>
//           <SubMenu label={dictionary['navigation'].user} icon={<i className='ri-user-line' />}>
//             <MenuItem href={`/${locale}/apps/user/list`}>{dictionary['navigation'].list}</MenuItem>
//             <MenuItem href={`/${locale}/apps/user/view`}>{dictionary['navigation'].view}</MenuItem>
//           </SubMenu>
//           <SubMenu label={dictionary['navigation'].rolesPermissions} icon={<i className='ri-lock-2-line' />}>
//             <MenuItem href={`/${locale}/apps/roles`}>{dictionary['navigation'].roles}</MenuItem>
//             <MenuItem href={`/${locale}/apps/permissions`}>{dictionary['navigation'].permissions}</MenuItem>
//           </SubMenu>
//           <SubMenu label={dictionary['navigation'].pages} icon={<i className='ri-layout-left-line' />}>
//             <MenuItem href={`/${locale}/pages/user-profile`}>{dictionary['navigation'].userProfile}</MenuItem>
//             <MenuItem href={`/${locale}/pages/account-settings`}>{dictionary['navigation'].accountSettings}</MenuItem>
//             <MenuItem href={`/${locale}/pages/faq`}>{dictionary['navigation'].faq}</MenuItem>
//             <MenuItem href={`/${locale}/pages/pricing`}>{dictionary['navigation'].pricing}</MenuItem>
//             <SubMenu label={dictionary['navigation'].miscellaneous}>
//               <MenuItem href={`/${locale}/pages/misc/coming-soon`} target='_blank'>
//                 {dictionary['navigation'].comingSoon}
//               </MenuItem>
//               <MenuItem href={`/${locale}/pages/misc/under-maintenance`} target='_blank'>
//                 {dictionary['navigation'].underMaintenance}
//               </MenuItem>
//               <MenuItem href={`/${locale}/pages/misc/404-not-found`} target='_blank'>
//                 {dictionary['navigation'].pageNotFound404}
//               </MenuItem>
//               <MenuItem href={`/${locale}/pages/misc/401-not-authorized`} target='_blank'>
//                 {dictionary['navigation'].notAuthorized401}
//               </MenuItem>
//             </SubMenu>
//           </SubMenu>
//           <SubMenu label={dictionary['navigation'].authPages} icon={<i className='ri-shield-keyhole-line' />}>
//             <SubMenu label={dictionary['navigation'].login}>
//               <MenuItem href={`/${locale}/pages/auth/login-v1`} target='_blank'>
//                 {dictionary['navigation'].loginV1}
//               </MenuItem>
//               <MenuItem href={`/${locale}/pages/auth/login-v2`} target='_blank'>
//                 {dictionary['navigation'].loginV2}
//               </MenuItem>
//             </SubMenu>
//             <SubMenu label={dictionary['navigation'].register}>
//               <MenuItem href={`/${locale}/pages/auth/register-v1`} target='_blank'>
//                 {dictionary['navigation'].registerV1}
//               </MenuItem>
//               <MenuItem href={`/${locale}/pages/auth/register-v2`} target='_blank'>
//                 {dictionary['navigation'].registerV2}
//               </MenuItem>
//               <MenuItem href={`/${locale}/pages/auth/register-multi-steps`} target='_blank'>
//                 {dictionary['navigation'].registerMultiSteps}
//               </MenuItem>
//             </SubMenu>
//             <SubMenu label={dictionary['navigation'].verifyEmail}>
//               <MenuItem href={`/${locale}/pages/auth/verify-email-v1`} target='_blank'>
//                 {dictionary['navigation'].verifyEmailV1}
//               </MenuItem>
//               <MenuItem href={`/${locale}/pages/auth/verify-email-v2`} target='_blank'>
//                 {dictionary['navigation'].verifyEmailV2}
//               </MenuItem>
//             </SubMenu>
//             <SubMenu label={dictionary['navigation'].forgotPassword}>
//               <MenuItem href={`/${locale}/pages/auth/forgot-password-v1`} target='_blank'>
//                 {dictionary['navigation'].forgotPasswordV1}
//               </MenuItem>
//               <MenuItem href={`/${locale}/pages/auth/forgot-password-v2`} target='_blank'>
//                 {dictionary['navigation'].forgotPasswordV2}
//               </MenuItem>
//             </SubMenu>
//             <SubMenu label={dictionary['navigation'].resetPassword}>
//               <MenuItem href={`/${locale}/pages/auth/reset-password-v1`} target='_blank'>
//                 {dictionary['navigation'].resetPasswordV1}
//               </MenuItem>
//               <MenuItem href={`/${locale}/pages/auth/reset-password-v2`} target='_blank'>
//                 {dictionary['navigation'].resetPasswordV2}
//               </MenuItem>
//             </SubMenu>
//             <SubMenu label={dictionary['navigation'].twoSteps}>
//               <MenuItem href={`/${locale}/pages/auth/two-steps-v1`} target='_blank'>
//                 {dictionary['navigation'].twoStepsV1}
//               </MenuItem>
//               <MenuItem href={`/${locale}/pages/auth/two-steps-v2`} target='_blank'>
//                 {dictionary['navigation'].twoStepsV2}
//               </MenuItem>
//             </SubMenu>
//           </SubMenu>
//           <SubMenu label={dictionary['navigation'].wizardExamples} icon={<i className='ri-git-commit-line' />}>
//             <MenuItem href={`/${locale}/pages/wizard-examples/checkout`}>{dictionary['navigation'].checkout}</MenuItem>
//             <MenuItem href={`/${locale}/pages/wizard-examples/property-listing`}>
//               {dictionary['navigation'].propertyListing}
//             </MenuItem>
//             <MenuItem href={`/${locale}/pages/wizard-examples/create-deal`}>
//               {dictionary['navigation'].createDeal}
//             </MenuItem>
//           </SubMenu>
//           <MenuItem href={`/${locale}/pages/dialog-examples`} icon={<i className='ri-tv-2-line' />}>
//             {dictionary['navigation'].dialogExamples}
//           </MenuItem>
//           <SubMenu label={dictionary['navigation'].widgetExamples} icon={<i className='ri-bar-chart-box-line' />}>
//             <MenuItem href={`/${locale}/pages/widget-examples/basic`}>{dictionary['navigation'].basic}</MenuItem>
//             <MenuItem href={`/${locale}/pages/widget-examples/advanced`}>{dictionary['navigation'].advanced}</MenuItem>
//             <MenuItem href={`/${locale}/pages/widget-examples/statistics`}>
//               {dictionary['navigation'].statistics}
//             </MenuItem>
//             <MenuItem href={`/${locale}/pages/widget-examples/charts`}>{dictionary['navigation'].charts}</MenuItem>
//             <MenuItem href={`/${locale}/pages/widget-examples/gamification`}>
//               {dictionary['navigation'].gamification}
//             </MenuItem>
//             <MenuItem href={`/${locale}/pages/widget-examples/actions`}>{dictionary['navigation'].actions}</MenuItem>
//           </SubMenu>
//         </MenuSection>
//         <MenuSection label={dictionary['navigation'].formsAndTables}>
//           <MenuItem href={`/${locale}/forms/form-layouts`} icon={<i className='ri-layout-4-line' />}>
//             {dictionary['navigation'].formLayouts}
//           </MenuItem>
//           <MenuItem href={`/${locale}/forms/form-validation`} icon={<i className='ri-checkbox-multiple-line' />}>
//             {dictionary['navigation'].formValidation}
//           </MenuItem>
//           <MenuItem href={`/${locale}/forms/form-wizard`} icon={<i className='ri-git-commit-line' />}>
//             {dictionary['navigation'].formWizard}
//           </MenuItem>
//           <MenuItem href={`/${locale}/react-table`} icon={<i className='ri-table-alt-line' />}>
//             {dictionary['navigation'].reactTable}
//           </MenuItem>
//           <MenuItem
//             href={`${process.env.NEXT_PUBLIC_DOCS_URL}/docs/user-interface/form-elements`}
//             suffix={<i className='ri-external-link-line text-xl' />}
//             target='_blank'
//             icon={<i className='ri-radio-button-line' />}
//           >
//             {dictionary['navigation'].formELements}
//           </MenuItem>
//           <MenuItem
//             href={`${process.env.NEXT_PUBLIC_DOCS_URL}/docs/user-interface/mui-table`}
//             suffix={<i className='ri-external-link-line text-xl' />}
//             target='_blank'
//             icon={<i className='ri-table-2' />}
//           >
//             {dictionary['navigation'].muiTables}
//           </MenuItem>
//         </MenuSection>
//         <MenuSection label={dictionary['navigation'].chartsMisc}>
//           <SubMenu label={dictionary['navigation'].charts} icon={<i className='ri-bar-chart-2-line' />}>
//             <MenuItem href={`/${locale}/charts/apex-charts`}>{dictionary['navigation'].apex}</MenuItem>
//             <MenuItem href={`/${locale}/charts/recharts`}>{dictionary['navigation'].recharts}</MenuItem>
//           </SubMenu>
//           <MenuItem
//             href={`${process.env.NEXT_PUBLIC_DOCS_URL}/docs/user-interface/foundation`}
//             suffix={<i className='ri-external-link-line text-xl' />}
//             target='_blank'
//             icon={<i className='ri-pantone-line' />}
//           >
//             {dictionary['navigation'].foundation}
//           </MenuItem>
//           <MenuItem
//             href={`${process.env.NEXT_PUBLIC_DOCS_URL}/docs/user-interface/components`}
//             suffix={<i className='ri-external-link-line text-xl' />}
//             target='_blank'
//             icon={<i className='ri-toggle-line' />}
//           >
//             {dictionary['navigation'].components}
//           </MenuItem>
//           <MenuItem
//             href={`${process.env.NEXT_PUBLIC_DOCS_URL}/docs/menu-examples/overview`}
//             suffix={<i className='ri-external-link-line text-xl' />}
//             target='_blank'
//             icon={<i className='ri-menu-search-line' />}
//           >
//             {dictionary['navigation'].menuExamples}
//           </MenuItem>
//           <MenuItem
//             href='https://pixinvent.ticksy.com'
//             suffix={<i className='ri-external-link-line text-xl' />}
//             target='_blank'
//             icon={<i className='ri-lifebuoy-line' />}
//           >
//             {dictionary['navigation'].raiseSupport}
//           </MenuItem>
//           <MenuItem
//             href='https://demos.pixinvent.com/materialize-nextjs-admin-template/documentation'
//             suffix={<i className='ri-external-link-line text-xl' />}
//             target='_blank'
//             icon={<i className='ri-book-line' />}
//           >
//             {dictionary['navigation'].documentation}
//           </MenuItem>
//           <SubMenu label={dictionary['navigation'].others} icon={<i className='ri-more-line' />}>
//             <MenuItem suffix={<Chip label='New' size='small' color='info' />}>
//               {dictionary['navigation'].itemWithBadge}
//             </MenuItem>
//             <MenuItem
//               href='https://pixinvent.com'
//               target='_blank'
//               suffix={<i className='ri-external-link-line text-xl' />}
//             >
//               {dictionary['navigation'].externalLink}
//             </MenuItem>
//             <SubMenu label={dictionary['navigation'].menuLevels}>
//               <MenuItem>{dictionary['navigation'].menuLevel2}</MenuItem>
//               <SubMenu label={dictionary['navigation'].menuLevel2}>
//                 <MenuItem>{dictionary['navigation'].menuLevel3}</MenuItem>
//                 <MenuItem>{dictionary['navigation'].menuLevel3}</MenuItem>
//               </SubMenu>
//             </SubMenu>
//             <MenuItem disabled>{dictionary['navigation'].disabledMenu}</MenuItem>
//           </SubMenu>
//         </MenuSection> */}
//       </Menu>

//       {/* <Menu
//         popoutMenuOffset={{ mainAxis: 17 }}
//         menuItemStyles={menuItemStyles(verticalNavOptions, theme)}
//         renderExpandIcon={({ open }) => <RenderExpandIcon open={open} transitionDuration={transitionDuration} />}
//         renderExpandedMenuItemIcon={{ icon: <i className='ri-circle-fill' /> }}
//         menuSectionStyles={menuSectionStyles(verticalNavOptions, theme)}
//       >
//         <GenerateVerticalMenu menuData={menuData(dictionary, params)} />
//       </Menu> */}
//     </ScrollWrapper>
//   )
// }

// export default VerticalMenu

// Next Imports

// import { useParams } from 'next/navigation'
// import { useEffect, useState } from 'react'

// // MUI Imports
// import { useTheme } from '@mui/material/styles'
// import Chip from '@mui/material/Chip'

// // Third-party Imports
// import PerfectScrollbar from 'react-perfect-scrollbar'

// // Component Imports
// import { Menu, SubMenu, MenuItem, MenuSection } from '@menu/vertical-menu'

// // Hook Imports
// import useVerticalNav from '@menu/hooks/useVerticalNav'

// // Styled Component Imports
// import StyledVerticalNavExpandIcon from '@menu/styles/vertical/StyledVerticalNavExpandIcon'

// // Style Imports
// import menuItemStyles from '@core/styles/vertical/menuItemStyles'
// import menuSectionStyles from '@core/styles/vertical/menuSectionStyles'
// import axiosInstance from '@/utils/axiosinstance'

// // Axios Imports

// const RenderExpandIcon = ({ open, transitionDuration }) => (
//   <StyledVerticalNavExpandIcon open={open} transitionDuration={transitionDuration}>
//     <i className='ri-arrow-right-s-line' />
//   </StyledVerticalNavExpandIcon>
// )

// const VerticalMenu = ({ dictionary, scrollMenu }) => {
//   // Hooks
//   const theme = useTheme()
//   const verticalNavOptions = useVerticalNav()
//   const params = useParams()

//   // State
//   const [menuData, setMenuData] = useState([])
//   const [loading, setLoading] = useState(true)

//   // Vars
//   const { isBreakpointReached, transitionDuration } = verticalNavOptions
//   const { lang: locale } = params
//   const ScrollWrapper = isBreakpointReached ? 'div' : PerfectScrollbar

//   // Fetch menu data
//   useEffect(() => {
//     const fetchMenuData = async () => {
//       try {
//         const response = await axiosInstance.get('/menu/all')
//         setMenuData(response.data.data)
//         setLoading(false)
//       } catch (error) {
//         console.error('Error fetching menu data:', error)
//         setLoading(false)
//       }
//     }

//     fetchMenuData()
//   }, [])

//   // Function to render menu items recursively
//   const renderMenuItems = (items) => {
//     return items.map((item) => {
//       if (item.permission && item.permission.length > 0) {
//         // This is a submenu with children
//         return (
//           <SubMenu
//             key={item._id}
//             label={item.menu_name}
//             icon={item.icon ? <img src={item.icon} alt={item.menu_name} style={{ width: 20, height: 20 }} /> : <i className='ri-folder-line' />}
//           >
//             {renderMenuItems(item.permission)}
//           </SubMenu>
//         )
//       } else {
//         // This is a regular menu item
//         return (
//           <MenuItem
//             key={item._id}
//             href={item.route ? `/${locale}${item.route}` : '#'}
//             icon={item.icon ? <img src={item.icon} alt={item.menu_name} style={{ width: 20, height: 20 }} /> : <i className='ri-file-line' />}
//           >
//             {item.menu_name}
//           </MenuItem>
//         )
//       }
//     })
//   }

//   if (loading) {
//     return (
//       <ScrollWrapper>
//         <Menu>
//           <MenuItem>Loading menu...</MenuItem>
//         </Menu>
//       </ScrollWrapper>
//     )
//   }

//   return (
//     <ScrollWrapper
//       {...(isBreakpointReached
//         ? {
//             className: 'bs-full overflow-y-auto overflow-x-hidden',
//             onScroll: container => scrollMenu(container, false)
//           }
//         : {
//             options: { wheelPropagation: false, suppressScrollX: true },
//             onScrollY: container => scrollMenu(container, true)
//           })}
//     >
//       <Menu
//         popoutMenuOffset={{ mainAxis: 17 }}
//         menuItemStyles={menuItemStyles(verticalNavOptions, theme)}
//         renderExpandIcon={({ open }) => <RenderExpandIcon open={open} transitionDuration={transitionDuration} />}
//         renderExpandedMenuItemIcon={{ icon: <i className='ri-circle-fill' /> }}
//         menuSectionStyles={menuSectionStyles(verticalNavOptions, theme)}
//       >
//         {renderMenuItems(menuData)}
//       </Menu>
//     </ScrollWrapper>
//   )
// }

// export default VerticalMenu

// ------------------------------------------------------------Start Code-----------------------------------------------------------------------------


// 'use client'

// import { useEffect, useState } from 'react'
// import { useParams } from 'next/navigation'
// import { useTheme } from '@mui/material/styles'
// import PerfectScrollbar from 'react-perfect-scrollbar'
// import { Menu, SubMenu, MenuItem } from '@menu/vertical-menu'
// import StyledVerticalNavExpandIcon from '@menu/styles/vertical/StyledVerticalNavExpandIcon'
// import menuItemStyles from '@core/styles/vertical/menuItemStyles'
// import menuSectionStyles from '@core/styles/vertical/menuSectionStyles'
// import axiosInstance from '@/utils/axiosinstance'
// import useVerticalNav from '@menu/hooks/useVerticalNav'

// const RenderExpandIcon = ({ open, transitionDuration }) => (
//   <StyledVerticalNavExpandIcon open={open} transitionDuration={transitionDuration}>
//     <i className='ri-arrow-right-s-line' />
//   </StyledVerticalNavExpandIcon>
// )

// const VerticalMenu = ({ dictionary, scrollMenu }) => {
//   const theme = useTheme()
//   const verticalNavOptions = useVerticalNav()
//   const { lang: locale } = useParams()
//   const [menuData, setMenuData] = useState([])
//   const [loading, setLoading] = useState(true)

//   const { isBreakpointReached, transitionDuration } = verticalNavOptions
//   const ScrollWrapper = isBreakpointReached ? 'div' : PerfectScrollbar

//   useEffect(() => {
//     const fetchMenuData = async () => {
//       try {
//         const response = await axiosInstance.get('/menu/all')
//         const allMenus = response.data.data

//         // Get and validate permissions from localStorage
//         let menuPerms = []

//         try {

//           const raw = localStorage.getItem('menu_perm')

//           if (raw && raw !== 'undefined') {
//             menuPerms = JSON.parse(raw)

//             if (!Array.isArray(menuPerms)) {
//               console.warn('menu_perm is not an array, resetting to empty array')
//               menuPerms = []
//             }
//           }
//         } catch (err) {
//           console.error('Error parsing menu_perm:', err)
//           menuPerms = []
//         }

//         // Fallback to all menu IDs if no permissions exist
//         if (menuPerms.length === 0) {
//           menuPerms = allMenus.map(menu => menu._id)
//           allMenus.forEach(menu => {
//             if (menu.permission?.length > 0) {
//               menuPerms.push(...menu.permission.map(sub => sub._id))
//             }
//           })
//         }

//         const filterMenusByPermission = menus => {
//           return menus
//             .map(menu => {
//               const isMenuAllowed = menuPerms.includes(menu._id)
//               const filteredChildren = menu.permission ? filterMenusByPermission(menu.permission) : []
//               const shouldShow = isMenuAllowed || filteredChildren.length > 0

//               return shouldShow
//                 ? {
//                     ...menu,
//                     permission: filteredChildren
//                   }
//                 : null
//             })
//             .filter(Boolean)
//         }

//         const filteredMenus = filterMenusByPermission(allMenus)
//         const menuDataToSet = filteredMenus.length > 0 ? filteredMenus : allMenus

//         setMenuData(menuDataToSet)

//         if (typeof window !== 'undefined') {
//           localStorage.setItem('menuData', JSON.stringify(menuDataToSet))
//         }

//         setLoading(false)
//       } catch (error) {
//         console.error('Error fetching menu data:', error)
//         setLoading(false)
//       }
//     }

//     fetchMenuData()
//   }, [])

//   const renderMenuItems = items => {
//     return items.map(item => {
//       if (item.permission?.length > 0) {
//         return (
//           <SubMenu
//             key={item._id}
//             label={item.menu_name}
//             icon={
//               item.icon ? (
//                 <img src={item.icon} alt='' style={{ width: 20, height: 20 }} />
//               ) : (
//                 <i className='ri-folder-line' />
//               )
//             }
//           >
//             {renderMenuItems(item.permission)}
//           </SubMenu>
//         )
//       }

//       return (
//         <MenuItem
//           key={item._id}
//           href={item.route ? `/${locale}${item.route}` : '#'}
//           icon={
//             item.icon ? (
//               <img src={item.icon} alt='' style={{ width: 20, height: 20 }} />
//             ) : (
//               <i className='ri-file-line' />
//             )
//           }
//         >
//           {item.menu_name}
//         </MenuItem>
//       )
//     })
//   }

//   if (loading) {
//     return (
//       <ScrollWrapper>
//         <Menu>
//           <MenuItem>Loading menu...</MenuItem>
//         </Menu>
//       </ScrollWrapper>
//     )
//   }

//   return (
//     <ScrollWrapper
//       {...(isBreakpointReached
//         ? {
//             className: 'bs-full overflow-y-auto',
//             onScroll: container => scrollMenu(container, false)
//           }
//         : {
//             options: { wheelPropagation: false, suppressScrollX: true },
//             onScrollY: container => scrollMenu(container, true)
//           })}
//     >
//       <Menu
//         popoutMenuOffset={{ mainAxis: 17 }}
//         menuItemStyles={menuItemStyles(verticalNavOptions, theme)}
//         menuSectionStyles={menuSectionStyles(verticalNavOptions, theme)}
//         renderExpandIcon={({ open }) => <RenderExpandIcon open={open} transitionDuration={transitionDuration} />}
//       >
//         {renderMenuItems(menuData)}
//       </Menu>
//     </ScrollWrapper>
//   )
// }

// export default VerticalMenu








'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { useTheme } from '@mui/material/styles'
import PerfectScrollbar from 'react-perfect-scrollbar'
import { Menu, SubMenu, MenuItem } from '@menu/vertical-menu'
import StyledVerticalNavExpandIcon from '@menu/styles/vertical/StyledVerticalNavExpandIcon'
import menuItemStyles from '@core/styles/vertical/menuItemStyles'
import menuSectionStyles from '@core/styles/vertical/menuSectionStyles'
import axiosInstance from '@/utils/axiosinstance'
import useVerticalNav from '@menu/hooks/useVerticalNav'
import { getCookie } from 'cookies-next'

const RenderExpandIcon = ({ open, transitionDuration }) => (
  <StyledVerticalNavExpandIcon open={open} transitionDuration={transitionDuration}>
    <i className='ri-arrow-right-s-line' />
  </StyledVerticalNavExpandIcon>
)

const VerticalMenu = ({ dictionary, scrollMenu }) => {
  const theme = useTheme()
  const verticalNavOptions = useVerticalNav()
  const { lang: locale } = useParams()
  const [menuData, setMenuData] = useState([])
  const [loading, setLoading] = useState(true)

  const { isBreakpointReached, transitionDuration } = verticalNavOptions
  const ScrollWrapper = isBreakpointReached ? 'div' : PerfectScrollbar

  useEffect(() => {
    const fetchMenuData = async () => {
      try {
        const response = await axiosInstance.get('/menu/all')
        const allMenus = response.data.data || []

        // Get and validate permissions from cookie
        let menuPerms = []
        let isAdmin = false

        try {
          const userDataRaw = getCookie('userData')
          const menuPermRaw = getCookie('menu_perm')

          if (userDataRaw) {
            const userData = JSON.parse(userDataRaw)
            // isAdmin = userData?.isAdmin || false
           isAdmin = userData?.isAdmin === true


          }

          if (menuPermRaw && menuPermRaw !== 'undefined') {
            menuPerms = JSON.parse(menuPermRaw)
            if (!Array.isArray(menuPerms)) {
              console.warn('menu_perm is not an array, resetting to empty array')
              menuPerms = []
            }
          }
        } catch (err) {
          console.error('Error parsing cookie data:', err)
          menuPerms = []
        }

        // If user is admin, show all menus
        if (isAdmin) {
          setMenuData(allMenus)
        } else {
          // Filter menus based on permissions
          const filterMenusByPermission = (menus) => {
            return menus
              .map(menu => {
                const isMenuAllowed = menuPerms.includes(menu._id)
                const filteredChildren = menu.permission ? filterMenusByPermission(menu.permission) : []
                const shouldShow = isMenuAllowed || filteredChildren.length > 0

                return shouldShow
                  ? {
                      ...menu,
                      permission: filteredChildren
                    }
                  : null
              })
              .filter(Boolean)
          }

          const filteredMenus = filterMenusByPermission(allMenus)
          setMenuData(filteredMenus)
        }

        // Store menu data in localStorage for offline access (optional)
        // if (typeof window !== 'undefined') {
        //   localStorage.setItem('menuData', JSON.stringify(menuData))
        // }

        setLoading(false)
      } catch (error) {
        console.error('Error fetching menu data:', error)
        setLoading(false)
      }
    }

    fetchMenuData()
  }, [])

  const renderMenuItems = items => {
    return items.map(item => {
      if (item.permission?.length > 0) {
        return (
          <SubMenu
            key={item._id}
            label={item.menu_name}
            icon={
              item.icon ? (
                <img src={item.icon} alt='' style={{ width: 20, height: 20 }} />
              ) : (
                <i className='ri-folder-line' />
              )
            }
          >
            {renderMenuItems(item.permission)}
          </SubMenu>
        )
      }

      return (
        <MenuItem
          key={item._id}
          href={item.route ? `/${locale}${item.route}` : '#'}
          icon={
            item.icon ? (
              <img src={item.icon} alt='' style={{ width: 20, height: 20 }} />
            ) : (
              <i className='ri-file-line' />
            )
          }
        >
          {item.menu_name}
        </MenuItem>
      )
    })
  }

  if (loading) {
    return (
      <ScrollWrapper>
        <Menu>
          <MenuItem>Loading menu...</MenuItem>
        </Menu>
      </ScrollWrapper>
    )
  }

  return (
    <ScrollWrapper
      {...(isBreakpointReached
        ? {
            className: 'bs-full overflow-y-auto',
            onScroll: container => scrollMenu(container, false)
          }
        : {
            options: { wheelPropagation: false, suppressScrollX: true },
            onScrollY: container => scrollMenu(container, true)
          })}
    >
      <Menu
        popoutMenuOffset={{ mainAxis: 17 }}
        menuItemStyles={menuItemStyles(verticalNavOptions, theme)}
        menuSectionStyles={menuSectionStyles(verticalNavOptions, theme)}
        renderExpandIcon={({ open }) => <RenderExpandIcon open={open} transitionDuration={transitionDuration} />}
      >
        {renderMenuItems(menuData)}
      </Menu>
    </ScrollWrapper>
  )
}

export default VerticalMenu

// ---------------------------------------------------------END CODE---------------------------------------------------------


