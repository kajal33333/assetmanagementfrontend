'use client'

import { useEffect, useState } from 'react'
import { Button, CardContent, Grid, Modal, Box, Typography, TextField, MenuItem, Alert, Badge } from '@mui/material'
import { FaFilter } from 'react-icons/fa'
import axiosInstance from '@/utils/axiosinstance'
import { toast } from 'react-toastify'

const AssetStatusFilter = ({ onFilterApply, appliedFilters }) => {
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [error, setError] = useState(null)

  const [filters, setFilters] = useState({
    status: appliedFilters?.status || ''
  })

  const [statusOptions, setStatusOptions] = useState([])

  useEffect(() => {
    const fetchStatusOptions = async () => {
      try {
        const res = await axiosInstance.get('/status/all')
        if (res.data.status === 200) {
          setStatusOptions(res.data.data)
        } else {
          throw new Error(res.data.message || 'Failed to fetch statuses.')
        }
      } catch (err) {
        console.error('Failed to fetch status options:', err)
        setError('Failed to load status options. Please try again.')
      }
    }

    fetchStatusOptions()
  }, [])

  const handleFilterChange = e => {
    setFilters({ status: e.target.value })
    setError(null)
  }

  const handleApplyFilter = async () => {
    try {
      const activeFilters = filters.status ? { status: filters.status } : {}
      onFilterApply(activeFilters)
      setIsFilterOpen(false)
    } catch (err) {
      console.error('Apply filter error:', err)
      setError('Failed to apply filters.')
    }
  }

  const handleResetFilter = () => {
    setFilters({ status: '' })
    onFilterApply({})
    setIsFilterOpen(false)
    setError(null)
  }

  const activeFilterCount = filters.status ? 1 : 0

  return (
    <>
      <CardContent>
        {error && (
          <Alert severity='error' sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <Grid container justifyContent='flex-end'>
          <Grid item>
            <Badge
              badgeContent={activeFilterCount}
              color='primary'
              invisible={activeFilterCount === 0}
              sx={{
                '& .MuiBadge-badge': {
                  top: -5,
                  right: -5,
                  minWidth: '20px',
                  height: '20px',
                  borderRadius: '50%',
                  fontSize: '12px',
                  fontWeight: 'bold'
                }
              }}
            >
              <Button
                variant='outlined'
                startIcon={<FaFilter />}
                onClick={() => setIsFilterOpen(true)}
                sx={{
                  backgroundColor: activeFilterCount > 0 ? '#f0f0f0' : 'inherit'
                }}
              >
                Filter
              </Button>
            </Badge>
          </Grid>
        </Grid>
      </CardContent>

      <Modal open={isFilterOpen} onClose={() => setIsFilterOpen(false)}>
        <Box
          sx={{
            position: 'absolute',
            top: '10%',
            left: '50%',
            transform: 'translate(-50%, 0)',
            width: 400,
            bgcolor: 'background.paper',
            boxShadow: 24,
            p: 4,
            borderRadius: 2
          }}
        >
          <Typography variant='h6' gutterBottom>
            Filter by Status
          </Typography>

          <TextField
            select
            fullWidth
            label='Status'
            name='status'
            value={filters.status}
            onChange={handleFilterChange}
            sx={{ mt: 2 }}
          >
            <MenuItem value=''>All Status</MenuItem>
            {statusOptions.map(option => (
              <MenuItem key={option._id} value={option._id}>
                {option.status}
              </MenuItem>
            ))}
          </TextField>

          <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3, gap: 2 }}>
            <Button onClick={handleResetFilter}>Reset</Button>
            <Button color='primary' variant='contained' onClick={handleApplyFilter}>
              Apply
            </Button>
            <Button variant='outlined' color='secondary' onClick={() => setIsFilterOpen(false)}>
              Cancel
            </Button>
          </Box>
        </Box>
      </Modal>
    </>
  )
}

export default AssetStatusFilter
