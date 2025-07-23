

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


