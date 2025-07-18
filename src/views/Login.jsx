

// 'use client'

// // React Imports
// import { useState } from 'react'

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

// // Config Imports
// import themeConfig from '@configs/themeConfig'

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
//   password: pipe(
//     string(),
//     nonEmpty('This field is required'),
//    // minLength(9, 'Password must be at least 8 characters long')
//   )
// })

// const Login = ({ mode }) => {
//   // States
//   const [isPasswordShown, setIsPasswordShown] = useState(false)
//   const [isLoading, setIsLoading] = useState(false)

//   // Vars
//   const darkImg = '/images/pages/auth-v2-mask-1-dark.png'
//   const lightImg = '/images/pages/auth-v2-mask-1-light.png'
//   const darkIllustration = '/images/illustrations/auth/v2-login-dark.png'
//   const lightIllustration = '/images/illustrations/auth/v2-login-light.png'
//   const borderedDarkIllustration = '/images/illustrations/auth/v2-login-dark-border.png'
//   const borderedLightIllustration = '/images/illustrations/auth/v2-login-light-border.png'

//   // Hooks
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

//   const authBackground = useImageVariant(mode, lightImg, darkImg)

//   const characterIllustration = useImageVariant(
//     mode,
//     lightIllustration,
//     darkIllustration,
//     borderedLightIllustration,
//     borderedDarkIllustration
//   )

//   const handleClickShowPassword = () => setIsPasswordShown(show => !show)

//   const onSubmit = async data => {
//     setIsLoading(true)

//     try {
//       const response = await axiosInstance.post('/user/login', {
//         email: data.email,
//         password: data.password
//       })

//       if (response.status === 200) {

// const res = await signIn('credentials', {

//      email: "admin@materialize.com",
//      password: "admin",
//      redirect: false
//     })

//         if (response.data.token) {
//           localStorage.setItem('token', response.data.token)
//         }


//         toast.success(response.data.message || 'Login successful!')



//        router.push('/dashboards/crm')
//       }
//     } catch (error) {
//       toast.error(error.response?.data?.message || 'Login failed. Please check your credentials.')
//     } finally {
//       setIsLoading(false)
//     }
//   }

//   return (
//     <div className='flex bs-full justify-center'>

//       <ToastContainer
//         position="top-right"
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
//       >
//       </div>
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
//                   onChange={e => {
//                     field.onChange(e.target.value)
//                   }}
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
//                   id='login-password'
//                   type={isPasswordShown ? 'text' : 'password'}
//                   onChange={e => {
//                     field.onChange(e.target.value)
//                   }}
//                   slotProps={{
//                     input: {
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
//                     }
//                   }}
//                   {...(errors.password && { error: true, helperText: errors.password.message })}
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
//             onClick={() => signIn('google')}
//           >
//             Sign in with Google
//           </Button>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default Login























// Activeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee

// 'use client'

// // React Imports
// import { useState } from 'react'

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
// import { object, pipe, string, email, minLength, nonEmpty } from 'valibot'
// import { toast, ToastContainer } from 'react-toastify'
// import 'react-toastify/dist/ReactToastify.css'

// // Component Imports
// import Logo from '@components/layout/shared/Logo'

// // Hook Imports
// import { useSettings } from '@core/hooks/useSettings'
// import { useImageVariant } from '@core/hooks/useImageVariant'

// // Config & Utils
// import themeConfig from '@configs/themeConfig'
// import axiosInstance from '@/utils/axiosinstance'
// import { signIn } from 'next-auth/react'
// import { getLocalizedUrl } from '@/utils/i18n'

// const schema = object({
//   email: pipe(string(), minLength(1, 'Email is required'), email('Enter a valid email')),
//   password: pipe(string(), nonEmpty('Password is required'))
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

//   const handleClickShowPassword = () => setIsPasswordShown(show => !show)

//   const onSubmit = async data => {
//     setIsLoading(true)

//     try {
//       const response = await axiosInstance.post('/user/login', {
//         email: data.email,
//         password: data.password
//       })

//       if (response?.data?.status === 200) {
//         const user = response?.data?.user


//         localStorage.setItem('token', response?.data?.token)
//         // localStorage.setItem('menu_perm', JSON.stringify(user?.role?.menu_perm || []))

//         if (user?.role?.menu_perm) {
//   localStorage.setItem('menu_perm', JSON.stringify(user.role.menu_perm))
// }


//         toast.success(response?.data?.message || 'Login successful!')
//         router.push('/en/dashboards/crm')
//       }
//     } catch (error) {
//       console.log("error",error)
//       toast.error(error.response?.data?.message || 'Login failed. Check credentials.')
//     } finally {
//       setIsLoading(false)
//     }
//   }

//   return (
//     <div className='flex bs-full justify-center'>
//       <ToastContainer position="top-right"  />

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
//                   InputProps={{
//                     endAdornment: (
//                       <InputAdornment position='end'>
//                         <IconButton onClick={handleClickShowPassword}>
//                           <i className={isPasswordShown ? 'ri-eye-off-line' : 'ri-eye-line'} />
//                         </IconButton>
//                       </InputAdornment>
//                     )
//                   }}
//                 />
//               )}
//             />
//             <Typography className='text-end'>
//               <Link href={getLocalizedUrl('/forgot-password', locale)}>Forgot password?</Link>
//             </Typography>
//             <Button variant='contained' type='submit' disabled={isLoading}>
//               {isLoading ? 'Logging in...' : 'Log In'}
//             </Button>
//           </form>
//           <Divider>or</Divider>
//           <Button onClick={() => signIn('google')}>
//             <img src='/images/logos/google.png' width={20} /> Sign in with Google
//           </Button>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default Login







