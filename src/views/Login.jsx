<<<<<<< HEAD
// 'use client'

// // React Imports
// import { useEffect, useState } from 'react'

// // Next Imports
// import Link from 'next/link'
// import { useParams, useRouter } from 'next/navigation'
// import Image from 'next/image'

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
// import { object, pipe, string, email, minLength, nonEmpty } from 'valibot'
// import { toast, ToastContainer } from 'react-toastify'
// import 'react-toastify/dist/ReactToastify.css'

// // Component Imports
// import Logo from '@components/layout/shared/Logo'

// // Hook Imports
// import { useSettings } from '@core/hooks/useSettings'

// // Config & Utils
// import themeConfig from '@configs/themeConfig'
// import axiosInstance from '@/utils/axiosinstance'

// import { signIn } from 'next-auth/react'

// import { getLocalizedUrl } from '@/utils/i18n'
// import classNames from 'classnames'
// import { setCookie } from 'cookies-next'

// const schema = object({
//   email: pipe(string(), minLength(1, 'Email is required'), email('Enter a valid email')),
//   password: pipe(string(), nonEmpty('Password is required'))
// })

// const Login = ({ mode }) => {
//   const [isPasswordShown, setIsPasswordShown] = useState(false)
//   const [isLoading, setIsLoading] = useState(false)

//   const router = useRouter()
//   const params = useParams()
//   const locale = params?.lang || 'en'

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

//   useEffect(() => {
//     setIsPasswordShown(false)
//   }, [])

//   const handleClickShowPassword = () => setIsPasswordShown(show => !show)

//   const onSubmit = async data => {
//     setIsLoading(true)

//     try {
//       const response = await axiosInstance.post('/user/login', {
//         email: data.email,
//         password: data.password
//       })

//       if (response?.data?.status === 200) {
//         const { token, user } = response.data.data || {}

//         localStorage.setItem('token', token)
//         setCookie('token',token)

//         const userData = {
//           id: user?.id || '',
//           name: user?.user_name || '',
//           email: user?.email || '',
//           role: user?.role || null,
//           isAdmin: user?.is_admin || false
//         }
//         localStorage.setItem('userData', JSON.stringify(userData))

//         if (userData.isAdmin) {
//           localStorage.setItem('menu_perm', JSON.stringify(['all']))
//         } else {
//           const menuPerms = user?.role?.menu_perm || []
//           localStorage.setItem('menu_perm', JSON.stringify(menuPerms))
//         }

//         toast.success(response?.data?.message || 'Login successful!')
//         router.push('/en/dashboards/crm')
//       } else {
//         toast.error(response?.data?.message || 'Login failed. Please try again.')
//       }
//     } catch (error) {
//       const errorMessage =
//         error.response?.data?.message ||
//         error.message ||
//         'Login failed. Check your credentials and try again.'
//       toast.error(errorMessage)
//     } finally {
//       setIsLoading(false)
//     }
//   }

//   return (
//     <div className='flex bs-full justify-center'>
//       {/* ✅ Left side with background image and illustration */}
//        <div
//              className={classNames(
//                'flex bs-full items-center justify-center flex-1 min-bs-[100dvh] relative p-6 max-md:hidden bg-[url(/images/login.png)] bg-no-repeat bg-center bg-contain',
//                {
//                  'border-ie': settings.skin === 'bordered'
//                }
//              )}
//            >
//              {/* <div className='pli-6 max-lg:mbs-40 lg:mbe-24'>
//                <img
//                  src={characterIllustration}
//                  alt='character-illustration'
//                  className='max-bs-[673px] max-is-full bs-auto'
//                />
//              </div> */}
//              {/* <img src={authBackground} className='absolute bottom-[4%] z-[-1] is-full max-md:hidden' /> */}
//            </div>

