import { useEffect, useState } from 'react';

const PostcardEnvelope = ({ scrollProgress }) => {
    const [flapRotation, setFlapRotation] = useState(0);

    useEffect(() => {
        // Calculate flap rotation based on scroll progress
        // Flap starts opening at 33% scroll and fully opens at 66% scroll
        if (scrollProgress < 0.33) {
            setFlapRotation(0);
        } else if (scrollProgress >= 0.33 && scrollProgress <= 0.66) {
            const openProgress = (scrollProgress - 0.33) / 0.33;
            setFlapRotation(openProgress * 180); // Rotate from 0 to 180 degrees
        } else {
            setFlapRotation(180);
        }
    }, [scrollProgress]);

    return (
        <div className="envelope-3d">
            <div className="envelope">
                {/* Envelope Body */}
                <div className="envelope-body">
                    {/* Addressing */}
                    <div className="envelope-address">To: Anusha</div>

                    {/* Stamp */}
                    <div className="envelope-stamp">
                        <div>
                            SPECIAL<br />
                            INVITE<br />
                            2026
                        </div>
                    </div>
                </div>

                {/* Envelope Flap - Opens with scroll */}
                <div
                    className="envelope-flap"
                    style={{
                        transform: `rotateX(${flapRotation}deg)`
                    }}
                />
            </div>
        </div>
    );
};

export default PostcardEnvelope;
