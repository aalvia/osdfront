import React from 'react';
import { FloatMessageStyles } from '.';

interface FloatMessageComponentProps {
    className?: string;
    title: string;
    caretPosition?: 'right' | 'left'
}

export const FloatMessageComponent = (props: FloatMessageComponentProps) => {
    const { className, title, caretPosition } = props;

    return (
        <div className={`${className} ${FloatMessageStyles.container}`}>
            <span>{title}</span>
            <div className={`${FloatMessageStyles.triangle} ${caretPosition === 'right' ? FloatMessageStyles.triangle_right : FloatMessageStyles.triangle_left}`}></div>
        </div>    
    );
}