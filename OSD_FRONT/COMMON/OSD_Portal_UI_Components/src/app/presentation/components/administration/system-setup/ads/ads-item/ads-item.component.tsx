import React from 'react'
import { AdsItemComponentProps, IconFamily, ImageType, TypeDateFormat } from 'shared-types';
import { AdsItemStyles, useAdsItemHook } from '.';
import { CardComponent, IconComponent, ImageComponent, TextEllipsisComponent } from '../../../../ui';
import { dateToFormatDate } from '../../../../../../application';
import { colors } from '../../../../../../domain';

export const AdsItemComponent = (props: AdsItemComponentProps) => {

    const {
        source,
        adsName,
        startDate,
        endDate,
        onPressRemove
    } = useAdsItemHook(props)

    return (
        <CardComponent container={{
            margin: 5,
            marginTop: 10,
            borderWidth: 1,
            borderColor: colors.lavender,
            borderStyle: 'solid'
        }}>
            <div className={AdsItemStyles.container}>
                <ImageComponent
                    type={ImageType.avatar}
                    source={source}
                    container={{
                        marginRight: 10,
                        display: 'flex',
                        alignItems: 'center'
                    }}
                />
                <div className={AdsItemStyles.content}>
                    <TextEllipsisComponent
                        text={adsName}
                        numberLines={1}
                    />
                    <TextEllipsisComponent
                        text={`${dateToFormatDate(startDate, TypeDateFormat.format)} - ${dateToFormatDate(endDate, TypeDateFormat.format)}`}
                        numberLines={1}
                    />
                </div>
                <div
                    className={AdsItemStyles.button}
                >
                    <span onClick={onPressRemove}>
                        <IconComponent
                            family={IconFamily.ion5}
                            name='IoCloseOutline'
                            container={{
                                paddingTop: 0,
                                paddingBottom: 0
                            }}
                            color={colors.darkLight}
                        />
                    </span>
                </div>
            </div>
        </CardComponent>
    );
}