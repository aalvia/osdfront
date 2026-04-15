import React, { useMemo, useState } from "react";
import { TabsVerticalStyles } from ".";

export const useTabsVerticalHook = (props) => {
    const { tabs } = props;
    const [activeIndex, setActiveIndex] = useState(0);

    const renderTabView = useMemo(() => {
        return (
            <div className={TabsVerticalStyles.vertical_tab_view}>
                <div className={TabsVerticalStyles.tab_list}>
                    {
                        tabs.map((tab, index) => (
                            <button
                                key={index}
                                className={`${TabsVerticalStyles.tab_item} ${activeIndex === index ? TabsVerticalStyles.active : ""}`}
                                onClick={() => setActiveIndex(index)}
                            >
                                {tab.name}
                            </button>
                        ))
                    }
                </div>
                <div className={TabsVerticalStyles.tab_content}>
                    {tabs[activeIndex]?.content}
                </div>
            </div>
        );
    }, [activeIndex, tabs]);

    return {
        renderTabView
    }
}