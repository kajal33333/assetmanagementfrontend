import { useRouter } from 'next/navigation';
 
import axios from 'axios';
import { deleteCookie, getCookie } from 'cookies-next';
import { toast } from 'react-toastify';
 
import { Baseurl } from './constants';
 
 
 
const axiosInstance = () => {
  // Retrieve the token from cookies
  const token = getCookie('token');
 
  const router = useRouter();
 
  // Create an Axios instance with default token and Accept header
  const instance = axios.create({
    baseURL: Baseurl, // Your backend API base URL
    headers: {
      Accept: "application/json",
      Authorization: "Bearer ".concat(token),
    },
  });
 
  // Request interceptor to adjust headers for multipart/form-data requests
  instance.interceptors.request.use(
    (config) => {
      if (config.data instanceof FormData) {
        // Remove 'Content-Type' so that the browser sets it with the correct boundary
        delete config.headers['Content-Type'];
      }
 
      return config;
    },
    (error) => {Promise.reject(error);alert('in')}
  );
 
  // Response interceptor for centralized error handling
  instance.interceptors.response.use(
    (response) => response,
    (error) => {
     
      if (error.response) {
        const statusCode = error.response.status;
        const errorData = error.response.data;
 
        if (statusCode === 401) {
          toast.error(errorData?.message || 'Unauthorized! Please login again.');
          deleteCookie("token");
          deleteCookie("user");
          router.push('/login');
        } else if (statusCode === 404) {
          toast.error(errorData?.message || 'Resource not found!');
        } else if (statusCode === 500) {
          toast.error(errorData?.message || 'Internal server error. Please try again later.');
        }else if (statusCode === 403) {          
          toast.error(errorData?.message || 'Access Denied!!!');
        }else {
          toast.error(`${errorData?.message || 'Something went wrong!'}`);
        }
      } else if (error.request) {
        toast.error('No response from server. Please check your network connection.');
      } else {
        toast.error(error.message || 'Something went wrong!');
      }
 
      return Promise.reject(error);
    }
  );
 
  return instance;
};
 
export default axiosInstance;
