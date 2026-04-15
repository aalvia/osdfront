import React from 'react';
import { CatalogData, CatalogKey, ElementIteration, IconFamily } from 'shared-types';
import { IconComponent } from '../../components';

type CatalogStrategy = (item: CatalogData, base: ElementIteration) => ElementIteration;

const buildBaseItem = (item: CatalogData): ElementIteration => ({
    code: item.idDetail,
    name: item.code,
    description: undefined,
    extraData: {
        code: item.code,
        icon: undefined,
        color: undefined,
        abbreviation: undefined,
        value: undefined,
    },
});

const safeSplit = (value?: string, expectedParts = 0): string[] => {
    if (!value) return [];
    const parts = value.split('|');
    return parts.length >= expectedParts ? parts : [];
};

const getCost = (data: string) => {
    const regex = /\d+(?:\.\d+)?/;
    const match = regex.exec(data);
    const value = Number.parseFloat(match?.[0] ?? '0');
    return value;
};

const catalogStrategies: Partial<Record<CatalogKey, CatalogStrategy>> = {
    [CatalogKey.shardTopology]: (item, base) => {
        const [name, iconFamily, iconName, iconColor, theme, description] = safeSplit(item.code, 6);
        return {
            ...base,
            name: name ?? base.name,
            description: item.value,
            extraData: {
                ...base.extraData,
                icon:
                    iconFamily && iconName ? (
                        <IconComponent family={iconFamily as IconFamily} name={iconName} color={iconColor} />
                    ) : undefined,
                color: iconColor,
                theme,
                description,
            },
        };
    },
    [CatalogKey.shardNodePerformanceTier]: (item, base) => {
        const [name, description] = safeSplit(item.code, 2);
        return {
            ...base,
            name: name ?? base.name,
            description,
            extraData: {
                ...base.extraData,
                value: item.value,
                cost: getCost(item.value),
            },
        };
    },
    [CatalogKey.shardNodeBackupPolicies]: (item, base) => ({
        ...base,
        name: item.value?.trim()?.length > 1 ? `${base.name} +${item.value}` : base.name,
        extraData: {
            cost: getCost(item.value),
        },
    }),
    [CatalogKey.shardNodeEngineDB]: (item, base) => ({
        ...base,
        extraData: {
            ...base.extraData,
            value: item.value,
        },
    }),
    [CatalogKey.shardRegions]: (item, base) => ({
        ...base,
        description: item.value,
    }),
    [CatalogKey.environments]: (item, base) => ({
        ...base,
        name: item.value,
    }),
};

export const shardCatalogKeyExtractor = (item: CatalogData): ElementIteration => {
    const base = buildBaseItem(item);
    const strategy = catalogStrategies[item.nameCatalog as CatalogKey];
    return strategy ? strategy(item, base) : base;
};
