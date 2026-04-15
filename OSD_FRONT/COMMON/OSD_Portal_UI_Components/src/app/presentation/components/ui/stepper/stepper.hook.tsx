import { MenuItem } from "primereact/menuitem";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { ElementIteration, StepperComponentProps } from "shared-types"
import { IconComponent } from "../icon";
import { colors } from "../../../../domain";
import { StepperStyles } from ".";
import { TextEllipsisComponent } from "../text";

export const useStepperHook = (props: StepperComponentProps) => {

    const {
        steps,
        tint = colors.primary,
        stepItemSize = 35,
        currentIndex = 0,
        disabled = true,
        container = {}
    } = { ...props }

    const [activeIndex, setActiveIndex] = useState(currentIndex)
    const activeIndexRef = useRef(currentIndex)
    activeIndexRef.current = activeIndex

    useEffect(() => {
        setActiveIndex(currentIndex)
    }, [
        currentIndex
    ])

    const itemRenderer = (item: ElementIteration, itemIndex) => {
        const isActiveItem = activeIndex === itemIndex;
        const margin = 2
        let styles: React.CSSProperties = {
            borderColor: colors.alabaster,
            borderWidth: 1,
            borderStyle: 'solid',
            backgroundColor: colors.whiteBack,
            color: colors.darkLight,
            borderRadius: 50,
            width: stepItemSize,
            height: stepItemSize,
            justifyContent: 'center',
            alignItems: 'center',
            display: 'flex',
            margin
        }

        if (isActiveItem) {
            styles.color = tint
            styles.borderColor = tint
            styles.backgroundColor = `${tint}33`
            styles.transition = "all 0.5s ease-in-out"
        }
        return (
            <div
                onClick={() => setActiveIndex(itemIndex)}
            >
                <div style={{ ...styles }} >
                    <IconComponent
                        family={item.extraData.icon.family}
                        name={item.extraData.icon.name}
                        color={styles.color}
                        size={(stepItemSize / 2) - 3}
                    />
                </div>
                <TextEllipsisComponent
                    text={item.name}
                    container={{ width: stepItemSize + (margin * 2), position: 'absolute' }}
                    textStyle={{ color: styles.color, textAlign: 'center', fontSize: 10 }}
                />
            </div>
        );
    };

    const items: MenuItem[] = useMemo(() => {
        let auxItems: MenuItem[] = []
        if (steps?.length > 0) {
            auxItems = steps.map((item, index) => ({
                template: () => itemRenderer(item, index)
            }))
        }
        return auxItems
    }, [
        steps,
        activeIndexRef?.current
    ]);

    return {
        disabled,
        items,
        activeIndexRef,
        container,
        setActiveIndex
    }
}