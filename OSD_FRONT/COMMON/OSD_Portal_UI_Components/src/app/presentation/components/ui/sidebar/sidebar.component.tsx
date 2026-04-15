import React from 'react';
import { Sidebar } from 'react-pro-sidebar';
import { Outlet } from 'react-router-dom';
import { SidebarComponentProps } from 'shared-types';
import { SidebarStyles, useSidebarHook } from '.';
import { colors } from '../../../../domain';
import { Breadcrumbs } from '../breadcrumb';
import { ButtonComponent } from '../buttons';
import { MainHeaderComponent, SidebarHeaderComponent } from '../headers';

export const SidebarComponent = (props: SidebarComponentProps) => {
    const {
        collapsedRef,
        toggledRef,
        breakingRef,
        paddingPages,
        transitionDuration,
        onChangeToggle,
        onChangeCollapse,
        onChangeBreaking,
        renderToggle,
        renderMenuItems,
    } = useSidebarHook(props);

    return (
        <div className={SidebarStyles.container}>
            <Sidebar
                collapsed={collapsedRef?.current}
                toggled={toggledRef?.current}
                onBackdropClick={onChangeToggle}
                breakPoint="md"
                onBreakPoint={onChangeBreaking}
                backgroundColor={colors.secondary}
                transitionDuration={transitionDuration}
            >
                <SidebarHeaderComponent
                    onPressCollapse={onChangeCollapse}
                    breaking={breakingRef?.current}
                    collapse={collapsedRef?.current}
                />
                {renderMenuItems}
            </Sidebar>
            {!breakingRef?.current ? (
                <div
                    className={SidebarStyles.overlay}
                    style={{
                        left: collapsedRef?.current ? 55 : 225,
                        transition: `left ${transitionDuration / 1000}s ease`,
                    }}
                >
                    <ButtonComponent
                        icon={!collapsedRef?.current ? 'pi pi-angle-left' : 'pi pi-angle-right'}
                        container={{
                            color: colors.white,
                            backgroundColor: colors.primary,
                            padding: 8,
                            paddingLeft: 12,
                            paddingRight: 12,
                            marginLeft: 5,
                            marginRight: 'auto',
                        }}
                        onPressButton={() => onChangeCollapse(!collapsedRef?.current)}
                    />
                </div>
            ) : null}
            <div className={`${SidebarStyles.main} mainContainer`}>
                <MainHeaderComponent leftContent={renderToggle} />
                <Breadcrumbs />
                <div
                    className={`${SidebarStyles.content} mainContainer`}
                    style={{
                        padding: paddingPages,
                    }}
                >
                    <Outlet />
                </div>
            </div>
        </div>
    );
};
