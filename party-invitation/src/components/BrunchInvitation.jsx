import { useState, useEffect } from 'react';

function BrunchInvitation() {
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        // Trigger loading animation after component mounts
        const timer = setTimeout(() => {
            setLoaded(true);
        }, 100);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="brunch-container">
            {/* Background with BRUNCH PARTY stripes */}
            <div className="brunch-background">
                <div className="brunch-text-background">PLACEMENT</div>
                <div className="party-text-background">PARTY</div>
            </div>

            {/* Main invitation card */}
            <div className={`invitation-card-wrapper ${loaded ? 'loaded' : ''}`}>
                {/* Handwritten "Brunch" overlay - top */}
                <div className={`handwritten-brunch ${loaded ? 'animate-in' : ''}`}>
                    PLACEMENT
                </div>

                {/* Main card content */}
                <div className={`main-card ${loaded ? 'slide-in' : ''}`}>
                    {/* Header */}
                    <div className={`card-header-text ${loaded ? 'fade-in-1' : ''}`}>
                        HELLO, ANUSHA JII! YOU ARE<br />
                        INVITED TO OUR PARTY
                    </div>

                    {/* Date Section */}
                    <div className={`detail-section ${loaded ? 'fade-in-2' : ''}`}>
                        <div className="label-blue">DATE</div>
                        <div className="detail-line"></div>
                        <div className="detail-text">17 JANUARY 2026</div>
                    </div>

                    {/* Address Section */}
                    <div className={`detail-section ${loaded ? 'fade-in-3' : ''}`}>
                        <div className="label-blue">ADDRESS</div>
                        <div className="detail-line"></div>
                        <div className="detail-text">KUKAS......</div>
                    </div>

                    {/* Dress Code Section */}
                    <div className={`detail-section ${loaded ? 'fade-in-4' : ''}`}>
                        <div className="label-blue">DRESS CODE</div>
                        <div className="detail-line"></div>
                        <div className="detail-text">CASUAL SHIRT OR DRESS</div>
                    </div>
                </div>

                {/* Handwritten "Party" overlay - bottom */}
                <div className={`handwritten-party ${loaded ? 'animate-in-delay' : ''}`}>
                    Party
                </div>
            </div>
        </div>
    );
}

export default BrunchInvitation;
