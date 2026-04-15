import { TabPanel } from 'primereact/tabview'
import React, { useEffect, useMemo, useRef, useState } from 'react'
import { TabsComponentProps } from 'shared-types'
import { colors } from '../../../../domain'

export const useTabsHook = (props: TabsComponentProps) => {

    const {
        tabs,
        tint = colors.primary,
        currentIndex = 0,
        disabled = true,
        container = {},
        displayTabs = true,
        scrollable = true,
        className = '',
        onChangeTab
    } = { ...props }

    const [activeIndex, setActiveIndex] = useState(currentIndex)
    const activeIndexRef = useRef(currentIndex)
    activeIndexRef.current = activeIndex

    useEffect(() => {
        setActiveIndex(currentIndex)
    }, [
        currentIndex
    ])

    const renderTabs = useMemo(() => {
        if (tabs?.length > 0) {
            return tabs.map((item, index) => (
                <TabPanel
                    key={`renderTabs_${item.code}_${index + 1}`}
                    header={item.name}
                    contentClassName='fadeIn mainContainer'
                    visible={true}
                >
                    {item?.extraData?.component}
                </TabPanel>
            ))
        }
        return null
    }, [
        disabled,
        tabs
    ])

    const onChange = (e) => {
        setActiveIndex(e.index)
        onChangeTab?.(tabs[e.index])
    }

    return {
        className,
        displayTabs,
        scrollable,
        activeIndexRef,
        container,
        onChange,
        renderTabs
    }
}