// 'use client'

// import Grid from '@mui/material/Grid'
// import CardStatVertical from '@components/card-statistics/Vertical'

// const DashboardCards = ({ data }) => {
//   return (
//     <>
//       <Grid item xs={12} sm={3} md={2}>
//         <CardStatVertical
//           stats={data.total_asset}
//           title='Total Assets'
//           trendNumber='22%'
//           chipText='Last 4 Month'
//           avatarColor='primary'
//           avatarIcon='ri-database-2-line'
//           avatarSkin='light'
//           chipColor='secondary'
//         />
//       </Grid>
//       <Grid item xs={12} sm={3} md={2}>
//         <CardStatVertical
//           stats={data.total_tickets}
//           title='Total Tickets'
//           trendNumber='12%'
//           chipText='Last 6 Months'
//           avatarColor='warning'
//           avatarIcon='ri-ticket-line'
//           avatarSkin='light'
//           chipColor='secondary'
//         />
//       </Grid>
//       <Grid item xs={12} sm={3} md={2}>
//         <CardStatVertical
//           stats={data.total_audit}
//           title='Total Audits'
//           trendNumber='18%'
//           chipText='Last 2 Months'
//           avatarColor='info'
//           avatarIcon='ri-search-eye-line'
//           avatarSkin='light'
//           chipColor='secondary'
//         />
//       </Grid>
//       <Grid item xs={12} sm={3} md={2}>
//         <CardStatVertical
//           stats={data.total_discard}
//           title='Total Discards'
//           trendNumber='5%'
//           chipText='Last 1 Month'
//           avatarColor='error'
//           avatarIcon='ri-delete-bin-line'
//           avatarSkin='light'
//           chipColor='secondary'
//         />
//       </Grid>
//     </>
//   )
// }

// export default DashboardCards



'use client'

import Grid from '@mui/material/Grid'

import CardStatVertical from '@components/card-statistics/Vertical'

const DashboardCards = ({ data }) => {
  return (
    <Grid container spacing={4}>
      <Grid item xs={12} sm={6} md={3}>
        <CardStatVertical
          stats={data.total_asset}
          title='Total Assets'
          trendNumber='22%'
          chipText='Last 4 Month'
          avatarColor='primary'
          avatarIcon='ri-database-2-line'
          avatarSkin='light'
          chipColor='secondary'
        />
      </Grid>

      <Grid item xs={12} sm={6} md={3}>
        <CardStatVertical
          stats={data.total_tickets}
          title='Total Tickets'
          trendNumber='12%'
          chipText='Last 6 Months'
          avatarColor='warning'
          avatarIcon='ri-ticket-line'
          avatarSkin='light'
          chipColor='secondary'
        />
      </Grid>

      <Grid item xs={12} sm={6} md={3}>
        <CardStatVertical
          stats={data.total_audit}
          title='Total Audits'
          trendNumber='18%'
          chipText='Last 2 Months'
          avatarColor='info'
          avatarIcon='ri-search-eye-line'
          avatarSkin='light'
          chipColor='secondary'
        />
      </Grid>

      <Grid item xs={12} sm={6} md={3}>
        <CardStatVertical
          stats={data.total_discard}
          title='Total Discards'
          trendNumber='5%'
          chipText='Last 1 Month'
          avatarColor='error'
          avatarIcon='ri-delete-bin-line'
          avatarSkin='light'
          chipColor='secondary'
        />
      </Grid>
    </Grid>
  )
}

export default DashboardCards

