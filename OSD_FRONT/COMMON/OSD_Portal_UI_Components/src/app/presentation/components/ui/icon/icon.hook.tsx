import { consoleLog } from 'library-generic';
import React, { useEffect, useState } from 'react';
import { IconComponentProps, IconFamily } from 'shared-types';
import { colors } from '../../../../domain';

// Map de loaders por familia de iconos
const iconLoaders: Record<IconFamily, () => Promise<any>> = {
    fa6: () => import('react-icons/fa6'),
    fa: () => import('react-icons/fa'),
    ai: () => import('react-icons/ai'),
    bi: () => import('react-icons/bi'),
    bs: () => import('react-icons/bs'),
    ci: () => import('react-icons/ci'),
    cg: () => import('react-icons/cg'),
    di: () => import('react-icons/di'),
    fi: () => import('react-icons/fi'),
    fc: () => import('react-icons/fc'),
    gi: () => import('react-icons/gi'),
    go: () => import('react-icons/go'),
    gr: () => import('react-icons/gr'),
    hi: () => import('react-icons/hi'),
    hi2: () => import('react-icons/hi2'),
    im: () => import('react-icons/im'),
    io: () => import('react-icons/io'),
    io5: () => import('react-icons/io5'),
    lia: () => import('react-icons/lia'),
    lu: () => import('react-icons/lu'),
    md: () => import('react-icons/md'),
    pi: () => import('react-icons/pi'),
    rx: () => import('react-icons/rx'),
    ri: () => import('react-icons/ri'),
    si: () => import('react-icons/si'),
    sl: () => import('react-icons/sl'),
    tb: () => import('react-icons/tb'),
    tfi: () => import('react-icons/tfi'),
    ti: () => import('react-icons/ti'),
    vsc: () => import('react-icons/vsc'),
    wi: () => import('react-icons/wi'),
};

// Valores por defecto
const DEFAULT_ICON_NAME = 'FaCircleQuestion';
const DEFAULT_ICON_FAMILY = IconFamily.fontAwesome6;

export const useIconHook = (props: IconComponentProps) => {
    const {
        family = DEFAULT_ICON_FAMILY,
        name = DEFAULT_ICON_NAME,
        color = colors.darkLight,
        size = 15,
        container = {},
    } = { ...props };

    const [Icon, setIcon] = useState<React.ComponentType<any> | null>(null);

    useEffect(() => {
        let mounted = true;

        const load = async () => {
            try {
                const loader = iconLoaders[family];
                if (!loader) throw new Error(`Icon family "${family}" not supported`);

                const icons = await loader();
                const LoadedIcon = icons[name];
                if (!LoadedIcon) throw new Error(`Icon "${name}" not found in family "${family}"`);

                if (mounted) setIcon(() => LoadedIcon);
            } catch (error) {
                consoleLog('useIconHook', error);
            }
        };

        load();

        return () => {
            mounted = false;
        };
    }, [family, name]);

    return { Icon, size, color, container };
};
