import React from 'react';


export const AnnouncementPage = () => {


    return (
        <div className='mainContainer pl-3 pr-3'>
            <div style={{ position: 'relative', width: '100%', height: '100%', borderRadius: '8px', overflow: 'hidden' }}>
                <iframe
                    src="https://iframes.carestack.com/osdental/upsell-popup"
                    style={{
                        border: 'none',
                        borderRadius: '8px',
                        width: '100%',
                        height: '100%',
                        //minHeight: '62vh'
                    }}
                    sandbox="allow-scripts allow-same-origin allow-forms"
                    loading="lazy"
                    title="Premium Features"
                />
            </div>
        </div>
    );
};