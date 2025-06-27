
'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  Accordion,
  AccordionSummary,
  Card,
  Grid,
  Button,
  Select,
  Divider,
  MenuItem,
  TextField,
  Typography,
  CardContent,
  CardActions,
  FormControl,
  InputLabel,
  Box
} from '@mui/material'

import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import { CloudUpload } from 'lucide-react'
import AppReactDatepicker from '@/libs/styles/AppReactDatepicker'

const AssetSellForm = () => {
  const router = useRouter()
  const [expandedIndex, setExpandedIndex] = useState(0)

  const initialFormData = {
    assetCode: '',
    assetName: '',
    soldValue: '',
    purchasePrice: '',
    priceDifference: '',
    netBookValue: null,
    remarks1: '',
    reason: '',
    discardDate: null,
    vendorName: '',
    remarks2: '',
    taxGroup: '',
    file: null
  }

  const [formList, setFormList] = useState([
    { ...initialFormData },
    { ...initialFormData },
    { ...initialFormData }
  ])

  const handleFileChange = (e, idx) => {
    if (e.target.files?.[0]) {
      const updated = [...formList]
      updated[idx].file = e.target.files[0]
      setFormList(updated)
    }
  }

  const handleChange = (idx, field, value) => {
    const updated = [...formList]
    updated[idx][field] = value
    setFormList(updated)
  }

  return (
    <div>
      {[1, 2, 3].map((formNo, idx) => (
        <Box key={idx} mb={3}>
          <Accordion
            expanded={expandedIndex === idx}
            onChange={() => setExpandedIndex(prev => (prev === idx ? null : idx))}
          >
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography variant='h5' fontWeight={600}>ASSET{formNo}</Typography>
            </AccordionSummary>
          </Accordion>

          {expandedIndex === idx && (
            <Card>
              <form onSubmit={e => e.preventDefault()}>
                <Typography variant='h6' fontWeight={600} className='m-4'>Discard OR Sell</Typography>
                <Divider sx={{ my: 2 }} />
                <CardContent elevation={0} sx={{ maxHeight: '40vh', overflowY: 'auto', mt: 2 }}>
                  <Grid container spacing={5}>
                    {/* ASSET INFO */}
                    <Grid item xs={12}>
                      <Typography variant='body2' fontWeight={600} color='text.primary'>
                        Asset Information
                      </Typography>
                    </Grid>

                    <Grid item xs={12} sm={4}>
                      <TextField fullWidth label='Asset Code' value={formList[idx].assetCode} onChange={e => handleChange(idx, 'assetCode', e.target.value)} />
                    </Grid>

                    <Grid item xs={12} sm={4}>
                      <TextField fullWidth label='Asset Name' value={formList[idx].assetName} onChange={e => handleChange(idx, 'assetName', e.target.value)} />
                    </Grid>

                    <Grid item xs={12} sm={4}>
                      <TextField fullWidth type='number' label='Sold Value' value={formList[idx].soldValue} onChange={e => handleChange(idx, 'soldValue', e.target.value)} />
                    </Grid>

                    <Grid item xs={12} sm={4}>
                      <TextField fullWidth type='number' label='Purchase Price' value={formList[idx].purchasePrice} onChange={e => handleChange(idx, 'purchasePrice', e.target.value)} />
                    </Grid>

                    <Grid item xs={12} sm={4}>
                      <TextField fullWidth type='number' label='Price Difference' value={formList[idx].priceDifference} onChange={e => handleChange(idx, 'priceDifference', e.target.value)} />
                    </Grid>

                    <Grid item xs={12} sm={4}>
                      <TextField fullWidth label='Remarks' value={formList[idx].remarks1} onChange={e => handleChange(idx, 'remarks1', e.target.value)} />
                    </Grid>

                    <Grid item xs={12}>
                      <Divider />
                    </Grid>

                    {/* DISCARD DETAILS */}
                    <Grid item xs={12}>
                      <Typography variant='body2' fontWeight={600} color='text.primary'>
                        Discard Details
                      </Typography>
                    </Grid>

                    <Grid item xs={12} sm={4}>
                      <FormControl fullWidth>
                        <InputLabel>Reason</InputLabel>
                        <Select label='Reason' value={formList[idx].reason} onChange={e => handleChange(idx, 'reason', e.target.value)}>
                          <MenuItem value='Obsolete'>Obsolete</MenuItem>
                          <MenuItem value='Damaged'>Damaged</MenuItem>
                          <MenuItem value='Sold'>Sold</MenuItem>
                        </Select>
                      </FormControl>
                    </Grid>

                    <Grid item xs={12} sm={4}>
                      <AppReactDatepicker
                        selected={formList[idx].discardDate}
                        onChange={date => handleChange(idx, 'discardDate', date)}
                        placeholderText='MM/DD/YYYY'
                        customInput={<TextField fullWidth label='Discard Date' />}
                      />
                    </Grid>

                    <Grid item xs={12} sm={4}>
                      <FormControl fullWidth>
                        <InputLabel>Vendor Name</InputLabel>
                        <Select label='Vendor Name' value={formList[idx].vendorName} onChange={e => handleChange(idx, 'vendorName', e.target.value)}>
                          <MenuItem value='Vendor A'>Vendor A</MenuItem>
                          <MenuItem value='Vendor B'>Vendor B</MenuItem>
                          <MenuItem value='Vendor C'>Vendor C</MenuItem>
                        </Select>
                      </FormControl>
                    </Grid>

                    <Grid item xs={12} sm={4}>
                      <TextField fullWidth label='Remarks' value={formList[idx].remarks2} onChange={e => handleChange(idx, 'remarks2', e.target.value)} />
                    </Grid>

                    <Grid item xs={12} sm={4}>
                      <FormControl fullWidth>
                        <InputLabel>Tax Group</InputLabel>
                        <Select label='Tax Group' value={formList[idx].taxGroup} onChange={e => handleChange(idx, 'taxGroup', e.target.value)}>
                          <MenuItem value='GST 5%'>GST 5%</MenuItem>
                          <MenuItem value='GST 12%'>GST 12%</MenuItem>
                          <MenuItem value='GST 18%'>GST 18%</MenuItem>
                          <MenuItem value='GST 28%'>GST 28%</MenuItem>
                        </Select>
                      </FormControl>
                    </Grid>

                    <Grid item xs={12} sm={4}>
                      <Button variant='outlined' component='label' fullWidth className='h-[56px] text-gray-500 border-gray-300'>
                        <CloudUpload className='text-gray-500' /> Attach File
                        <input type='file' hidden onChange={e => handleFileChange(e, idx)} />
                      </Button>
                      {formList[idx].file && (
                        <Typography variant='body2' mt={1}>
                          {formList[idx].file.name}
                        </Typography>
                      )}
                    </Grid>
                  </Grid>
                </CardContent>

                <Divider />

                <CardActions sx={{ p: 2 }}>
                  <Button type='submit' variant='contained'>Update</Button>
                  <Button variant='outlined' color='secondary' onClick={() => router.back()}>
                    Cancel
                  </Button>
                </CardActions>
              </form>
            </Card>
          )}
        </Box>
      ))}
    </div>
  )
}

export default AssetSellForm
