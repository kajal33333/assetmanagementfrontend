'use client'
import { useState } from 'react'

import { useRouter } from 'next/navigation'



import classnames from 'classnames'

import { CirclePlus, List, QrCode } from 'lucide-react'


import NavToggle from './NavToggle'
import NavSearch from '@components/layout/shared/search'
import ModeDropdown from '@components/layout/shared/ModeDropdown'
import NotificationsDropdown from '@components/layout/shared/NotificationsDropdown'
import UserDropdown from '@components/layout/shared/UserDropdown'

// Icon Imports


// Utils
import { verticalLayoutClasses } from '@layouts/utils/layoutClasses'
import QrScan from '@/components/qr-scan/QrScan'

const NavbarContent = () => {

  const router = useRouter()
  const [open, setOpen] = useState(false)
 
  const handleScanResult = (result) => {
    console.log('Scanned:', result) 
  }

  return (
    <div className={classnames(verticalLayoutClasses.navbarContent, 'flex items-center justify-between is-full')}>
      <div className='w-[26%] shadow-[0_0_1px_1px_#00000047] py py-[6px] px-[10px] rounded-[30px]'>
        <NavToggle />
        <NavSearch />
      </div>
      <div className='flex items-center gap-1'>
        <ul className='flex items-center gap-3'>
          <li
            onClick={() => router.push('/asset-managements/add-asset')}
            className='cursor-pointer list-none flex items-center gap-[6px] shadow-[0_0_1px_1px_#00000047] py-[6px] px-[10px] rounded-[30px]'
          >
            Add Asset
            <CirclePlus width={18} height={18} />
          </li>

          <li
            onClick={() => router.push('/asset-managements/asset-list')}
            className='cursor-pointer list-none flex items-center gap-[6px] shadow-[0_0_1px_1px_#00000047] py-[6px] px-[10px] rounded-[30px]'
          >
            Asset List
            <List width={18} height={18} />
          </li>
        {/* <li className='list-none flex shadow-[0_0_1px_1px_#00000047] py-[6px] px-[10px] rounded-[30px]'>
            <QrCode width={18} height={18} />
          </li> */}
            <>
          <li   onClick={() => setOpen(true)} className='list-none flex shadow-[0_0_1px_1px_#00000047] py py-[6px] px-[10px] rounded-[30px] hover:cursor-pointer'>
            <QrCode width={18} height={18} />
          </li>
          <QrScan open={open} onClose={() => setOpen(false)} onScan={handleScanResult} />
          </>
        </ul>
        <div className='flex items-center'>
          {/* <LanguageDropdown /> */}
          <ModeDropdown />
          {/* <ShortcutsDropdown shortcuts={shortcuts} /> */}
          <NotificationsDropdown notifications={[]} />
          <UserDropdown />
        </div>
      </div>
    </div>
  )
}

export default NavbarContent
