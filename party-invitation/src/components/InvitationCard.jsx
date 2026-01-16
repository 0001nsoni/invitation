import { useEffect, useState } from 'react';

const InvitationCard = ({ scrollProgress }) => {
    const [cardTransform, setCardTransform] = useState({
        translateY: 0,
        scale: 0.7,
        opacity: 0
    });

    useEffect(() => {
        // Card starts sliding out at 66% scroll and fully extends at 100%
        if (scrollProgress < 0.66) {
            setCardTransform({
                translateY: 0,
                scale: 0.7,
                opacity: 0
            });
        } else {
            const slideProgress = (scrollProgress - 0.66) / 0.34;
            const clampedProgress = Math.min(slideProgress, 1);

            setCardTransform({
                translateY: clampedProgress * 200, // Slide down 200px
                scale: 0.7 + (clampedProgress * 0.3), // Scale from 0.7 to 1.0
                opacity: clampedProgress
            });
        }
    }, [scrollProgress]);

    return (
        <div
            className="invitation-card"
            style={{
                transform: `translate(-50%, -50%) translateY(${cardTransform.translateY}px) scale(${cardTransform.scale})`,
                opacity: cardTransform.opacity
            }}
        >
            <div className="card-content">
                {/* Header */}
                <div className="card-header">
                    <div className="card-edition">Special Edition</div>
                    <h1 className="card-title">Breaking News</h1>
                </div>

                {/* Main Event Section */}
                <div className="card-body">
                    <div className="event-section">
                        <h2 className="event-title">JOIN US FOR NEERAJ'S PLACEMENT PARTY</h2>
                        <p className="event-description">
                            It is expected to be the most incredible day of the year. All my friends are invited to join me on this special occasion.
                        </p>

                        {/* Event Details */}
                        <div className="event-details">
                            <div className="detail-item">
                                <div className="detail-icon">📅</div>
                                <div className="detail-content">
                                    <div className="detail-label">Date</div>
                                    <div className="detail-value">17 JAN 2026</div>
                                </div>
                            </div>

                            <div className="detail-item">
                                <div className="detail-icon">⏰</div>
                                <div className="detail-content">
                                    <div className="detail-label">Time</div>
                                    <div className="detail-value">4:30 PM</div>
                                </div>
                            </div>

                            <div className="detail-item">
                                <div className="detail-icon">📍</div>
                                <div className="detail-content">
                                    <div className="detail-label">Venue</div>
                                    <div className="detail-value">The place will be decided on the spot</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Invitation Message */}
                    <div className="invitation-message">
                        <p className="invitation-text">
                            We warmly invite you to join us as we celebrate a special milestone.
                            Your presence will make the occasion even more memorable.
                            Come share the joy, laughter, and moments that will be cherished forever.
                            Let's gather together to celebrate success and new beginnings.
                        </p>
                    </div>

                    {/* Contact Section */}
                    <div className="contact-section">
                        <div className="contact-label">For More Details</div>
                        <div className="contact-number">7627055700</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default InvitationCard;
