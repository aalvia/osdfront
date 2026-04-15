import React from 'react';
import { PreloaderStyles } from '.';
import { appImages } from '../../../../domain';

export const PreloaderComponent = () => {
    return (
        <div id="preloader">
            <div id="ctn-preloader" className={PreloaderStyles.ctn_preloader}>
                <div className={PreloaderStyles.animation_preloader}>
                    <div className={PreloaderStyles.osd_spinner}>
                        <img src={appImages.icon} alt="OSDental Logo" width={146} height={146} />
                    </div>
                    <div className={PreloaderStyles.txt_loading}>
                        <span data-text-preloader="L" className={PreloaderStyles.letters_loading}>
                            L
                        </span>
                        <span data-text-preloader="O" className={PreloaderStyles.letters_loading}>
                            O
                        </span>
                        <span data-text-preloader="A" className={PreloaderStyles.letters_loading}>
                            A
                        </span>
                        <span data-text-preloader="D" className={PreloaderStyles.letters_loading}>
                            D
                        </span>
                        <span data-text-preloader="I" className={PreloaderStyles.letters_loading}>
                            I
                        </span>
                        <span data-text-preloader="N" className={PreloaderStyles.letters_loading}>
                            N
                        </span>
                        <span data-text-preloader="G" className={PreloaderStyles.letters_loading}>
                            G
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
};