// ------------------------------------------------------------Start Code-----------------------------------------------------------------------------



"use client";

// React Imports
import { useEffect, useState } from "react";

// Next Imports
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";

// MUI Imports
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";

// Third-party Imports
import { Controller, useForm } from "react-hook-form";
import { valibotResolver } from "@hookform/resolvers/valibot";
import { object, pipe, string, email, minLength, nonEmpty } from "valibot";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Component Imports
import Logo from "@components/layout/shared/Logo";

// Hook Imports
import { useSettings } from "@core/hooks/useSettings";

// Config & Utils
import themeConfig from "@configs/themeConfig";
import axiosInstance from "@/utils/axiosinstance";
import { signIn } from "next-auth/react";
import { getLocalizedUrl } from "@/utils/i18n";

const schema = object({
  email: pipe(string(), minLength(1, "Email is required"), email("Enter a valid email")),
  password: pipe(string(), nonEmpty("Password is required")),
});

const Login = ({ mode }) => {
  const [isPasswordShown, setIsPasswordShown] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const router = useRouter();
  const params = useParams();
  const locale = params?.lang || "en";

  const { settings } = useSettings();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: valibotResolver(schema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  useEffect(() => {
    // Reset states to ensure consistent hydration
    setIsPasswordShown(false);
  }, []);

  const handleClickShowPassword = () => setIsPasswordShown((show) => !show);

  const onSubmit = async (data) => {
    setIsLoading(true);

    try {
      const response = await axiosInstance.post("/user/login", {
        email: data.email,
        password: data.password,
      });

      if (response?.data?.status === 200) {
        const { token, user } = response.data.data || {};

        if (!token || !user) {
          throw new Error("Invalid response structure");
        }

        localStorage.setItem("token", token);

        const userData = {
          id: user?.id || "",
          name: user?.user_name || "",
          email: user?.email || "",
          role: user?.role || null,
          isAdmin: user?.is_admin || false,
        };
        localStorage.setItem("userData", JSON.stringify(userData));

        if (userData.isAdmin) {
          localStorage.setItem("menu_perm", JSON.stringify(["all"]));
        } else {
          const menuPerms = user?.role?.menu_perm || [];
          if (menuPerms.length === 0) {
            toast.warning("This user has no permissions assigned");
          }
          localStorage.setItem("menu_perm", JSON.stringify(menuPerms));
        }

        toast.success(response?.data?.message || "Login successful!");
        router.push("/en/dashboards/crm");
      } else {
        toast.error(response?.data?.message || "Login failed. Please try again.");
      }
    } catch (error) {
      console.error("Login error:", error);
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Login failed. Check your credentials and try again.";
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex bs-full justify-center">
      <div className="flex justify-center items-center bs-full bg-backgroundPaper p-6 md:p-12 md:is-[480px]">
        <div className="absolute block-start-5 inline-start-6">
          <Logo />
        </div>
        <div className="flex flex-col gap-5 w-full">
          <form noValidate onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
            <Controller
              name="email"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  label="User ID"
                  error={!!errors.email}
                  helperText={errors.email?.message}
                  autoComplete="off"
                  inputProps={{
                    'data-form-ignore': 'true',
                    suppressHydrationWarning: true
                  }}
                />
              )}
            />
            <Controller
              name="password"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  label="Password"
                  type={isPasswordShown ? "text" : "password"}
                  error={!!errors.password}
                  helperText={errors.password?.message}
                  autoComplete="off"
                  inputProps={{
                    'data-form-ignore': 'true',
                    suppressHydrationWarning: true
                  }}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={handleClickShowPassword}
                          edge="end"
                          aria-label={isPasswordShown ? "Hide password" : "Show password"}
                        >
                          <i className={isPasswordShown ? "ri-eye-off-line" : "ri-eye-line"} />
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />
              )}
            />
            <Typography className="text-end">
              {locale && (
                <Link href={getLocalizedUrl("/forgot-password", locale)}>
                  Forgot password?
                </Link>
              )}
            </Typography>
            <Button
              variant="contained"
              type="submit"
              disabled={isLoading}
              suppressHydrationWarning
            >
              {isLoading ? "Logging in..." : "Log In"}
            </Button>
          </form>
          <Divider>or</Divider>
          <Button
            onClick={() => signIn("google")}
            suppressHydrationWarning
            startIcon={
              <Image
                src="/images/logos/google.png"
                alt="Google"
                width={20}
                height={20}
                style={{ width: 'auto', height: 'auto' }}
              />
            }
          >
            Sign in with Google
          </Button>
        </div>
      </div>
      <ToastContainer position="top-right" autoClose={5000} />
    </div>
  );
};

export default Login;

// ---------------------------------------------------------END CODE---------------------------------------------------------



