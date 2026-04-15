import { Avatar } from 'primereact/avatar';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ImageComponentProps, ImageShape, ImageSize, ImageType } from 'shared-types';
import { appImages } from '../../../../domain';
import { Image } from 'primereact/image';

export const useImageHook = (props: ImageComponentProps) => {
    const {
        type = ImageType.image,
        source = '',
        alt = ImageType.image,
        size = ImageSize.large,
        shape = ImageShape.circle,
        width = '100%',
        height = 'auto',
        style = {},
        container = {},
        className = '',
    } = { ...props };

    const imgRef = useRef<HTMLImageElement | null>(null);

    const [src, setSrc] = useState(source);
    const srcRef = useRef(source);
    srcRef.current = src;

    const [loaded, setLoaded] = useState(null);
    const loadedRef = useRef(null);
    loadedRef.current = loaded;

    useEffect(() => {
        if (imgRef.current) {
            imgRef.current.addEventListener('load', handleLoad);
            imgRef.current.addEventListener('error', handleError);

            return () => {
                if (imgRef.current) {
                    imgRef.current.removeEventListener('load', handleLoad);
                    imgRef.current.removeEventListener('error', handleError);
                }
            };
        }
    }, [imgRef?.current]);

    useEffect(() => {
        if (source) {
            setSrc(source);
        }
    }, [source]);

    const handleError = () => {
        setSrc(appImages.notFound);
    };

    const handleLoad = () => {
        setLoaded(true);
    };

    const renderImage = useMemo(() => {
        let component = null;
        switch (type) {
            case ImageType.image:
                component = (
                    <img
                        src={srcRef?.current}
                        alt={alt}
                        width={width}
                        height={height}
                        className={`fadeIn ${className}`}
                        onError={handleError}
                        onLoad={handleLoad}
                        style={{ ...style }}
                    />
                );
                break;
            case ImageType.preview:
                component = (
                    <Image
                        src={srcRef?.current}
                        alt={alt}
                        width={width}
                        height={height}
                        className={`fadeIn ${className}`}
                        onError={handleError}
                        onLoad={handleLoad}
                        imageStyle={{ ...style }}
                        preview
                    />
                );
                break;
            case ImageType.avatar:
                component = <Avatar image={srcRef?.current} shape={shape} size={size} className={`fadeIn ${className}`} />;
                break;
            default:
                break;
        }
        return component;
    }, [srcRef?.current, width, height]);

    return {
        container,
        renderImage,
    };
};
