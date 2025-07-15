

'use client'

// React Imports
import { useState } from 'react'

// Next Imports
import Link from 'next/link'
import { useParams, useRouter } from 'next/navigation'

// MUI Imports
import Typography from '@mui/material/Typography'
import TextField from '@mui/material/TextField'
import IconButton from '@mui/material/IconButton'
import InputAdornment from '@mui/material/InputAdornment'
import Button from '@mui/material/Button'
import Divider from '@mui/material/Divider'

// Third-party Imports
import { Controller, useForm } from 'react-hook-form'
import { valibotResolver } from '@hookform/resolvers/valibot'
import { object, minLength, string, email, pipe, nonEmpty } from 'valibot'
import classnames from 'classnames'
import { toast, ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

// Component Imports
import Logo from '@components/layout/shared/Logo'

// Config Imports
import themeConfig from '@configs/themeConfig'

// Hook Imports
import { useImageVariant } from '@core/hooks/useImageVariant'
import { useSettings } from '@core/hooks/useSettings'

// Util Imports
import { getLocalizedUrl } from '@/utils/i18n'

// Axios Instance
import axiosInstance from '@/utils/axiosinstance'
import { signIn } from 'next-auth/react'

const schema = object({
  email: pipe(string(), minLength(1, 'This field is required'), email('Please enter a valid email address')),
  password: pipe(
    string(),
    nonEmpty('This field is required'),
   // minLength(9, 'Password must be at least 8 characters long')
  )
})

const Login = ({ mode }) => {
  // States
  const [isPasswordShown, setIsPasswordShown] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  // Vars
  const darkImg = '/images/pages/auth-v2-mask-1-dark.png'
  const lightImg = '/images/pages/auth-v2-mask-1-light.png'
  const darkIllustration = '/images/illustrations/auth/v2-login-dark.png'
  const lightIllustration = '/images/illustrations/auth/v2-login-light.png'
  const borderedDarkIllustration = '/images/illustrations/auth/v2-login-dark-border.png'
  const borderedLightIllustration = '/images/illustrations/auth/v2-login-light-border.png'

  // Hooks
  const router = useRouter()
  const { lang: locale } = useParams()
  const { settings } = useSettings()

  const {
    control,
    handleSubmit,
    formState: { errors }
  } = useForm({
    resolver: valibotResolver(schema),
    defaultValues: {
      email: '',
      password: ''
    }
  })

  const authBackground = useImageVariant(mode, lightImg, darkImg)

  const characterIllustration = useImageVariant(
    mode,
    lightIllustration,
    darkIllustration,
    borderedLightIllustration,
    borderedDarkIllustration
  )

  const handleClickShowPassword = () => setIsPasswordShown(show => !show)

  const onSubmit = async data => {
    setIsLoading(true)

    try {
      const response = await axiosInstance.post('/user/login', {
        email: data.email,
        password: data.password
      })

      if (response.status === 200) {
const res = await signIn('credentials', {
     email: "admin@materialize.com",
     password: "admin",
     redirect: false
    })

        if (response.data.token) {
          localStorage.setItem('token', response.data.token)
        }


        toast.success(response.data.message || 'Login successful!')



       router.push('/dashboards/crm')
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login failed. Please check your credentials.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className='flex bs-full justify-center'>

      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme={settings.mode === 'dark' ? 'dark' : 'light'}
      />

      <div
        className={classnames(
          'flex bs-full items-center justify-center flex-1 min-bs-[100dvh] relative p-6 max-md:hidden bg-[url(/images/login.png)] bg-no-repeat bg-center bg-contain',
          {
            'border-ie': settings.skin === 'bordered'
          }
        )}
      >
      </div>
      <div className='flex justify-center items-center bs-full bg-backgroundPaper !min-is-full p-6 md:!min-is-[unset] md:p-12 md:is-[480px]'>
        <div className='absolute block-start-5 sm:block-start-[38px] inline-start-6 sm:inline-start-[38px]'>
          <Logo />
        </div>
        <div className='flex flex-col gap-5 is-full sm:is-auto md:is-full sm:max-is-[400px] md:max-is-[unset]'>
          <form
            noValidate
            autoComplete='off'
            onSubmit={handleSubmit(onSubmit)}
            className='flex flex-col gap-5'
          >
            <Controller
              name='email'
              control={control}
              rules={{ required: true }}
              render={({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  autoFocus
                  type='email'
                  label='UserId'
                  className='focus:text-white text-white'
                  onChange={e => {
                    field.onChange(e.target.value)
                  }}
                  {...(errors.email && {
                    error: true,
                    helperText: errors?.email?.message
                  })}
                />
              )}
            />
            <Controller
              name='password'
              control={control}
              rules={{ required: true }}
              render={({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  label='Password'
                  id='login-password'
                  type={isPasswordShown ? 'text' : 'password'}
                  onChange={e => {
                    field.onChange(e.target.value)
                  }}
                  slotProps={{
                    input: {
                      endAdornment: (
                        <InputAdornment position='end'>
                          <IconButton
                            edge='end'
                            onClick={handleClickShowPassword}
                            onMouseDown={e => e.preventDefault()}
                            aria-label='toggle password visibility'
                          >
                            <i className={isPasswordShown ? 'ri-eye-off-line' : 'ri-eye-line'} />
                          </IconButton>
                        </InputAdornment>
                      )
                    }
                  }}
                  {...(errors.password && { error: true, helperText: errors.password.message })}
                />
              )}
            />
            <div className='flex justify-end items-end flex-wrap gap-x-3 gap-y-1'>
              <Typography
                className='text-end hover:underline'
                color='primary.main'
                component={Link}
                href={getLocalizedUrl('/forgot-password', locale)}
              >
                Forgot password?
              </Typography>
            </div>
            <Button
              fullWidth
              variant='contained'
              type='submit'
              className='bg-[#9fa9b5] focus:bg-[#9fa9b5]'
              disabled={isLoading}
            >
              {isLoading ? 'Logging in...' : 'Log In'}
            </Button>
          </form>
          <Divider className='gap-3'>or</Divider>
          <Button
            color='secondary'
            className='self-center text-textPrimary'
            startIcon={<img src='/images/logos/google.png' alt='Google' width={22} />}
            sx={{ '& .MuiButton-startIcon': { marginInlineEnd: 3 } }}
            onClick={() => signIn('google')}
          >
            Sign in with Google
          </Button>
        </div>
      </div>
    </div>
  )
}

export default Login




// //hydration eerro fix
// 'use client'

// // React Imports
// import { useEffect, useState } from 'react'

// // Next Imports
// import Link from 'next/link'
// import { useParams, useRouter } from 'next/navigation'

// // MUI Imports
// import Typography from '@mui/material/Typography'
// import TextField from '@mui/material/TextField'
// import IconButton from '@mui/material/IconButton'
// import InputAdornment from '@mui/material/InputAdornment'
// import Button from '@mui/material/Button'
// import Divider from '@mui/material/Divider'

// // Third-party Imports
// import { Controller, useForm } from 'react-hook-form'
// import { valibotResolver } from '@hookform/resolvers/valibot'
// import { object, minLength, string, email, pipe, nonEmpty } from 'valibot'
// import classnames from 'classnames'
// import { toast, ToastContainer } from 'react-toastify'
// import 'react-toastify/dist/ReactToastify.css'

// // Component Imports
// import Logo from '@components/layout/shared/Logo'

// // Hook Imports
// import { useImageVariant } from '@core/hooks/useImageVariant'
// import { useSettings } from '@core/hooks/useSettings'

// // Util Imports
// import { getLocalizedUrl } from '@/utils/i18n'

// // Axios Instance
// import axiosInstance from '@/utils/axiosinstance'
// import { signIn } from 'next-auth/react'

// const schema = object({
//   email: pipe(string(), minLength(1, 'This field is required'), email('Please enter a valid email address')),
//   password: pipe(string(), nonEmpty('This field is required'))
// })

// const Login = ({ mode }) => {
//   const [isPasswordShown, setIsPasswordShown] = useState(false)
//   const [isLoading, setIsLoading] = useState(false)
//   const [isMounted, setIsMounted] = useState(false)

//   const router = useRouter()
//   const { lang: locale } = useParams()
//   const { settings } = useSettings()

//   useEffect(() => {
//     setIsMounted(true)
//   }, [])

//   const {
//     control,
//     handleSubmit,
//     formState: { errors }
//   } = useForm({
//     resolver: valibotResolver(schema),
//     defaultValues: {
//       email: '',
//       password: ''
//     }
//   })

//   const handleClickShowPassword = () => setIsPasswordShown(prev => !prev)

//   const onSubmit = async data => {
//     setIsLoading(true)

//     try {
//       // Step 1: Validate via custom backend
//       const response = await axiosInstance.post('/user/login', {
//         email: data.email,
//         password: data.password
//       })

//       // Step 2: Use NextAuth signIn
//       const res = await signIn('credentials', {
//         email: data.email,
//         password: data.password,
//         redirect: false
//       })

//       if (res?.error) {
//         toast.error(res.error || 'Login failed.')
//         return
//       }

//       if (res?.ok && response?.data?.token) {
//         localStorage.setItem('token', response.data.token)
//         toast.success(response.data.message || 'Login successful!')
//         router.push('/dashboards/crm')
//       } else {
//         toast.error('Login failed. Please try again.')
//       }

//     } catch (error) {
//       toast.error(error?.response?.data?.message || 'Login failed. Please check your credentials.')
//     } finally {
//       setIsLoading(false)
//     }
//   }

//   return (
//     <div className='flex bs-full justify-center'>
//       {isMounted && (
//         <ToastContainer
//           position='top-right'
//           autoClose={5000}
//           hideProgressBar={false}
//           newestOnTop={false}
//           closeOnClick
//           rtl={false}
//           pauseOnFocusLoss
//           draggable
//           pauseOnHover
//           theme={settings.mode === 'dark' ? 'dark' : 'light'}
//         />
//       )}

//       {/* Left Illustration */}
//       <div
//         className={classnames(
//           'flex bs-full items-center justify-center flex-1 min-bs-[100dvh] relative p-6 max-md:hidden bg-[url(/images/login.png)] bg-no-repeat bg-center bg-contain',
//           {
//             'border-ie': settings.skin === 'bordered'
//           }
//         )}
//       ></div>

//       {/* Right Login Form */}
//       <div className='flex justify-center items-center bs-full bg-backgroundPaper !min-is-full p-6 md:!min-is-[unset] md:p-12 md:is-[480px]'>
//         <div className='absolute block-start-5 sm:block-start-[38px] inline-start-6 sm:inline-start-[38px]'>
//           <Logo />
//         </div>

//         <div className='flex flex-col gap-5 is-full sm:is-auto md:is-full sm:max-is-[400px] md:max-is-[unset]'>
//           {isMounted && (
//             <form noValidate autoComplete='off' onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-5'>
//               <Controller
//                 name='email'
//                 control={control}
//                 render={({ field }) => (
//                   <TextField
//                     {...field}
//                     fullWidth
//                     type='email'
//                     label='UserId'
//                     id='email'
//                     autoFocus
//                     onChange={e => field.onChange(e.target.value)}
//                     error={!!errors.email}
//                     helperText={errors?.email?.message}
//                   />
//                 )}
//               />

//               <Controller
//                 name='password'
//                 control={control}
//                 render={({ field }) => (
//                   <TextField
//                     {...field}
//                     fullWidth
//                     label='Password'
//                     id='login-password'
//                     type={isPasswordShown ? 'text' : 'password'}
//                     onChange={e => field.onChange(e.target.value)}
//                     error={!!errors.password}
//                     helperText={errors?.password?.message}
//                     InputProps={{
//                       endAdornment: (
//                         <InputAdornment position='end'>
//                           <IconButton
//                             edge='end'
//                             onClick={handleClickShowPassword}
//                             onMouseDown={e => e.preventDefault()}
//                             aria-label='toggle password visibility'
//                           >
//                             <i className={isPasswordShown ? 'ri-eye-off-line' : 'ri-eye-line'} />
//                           </IconButton>
//                         </InputAdornment>
//                       )
//                     }}
//                   />
//                 )}
//               />

//               <div className='flex justify-end'>
//                 <Typography
//                   className='text-end hover:underline'
//                   color='primary.main'
//                   component={Link}
//                   href={getLocalizedUrl('/forgot-password', locale)}
//                 >
//                   Forgot password?
//                 </Typography>
//               </div>

//               <Button
//                 fullWidth
//                 variant='contained'
//                 type='submit'
//                 className='bg-[#9fa9b5] focus:bg-[#9fa9b5]'
//                 disabled={isLoading}
//               >
//                 {isLoading ? 'Logging in...' : 'Log In'}
//               </Button>
//             </form>
//           )}

//           <Divider className='gap-3'>or</Divider>

//           <Button
//             color='secondary'
//             className='self-center text-textPrimary'
//             startIcon={<img src='/images/logos/google.png' alt='Google' width={22} />}
//             sx={{ '& .MuiButton-startIcon': { marginInlineEnd: 3 } }}
//             onClick={() => signIn('google', { callbackUrl: '/dashboards/crm' })}
//           >
//             Sign in with Google
//           </Button>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default Login




// newwwwwwwwwwwwwwwwwwwwwwwww
// 'use client'

// import { useState } from 'react'
// import Link from 'next/link'
// import { useRouter } from 'next/navigation'

// import { useParams } from 'next/navigation'
// import {
//   Typography,
//   TextField,
//   IconButton,
//   InputAdornment,
//   Button,
//   Divider
// } from '@mui/material'
// import { Controller, useForm } from 'react-hook-form'
// import { valibotResolver } from '@hookform/resolvers/valibot'
// import { object, minLength, string, email, pipe, nonEmpty } from 'valibot'
// import classnames from 'classnames'
// import { toast, ToastContainer } from 'react-toastify'
// import 'react-toastify/dist/ReactToastify.css'

// import Logo from '@components/layout/shared/Logo'
// import themeConfig from '@configs/themeConfig'
// import { useImageVariant } from '@core/hooks/useImageVariant'
// import { useSettings } from '@core/hooks/useSettings'
// import { getLocalizedUrl } from '@/utils/i18n'
// import axiosInstance from '@/utils/axiosinstance'

// const schema = object({
//   email: pipe(string(), minLength(1, 'This field is required'), email('Please enter a valid email address')),
//   password: pipe(string(), nonEmpty('This field is required'))
// })

// const Login = ({ mode }) => {
//   const [isPasswordShown, setIsPasswordShown] = useState(false)
//   const [isLoading, setIsLoading] = useState(false)

//   const router = useRouter()
//   const { lang: locale } = useParams()
//   const { settings } = useSettings()

//   const {
//     control,
//     handleSubmit,
//     formState: { errors }
//   } = useForm({
//     resolver: valibotResolver(schema),
//     defaultValues: {
//       email: '',
//       password: ''
//     }
//   })

//   const authBackground = useImageVariant(
//     mode,
//     '/images/pages/auth-v2-mask-1-light.png',
//     '/images/pages/auth-v2-mask-1-dark.png'
//   )

//   const characterIllustration = useImageVariant(
//     mode,
//     '/images/illustrations/auth/v2-login-light.png',
//     '/images/illustrations/auth/v2-login-dark.png',
//     '/images/illustrations/auth/v2-login-light-border.png',
//     '/images/illustrations/auth/v2-login-dark-border.png'
//   )

//   const handleClickShowPassword = () => setIsPasswordShown(prev => !prev)

//  const onSubmit = async data => {
//   setIsLoading(true)

//   try {
//     const response = await axiosInstance.post('/user/login', {
//       email: data.email,
//       password: data.password
//     })

//     // ✅ Check if login failed (custom 400 inside body)
//     if (response.data.status === 400) {
//       toast.error(response.data.message || 'Invalid login.')
//       return
//     }

//     // ✅ Extract token and user data
//     const token = response.data.data?.token
//     const user = response.data.data?.user

//     if (token) {
//       // ✅ Store token
//       localStorage.setItem('token', token)
//       document.cookie = `token=${token}; path=/`

//       // Optional: Store user info
//       if (user) {
//         localStorage.setItem('user', JSON.stringify(user))
//         document.cookie = `user_name=${user.user_name}; path=/`
//       }

//       // ✅ Success toast
//       toast.success(response.data.message || 'Login successful!')

//       // ✅ Delay and redirect to dashboard
//       setTimeout(() => {
//         router.push('/dashboards/crm')
//       }, 800)
//     } else {
//       toast.error('No token received from server.')
//     }
//   } catch (error) {
//     toast.error(error.response?.data?.message || 'Login failed. Please check your credentials.')
//   } finally {
//     setIsLoading(false)
//   }
// }




//   return (
//     <div className='flex bs-full justify-center'>
//       <ToastContainer
//         position='top-right'
//         autoClose={5000}
//         hideProgressBar={false}
//         newestOnTop={false}
//         closeOnClick
//         rtl={false}
//         pauseOnFocusLoss
//         draggable
//         pauseOnHover
//         theme={settings.mode === 'dark' ? 'dark' : 'light'}
//       />

//       <div
//         className={classnames(
//           'flex bs-full items-center justify-center flex-1 min-bs-[100dvh] relative p-6 max-md:hidden bg-[url(/images/login.png)] bg-no-repeat bg-center bg-contain',
//           {
//             'border-ie': settings.skin === 'bordered'
//           }
//         )}
//       />

//       <div className='flex justify-center items-center bs-full bg-backgroundPaper !min-is-full p-6 md:!min-is-[unset] md:p-12 md:is-[480px]'>
//         <div className='absolute block-start-5 sm:block-start-[38px] inline-start-6 sm:inline-start-[38px]'>
//           <Logo />
//         </div>
//         <div className='flex flex-col gap-5 is-full sm:is-auto md:is-full sm:max-is-[400px] md:max-is-[unset]'>
//           <form
//             noValidate
//             autoComplete='off'
//             onSubmit={handleSubmit(onSubmit)}
//             className='flex flex-col gap-5'
//           >
//             <Controller
//               name='email'
//               control={control}
//               rules={{ required: true }}
//               render={({ field }) => (
//                 <TextField
//                   {...field}
//                   fullWidth
//                   autoFocus
//                   type='email'
//                   label='UserId'
//                   className='focus:text-white text-white'
//                   onChange={e => field.onChange(e.target.value)}
//                   {...(errors.email && {
//                     error: true,
//                     helperText: errors?.email?.message
//                   })}
//                 />
//               )}
//             />

//             <Controller
//               name='password'
//               control={control}
//               rules={{ required: true }}
//               render={({ field }) => (
//                 <TextField
//                   {...field}
//                   fullWidth
//                   label='Password'
//                   type={isPasswordShown ? 'text' : 'password'}
//                   onChange={e => field.onChange(e.target.value)}
//                   InputProps={{
//                     endAdornment: (
//                       <InputAdornment position='end'>
//                         <IconButton
//                           edge='end'
//                           onClick={handleClickShowPassword}
//                           onMouseDown={e => e.preventDefault()}
//                           aria-label='toggle password visibility'
//                         >
//                           <i className={isPasswordShown ? 'ri-eye-off-line' : 'ri-eye-line'} />
//                         </IconButton>
//                       </InputAdornment>
//                     )
//                   }}
//                   {...(errors.password && {
//                     error: true,
//                     helperText: errors.password.message
//                   })}
//                 />
//               )}
//             />

//             <div className='flex justify-end items-end flex-wrap gap-x-3 gap-y-1'>
//               <Typography
//                 className='text-end hover:underline'
//                 color='primary.main'
//                 component={Link}
//                 href={getLocalizedUrl('/forgot-password', locale)}
//               >
//                 Forgot password?
//               </Typography>
//             </div>

//             <Button
//               fullWidth
//               variant='contained'
//               type='submit'
//               className='bg-[#9fa9b5] focus:bg-[#9fa9b5]'
//               disabled={isLoading}
//             >
//               {isLoading ? 'Logging in...' : 'Log In'}
//             </Button>
//           </form>

//           <Divider className='gap-3'>or</Divider>

//           <Button
//             color='secondary'
//             className='self-center text-textPrimary'
//             startIcon={<img src='/images/logos/google.png' alt='Google' width={22} />}
//             sx={{ '& .MuiButton-startIcon': { marginInlineEnd: 3 } }}
//             onClick={() => toast.info('Google login not implemented')}
//           >
//             Sign in with Google
//           </Button>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default Login