//       {/* ✅ Right side with login form */}
//       <div className='flex justify-center items-center bs-full bg-backgroundPaper p-6 md:p-12 md:is-[480px]'>
//         <div className='absolute block-start-5 inline-start-6'>
//           <Logo />
//         </div>
//         <div className='flex flex-col gap-5 w-full'>
//           <form noValidate onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-5'>
//             <Controller
//               name='email'
//               control={control}
//               render={({ field }) => (
//                 <TextField
//                   {...field}
//                   fullWidth
//                   label='User ID'
//                   error={!!errors.email}
//                   helperText={errors.email?.message}
//                   autoComplete='off'
//                 />
//               )}
//             />
//             <Controller
//               name='password'
//               control={control}
//               render={({ field }) => (
//                 <TextField
//                   {...field}
//                   fullWidth
//                   label='Password'
//                   type={isPasswordShown ? 'text' : 'password'}
//                   error={!!errors.password}
//                   helperText={errors.password?.message}
//                   autoComplete='off'
//                   InputProps={{
//                     endAdornment: (
//                       <InputAdornment position='end'>
//                         <IconButton
//                           onClick={handleClickShowPassword}
//                           edge='end'
//                           aria-label={isPasswordShown ? 'Hide password' : 'Show password'}
//                         >
//                           <i className={isPasswordShown ? 'ri-eye-off-line' : 'ri-eye-line'} />
//                         </IconButton>
//                       </InputAdornment>
//                     )
//                   }}
//                 />
//               )}
//             />
//             <Typography className='text-end'>
//               {locale && (
//                 <Link href={getLocalizedUrl('/forgot-password', locale)}>
//                   Forgot password?
//                 </Link>
//               )}
//             </Typography>
//             <Button
//               variant='contained'
//               type='submit'
//               disabled={isLoading}
//               suppressHydrationWarning
//             >
//               {isLoading ? 'Logging in...' : 'Log In'}
//             </Button>
//           </form>
//           <Divider>or</Divider>
//           <Button
//             onClick={() => signIn('google')}
//             startIcon={
//               <Image
//                 src='/images/logos/google.png'
//                 alt='Google'
//                 width={20}
//                 height={20}
//               />
//             }
//           >
//             Sign in with Google
//           </Button>
//         </div>
//       </div>
//       <ToastContainer position='top-right' autoClose={5000} />
//     </div>
//   )
// }

// export default Login

=======
>>>>>>> kajalBranch


'use client'

// React Imports
import { useEffect, useState } from 'react'

// Next Imports
import Link from 'next/link'
import { useParams, useRouter } from 'next/navigation'
import Image from 'next/image'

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
import { object, pipe, string, email, minLength, nonEmpty } from 'valibot'
// import { toast, ToastContainer } from 'react-toastify'
import toast, { Toaster } from 'react-hot-toast'

import 'react-toastify/dist/ReactToastify.css'

// Component Imports
import Logo from '@components/layout/shared/Logo'

// Hook Imports
import { useSettings } from '@core/hooks/useSettings'

// Config & Utils
import themeConfig from '@configs/themeConfig'
import axiosInstance from '@/utils/axiosinstance'
import { signIn } from 'next-auth/react'
import { getLocalizedUrl } from '@/utils/i18n'
import classNames from 'classnames'
import { setCookie } from 'cookies-next'

const schema = object({
  email: pipe(string(), minLength(1, 'Email is required'), email('Enter a valid email')),
  password: pipe(string(), nonEmpty('Password is required'))
})

