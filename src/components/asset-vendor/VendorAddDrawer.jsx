


'use client';

import {
  Drawer,
  IconButton,
  Typography,
  TextField,
  Button,
  MenuItem,
  FormControl,
  InputLabel,
  Select
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { useState, useEffect, useRef } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import axiosInstance from '@/utils/axiosinstance';

const initialValues = {
  vendor_name: '',
  vendor_code: '',
  email: '',
  contact_person_name: '',
  contact_person_mobile: '',
  address: '',
  city: '',
  state: '',
  pincode: '',
  country: '',
  file_attached: null,
  status: true
};

const AssetAddVendorDrawer = ({ open, handleClose, setData, customerData }) => {
  const [formData, setFormData] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (!open) {
      setFormData(initialValues);
      setErrors({});
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  }, [open]);

  const validateField = (name, value) => {
    const errs = {};
    if (name === 'vendor_name' && !value.trim()) errs.vendor_name = 'Vendor name is required';
    if (name === 'email') {
      if (!value.trim()) errs.email = 'Email is required';
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) errs.email = 'Invalid email format';
    }
    if (name === 'contact_person_name' && !value.trim()) errs.contact_person_name = 'Contact person name is required';
    if (name === 'contact_person_mobile' && !/^\d{10}$/.test(value)) {
      errs.contact_person_mobile = 'Mobile number must be 10 digits';
    }
    if (name === 'pincode' && value && !/^\d{6}$/.test(value)) errs.pincode = 'Pincode must be 6 digits';
    if (name === 'file_attached' && !value) errs.file_attached = 'GST certificate is required';
    return errs;
  };

  const validate = () => {
    const errs = {};
    Object.keys(formData).forEach(key => {
      if (!['address', 'city', 'state', 'pincode', 'country', 'vendor_code'].includes(key)) {
        Object.assign(errs, validateField(key, formData[key]));
      }
    });
    return errs;
  };

  const handleSubmit = async e => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      toast.error('Please fill all required fields correctly');
      return;
    }

    try {
      const formDataToSend = new FormData();
      Object.keys(formData).forEach(key => {
        if (key === 'file_attached' && formData[key]) {
          formDataToSend.append('file_attached', formData[key], formData[key].name);
        } else if (key === 'status') {
          formDataToSend.append(key, formData[key] ? 'true' : 'false');
        } else {
          formDataToSend.append(key, formData[key]);
        }
      });

      console.log('Vendor FormData Payload:');
      for (let pair of formDataToSend.entries()) {
        console.log(`${pair[0]}: ${pair[1] instanceof File ? `${pair[1].name} (${pair[1].type}, ${pair[1].size} bytes)` : pair[1]}`);
      }

      const response = await axiosInstance.post('/vendor', formDataToSend, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      if (response.data?.status === 200) {
        const newVendor = response.data?.data;
        setData([
          {
            id: newVendor?._id || '',
            categoryName: newVendor?.vendor_name || '',
            parentCategory: newVendor?.vendor_code || '',
            email: newVendor?.email || '',
            contact_person_name: newVendor?.contact_person_name || '',
            contact_person_mobile: newVendor?.contact_person_mobile || '',
            address: newVendor?.address || '',
            city: newVendor?.city || '',
            state: newVendor?.state || '',
            pincode: newVendor?.pincode || '',
            country: newVendor?.country || '',
            reg_certificate: newVendor?.reg_certificate || '',
            status: newVendor?.status?.toString() || 'false',
            createdBy: newVendor?.created_by?.user_name || 'Unknown',
            createdDate: newVendor?.created_date || new Date().toISOString()
          },
          ...customerData
        ]);
        toast.success(response.data.message || 'Vendor added successfully');
        setFormData(initialValues);
        if (fileInputRef.current) fileInputRef.current.value = '';
        handleClose();
      } else {
        toast.error(response.data?.message || 'Failed to add vendor.');
      }
    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        (error.code === 'ERR_NETWORK' ? 'Network error: Please check your connection.' : 'Failed to add vendor.');
      toast.error(errorMessage);
      console.error('Error creating vendor:', error);
    }
  };

  const handleChange = e => {
    const { name, value, files } = e.target;

    if (name === 'contact_person_mobile' || name === 'pincode') {
      const numeric = value.replace(/\D/g, '');
      const maxLength = name === 'contact_person_mobile' ? 10 : 6;
      if (numeric.length <= maxLength) {
        setFormData(prev => ({ ...prev, [name]: numeric }));
        setErrors(prev => ({ ...prev, [name]: validateField(name, numeric)[name] || '' }));
      }
      return;
    }

    if (name === 'file_attached') {
      const file = files[0];
      if (file && (file.type === 'image/jpeg' || file.type === 'image/png' || file.type === 'application/pdf')) {
        if (file.size > 5 * 1024 * 1024) {
          setErrors(prev => ({ ...prev, [name]: 'File size must be less than 5MB' }));
          return;
        }
        setFormData(prev => ({ ...prev, [name]: file }));
        setErrors(prev => ({ ...prev, [name]: '' }));
      } else {
        setFormData(prev => ({ ...prev, [name]: null }));
        setErrors(prev => ({ ...prev, [name]: 'Please upload a valid JPEG, PNG, or PDF file' }));
      }
      return;
    }

    if (name === 'status') {
      setFormData(prev => ({ ...prev, [name]: value === 'Active' }));
      setErrors(prev => ({ ...prev, [name]: '' }));
      return;
    }

    setFormData(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: validateField(name, value)[name] || '' }));
  };

  const handleFileClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <>
      <Drawer anchor="right" open={open} onClose={handleClose}>
        <div className="w-full sm:w-[400px] p-5 flex flex-col gap-4">
          <div className="flex justify-between items-center mb-2">
            <Typography variant="h6">Add Vendor</Typography>
            <IconButton onClick={handleClose} aria-label="Close">
              <CloseIcon />
            </IconButton>
          </div>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {[
              { name: 'vendor_name', label: 'Vendor Name', required: true },
              { name: 'vendor_code', label: 'Vendor Code (Optional)' },
              { name: 'email', label: 'Email', required: true },
              { name: 'contact_person_name', label: 'Contact Person Name', required: true },
              { name: 'contact_person_mobile', label: 'Mobile No.', required: true },
              { name: 'address', label: 'Address (Optional)' },
              { name: 'city', label: 'City (Optional)' },
              { name: 'state', label: 'State (Optional)' },
              { name: 'pincode', label: 'Pincode (Optional)' },
              { name: 'country', label: 'Country (Optional)' }
            ].map(({ name, label, required }) => (
              <TextField
                key={name}
                name={name}
                label={label}
                value={formData[name]}
                onChange={handleChange}
                fullWidth
                error={!!errors[name]}
                helperText={errors[name]}
                required={required}
                inputProps={{
                  ...(name === 'contact_person_mobile' ? { maxLength: 10, type: 'text', inputMode: 'numeric' } : {}),
                  ...(name === 'pincode' ? { maxLength: 6, type: 'text', inputMode: 'numeric' } : {})
                }}
              />
            ))}
            <div>
              <TextField
                label="GST Certificate"
                value={formData.file_attached ? formData.file_attached.name : ''}
                onClick={handleFileClick}
                fullWidth
                error={!!errors.file_attached}
                helperText={errors.file_attached || 'Upload JPEG, PNG, or PDF (max 5MB)'}
                InputProps={{ readOnly: true, style: { cursor: 'pointer' } }}
                aria-label="GST Certificate"
              />
              <input
                type="file"
                name="file_attached"
                accept="image/jpeg,image/png,application/pdf"
                onChange={handleChange}
                ref={fileInputRef}
                style={{ display: 'none' }}
                aria-hidden="true"
              />
            </div>
            <FormControl fullWidth error={!!errors.status}>
              <InputLabel>Status</InputLabel>
              <Select
                name="status"
                label="Status"
                value={formData.status ? 'Active' : 'Inactive'}
                onChange={handleChange}
                aria-label="Status"
              >
                <MenuItem value="Active">Active</MenuItem>
                <MenuItem value="Inactive">Inactive</MenuItem>
              </Select>
              {errors.status && (
                <Typography variant="caption" color="error">
                  {errors.status}
                </Typography>
              )}
            </FormControl>
            <div className="flex justify-end gap-2 mt-4">
              <Button onClick={handleClose} variant="outlined" aria-label="Cancel">
                Cancel
              </Button>
              <Button type="submit" variant="contained" color="primary" aria-label="Submit">
                Submit
              </Button>
            </div>
          </form>
        </div>
      </Drawer>
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar />
    </>
  );
};

export default AssetAddVendorDrawer;
