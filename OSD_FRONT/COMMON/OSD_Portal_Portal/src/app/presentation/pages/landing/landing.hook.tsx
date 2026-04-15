import { useNavigation } from 'library-generic'
import React, { useMemo, useRef, useState } from 'react'
import { ElementIteration, NavigationPage } from 'shared-types'
import { appImages, appVideos, ButtonComponent, LandingFooterComponent } from 'ui-components'
import { LandingStyles } from '.'

export const useLandingHook = () => {

    const [displayVideo, setDisplayVideo] = useState(true)
    const displayVideoRef = useRef(true)
    displayVideoRef.current = displayVideo

    const {
        navigateTo
    } = useNavigation()

    const onRedirectAction = (page: string) => {
        navigateTo(page)
    }

    const renderButtons = useMemo(() => {
        if (displayVideoRef?.current) return null
        const buttons: ElementIteration[] = [
            // {
            //     code: NavigationPage.requestDemo,
            //     name: 'Request Demo'
            // },
            {
                code: NavigationPage.signIn,
                name: 'Client Portal',
                extraData: {
                    action: () => onRedirectAction(NavigationPage.signIn)
                }
            }
        ]
        return (
            <div className={`${LandingStyles.buttonsContainer} fadeIn`}>
                {
                    buttons.map((item) => (
                        <ButtonComponent
                            key={item.code}
                            textButton={item.name}
                            isText
                            keyButton={item.code}
                            container={{
                                textDecoration: 'none',
                                fontWeight: 'bold',
                                borderRadius: 5,
                                marginLeft: 5
                            }}
                            onPressButton={() => item?.extraData?.action?.()}
                        />
                    ))
                }
            </div>
        )
    }, [
        displayVideoRef?.current
    ])

    const renderLogo = useMemo(() => {
        if (displayVideoRef?.current) return null
        return (
            <div className='mainContainer fadeIn'>
                <div className={LandingStyles.imageContainer}>
                    <img src={appImages.osdental} alt="OSDental Logo" />
                </div>
            </div>
        )
    }, [
        displayVideoRef?.current
    ])

    const renderFooter = useMemo(() => {
        if (displayVideoRef?.current) return null
        return (
            <LandingFooterComponent />
        )
    }, [
        displayVideoRef?.current
    ])

    const onEndedIntro = () => {
        setDisplayVideo(false)
    }

    const renderVideo = useMemo(() => {
        if (!displayVideoRef?.current) return null
        return (
            <video
                className='mainContainer fadeIn'
                autoPlay
                width="100%"
                height="100%"
                muted
                onEnded={onEndedIntro}
            >
                <source width='100%' height='100%' src={appVideos.intro} type="video/mp4" />
            </video>
        )
    }, [
        displayVideoRef?.current
    ])

    return {
        renderLogo,
        renderVideo,
        renderButtons,
        renderFooter,
        displayVideoRef
    }
}