const Login = ({ mode }) => {
  const [isPasswordShown, setIsPasswordShown] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const router = useRouter()
<<<<<<< HEAD
  const { lang: locale } = useParams()
  // const locale = params?.lang || 'en'
=======

  const {lang: locale} = useParams()
>>>>>>> kajalBranch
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

  useEffect(() => {
    setIsPasswordShown(false)
  }, [])

  const handleClickShowPassword = () => setIsPasswordShown(show => !show)

  const onSubmit = async data => {
    setIsLoading(true)

    try {
      const response = await axiosInstance.post('/user/login', {
        email: data.email,
        password: data.password
      })

      if (response?.data?.status === 200) {
        const { token, user } = response.data.data || {}


        setCookie('token', token, {
          path: '/',
          maxAge: 60 * 60 * 24,
          sameSite: 'lax',
          secure: true
        })

        // ✅ Store userData in cookie
        const userData = {
          id: user?.id || '',
          name: user?.user_name || '',
          email: user?.email || '',
          role: user?.role || null,
          // isAdmin: user?.is_admin || false
          isAdmin: user?.isAdmin || false

        }

        setCookie('userData', JSON.stringify(userData), {
          path: '/',
          maxAge: 60 * 60 * 24,
          sameSite: 'lax',
          secure: true
        })

        // ✅ Store menu permissions in cookie
        const menuPerms = userData.isAdmin ? ['all'] : user?.role?.menu_perm || []

        setCookie('menu_perm', JSON.stringify(menuPerms), {
          path: '/',
          maxAge: 60 * 60 * 24,
          sameSite: 'lax',
          secure: true
        })

       toast.success(response?.data?.message || 'Login successful!')
<<<<<<< HEAD
        router.push(`/${locale}/dashboards/crm`)
=======

      //  router.push(`/${locale}/dashboards/crm`)
      router.push(getLocalizedUrl('/dashboards/crm', locale))


>>>>>>> kajalBranch
      } else {
        toast.error(response?.data?.message || 'Login failed. Please try again.')
      }
    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        'Login failed. Check your credentials and try again.'
      toast.error(errorMessage)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className='flex bs-full justify-center'>
      {/* Left side with background image */}

      <div
        className={classNames(
          'flex bs-full items-center justify-center flex-1 min-bs-[100dvh] relative p-6 max-md:hidden bg-[url(/images/login.png)] bg-no-repeat bg-center bg-contain',
          {
            'border-ie': settings.skin === 'bordered'
          }
        )}
      ></div>

      {/* Right side with login form */}
      <div className='flex justify-center items-center bs-full bg-backgroundPaper p-6 md:p-12 md:is-[480px]'>
        <div className='absolute block-start-5 inline-start-6'>
          <Logo />
        </div>
        <div className='flex flex-col gap-5 w-full'>
          <form noValidate onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-5'>
            <Controller
              name='email'
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  label='User ID'
                  error={!!errors.email}
                  helperText={errors.email?.message}
                  autoComplete='off'
                />
              )}
            />
            <Controller
              name='password'
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  label='Password'
                  type={isPasswordShown ? 'text' : 'password'}
                  error={!!errors.password}
                  helperText={errors.password?.message}
                  autoComplete='off'
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position='end'>
                        <IconButton
                          onClick={handleClickShowPassword}
                          edge='end'
                          aria-label={isPasswordShown ? 'Hide password' : 'Show password'}
                        >
                          <i className={isPasswordShown ? 'ri-eye-off-line' : 'ri-eye-line'} />
                        </IconButton>
                      </InputAdornment>
                    )
                  }}
                />
              )}
            />
            <Typography className='text-end'>
              {locale && (
                <Link href={getLocalizedUrl('/forgot-password', locale)}>
                  Forgot password?
                </Link>
              )}
            </Typography>
            <Button
              variant='contained'
              type='submit'
              disabled={isLoading}
              suppressHydrationWarning
            >
              {isLoading ? 'Logging in...' : 'Log In'}
            </Button>
          </form>
          {/* <Divider>or</Divider>
          <Button
            onClick={() => signIn('google')}
            startIcon={
              <Image
                src='/images/logos/google.png'
                alt='Google'
                width={20}
                height={20}
              />
            }
          >
            Sign in with Google
          </Button> */}
        </div>
      </div>
     <Toaster position="top-right" reverseOrder={false} />
    </div>
  )
}

export default Login





