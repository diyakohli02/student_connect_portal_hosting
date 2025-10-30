import React from 'react';

const Communities = () => {
    // In a real app, you'd use state for search and filtering
    return (
        <section className="communities-section" style={{ padding: '5rem 0', backgroundColor: '#f5f7fb' }}>
            <div className="container">
                <div className="section-title">
                    <h2>Explore Communities</h2>
                    <p>Join interest-based communities and connect with peers who share your passions.</p>
                </div>

                {/* Search Bar */}
                <div className="search-container" style={{ maxWidth: '600px', margin: '2rem auto', position: 'relative' }}>
                    <input type="text" className="search-input" placeholder="Search communities..." />
                </div>

                {/* Filters */}
                <div className="filters" style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center', margin: '2rem 0' }}>
                    <button className="filter-btn active" data-filter="all">All</button>
                    <button className="filter-btn" data-filter="tech">Technology</button>
                    <button className="filter-btn" data-filter="business">Business</button>
                    <button className="filter-btn" data-filter="arts">Arts</button>
                    <button className="filter-btn" data-filter="sports">Sports</button>
                </div>

                <div className="communities-grid">
                    {/* Tech Community */}
                    <div className="community-card" data-category="tech">
                        <div className="community-header" style={{ background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)', padding: '2rem', color: 'white' }}>
                            <h3>Tech Innovators</h3>
                            <div className="community-stats" style={{ display: 'flex', gap: '1.5rem', fontSize: '0.9rem', opacity: '0.9' }}>
                                <span>👥 250 Members</span>
                                <span>📅 Founded: Jan 2023</span>
                            </div>
                        </div>
                        <div className="community-body">
                            <p className="community-description">A community for tech enthusiasts, developers, and innovators to collaborate on projects and share knowledge.</p>
                            <div className="community-tags">
                                <span className="community-tag">Programming</span>
                                <span className="community-tag">Innovation</span>
                                <span className="community-tag">Technology</span>
                            </div>
                            <div className="community-members" style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--light-gray)' }}>
                                <small>Active Members</small>
                                <div className="member-avatars" style={{ display: 'flex', alignItems: 'center', marginTop: '0.5rem' }}>
                                    <div className="member-avatar" style={{ width: '30px', height: '30px', borderRadius: '50%', background: 'var(--light-gray)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', marginRight: '-10px', border: '2px solid white' }}>RK</div>
                                    <div className="member-avatar" style={{ width: '30px', height: '30px', borderRadius: '50%', background: 'var(--light-gray)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', marginRight: '-10px', border: '2px solid white' }}>AS</div>
                                    <div className="member-avatar" style={{ width: '30px', height: '30px', borderRadius: '50%', background: 'var(--light-gray)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', marginRight: '-10px', border: '2px solid white' }}>NP</div>
                                    <span className="more-members" style={{ background: 'var(--light-gray)', color: 'var(--gray)', fontSize: '0.8rem', padding: '0.2rem 0.5rem', borderRadius: '12px', marginLeft: '1rem' }}>+247 more</span>
                                </div>
                            </div>
                            <div className="community-actions" style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                                <button className="btn btn-primary">Join Community</button>
                                <button className="btn btn-outline">Learn More</button>
                            </div>
                        </div>
                    </div>

                    {/* Business Community */}
                    <div className="community-card" data-category="business">
                        <div className="community-header" style={{ background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)', padding: '2rem', color: 'white' }}>
                            <h3>Business Leaders</h3>
                            <div className="community-stats" style={{ display: 'flex', gap: '1.5rem', fontSize: '0.9rem', opacity: '0.9' }}>
                                <span>👥 180 Members</span>
                                <span>📅 Founded: Mar 2023</span>
                            </div>
                        </div>
                        <div className="community-body">
                            <p className="community-description">Connect with aspiring entrepreneurs and business minds to discuss startups and management.</p>
                            <div className="community-tags">
                                <span className="community-tag">Business</span>
                                <span className="community-tag">Entrepreneurship</span>
                                <span className="community-tag">Management</span>
                            </div>
                            <div className="community-members" style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--light-gray)' }}>
                                <small>Active Members</small>
                                <div className="member-avatars" style={{ display: 'flex', alignItems: 'center', marginTop: '0.5rem' }}>
                                    <div className="member-avatar" style={{ width: '30px', height: '30px', borderRadius: '50%', background: 'var(--light-gray)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', marginRight: '-10px', border: '2px solid white' }}>PS</div>
                                    <div className="member-avatar" style={{ width: '30px', height: '30px', borderRadius: '50%', background: 'var(--light-gray)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', marginRight: '-10px', border: '2px solid white' }}>AK</div>
                                    <div className="member-avatar" style={{ width: '30px', height: '30px', borderRadius: '50%', background: 'var(--light-gray)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', marginRight: '-10px', border: '2px solid white' }}>SR</div>
                                    <span className="more-members" style={{ background: 'var(--light-gray)', color: 'var(--gray)', fontSize: '0.8rem', padding: '0.2rem 0.5rem', borderRadius: '12px', marginLeft: '1rem' }}>+177 more</span>
                                </div>
                            </div>
                            <div className="community-actions" style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                                <button className="btn btn-primary">Join Community</button>
                                <button className="btn btn-outline">Learn More</button>
                            </div>
                        </div>
                    </div>

                    {/* Arts Community */}
                    <div className="community-card" data-category="arts">
                        <div className="community-header" style={{ background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)', padding: '2rem', color: 'white' }}>
                            <h3>Creative Arts</h3>
                            <div className="community-stats" style={{ display: 'flex', gap: '1.5rem', fontSize: '0.9rem', opacity: '0.9' }}>
                                <span>👥 150 Members</span>
                                <span>📅 Founded: Feb 2023</span>
                            </div>
                        </div>
                        <div className="community-body">
                            <p className="community-description">A space for artists, designers, and creative minds to showcase work and collaborate on projects.</p>
                            <div className="community-tags">
                                <span className="community-tag">Art</span>
                                <span className="community-tag">Design</span>
                                <span className="community-tag">Creativity</span>
                            </div>
                            <div className="community-members" style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--light-gray)' }}>
                                <small>Active Members</small>
                                <div className="member-avatars" style={{ display: 'flex', alignItems: 'center', marginTop: '0.5rem' }}>
                                    <div className="member-avatar" style={{ width: '30px', height: '30px', borderRadius: '50%', background: 'var(--light-gray)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', marginRight: '-10px', border: '2px solid white' }}>MK</div>
                                    <div className="member-avatar" style={{ width: '30px', height: '30px', borderRadius: '50%', background: 'var(--light-gray)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', marginRight: '-10px', border: '2px solid white' }}>SP</div>
                                    <div className="member-avatar" style={{ width: '30px', height: '30px', borderRadius: '50%', background: 'var(--light-gray)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', marginRight: '-10px', border: '2px solid white' }}>RJ</div>
                                    <span className="more-members" style={{ background: 'var(--light-gray)', color: 'var(--gray)', fontSize: '0.8rem', padding: '0.2rem 0.5rem', borderRadius: '12px', marginLeft: '1rem' }}>+147 more</span>
                                </div>
                            </div>
                            <div className="community-actions" style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                                <button className="btn btn-primary">Join Community</button>
                                <button className="btn btn-outline">Learn More</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Communities;
