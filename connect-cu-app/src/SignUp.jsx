import React from 'react';
import { Link } from 'react-router-dom';

const SignUp = () => {
    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Sign up functionality is not implemented yet.');
    };

    return (
        <section className="connect-section" style={{ padding: '5rem 0', backgroundColor: '#f5f7fb' }}>
            <div className="container">
                <div className="connect-form" style={{ maxWidth: '500px' }}>
                    <div className="section-title" style={{ marginBottom: '2rem' }}>
                        <h2>Create Account</h2>
                        <p>Join ConnectCU today and start networking!</p>
                    </div>
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label className="form-label" htmlFor="name">Full Name</label>
                            <input type="text" id="name" className="form-control" placeholder="Enter your full name" required />
                        </div>
                        <div className="form-group">
                            <label className="form-label" htmlFor="email">University Email</label>
                            <input type="email" id="email" className="form-control" placeholder="your.name@chitkara.edu.in" required />
                        </div>
                        <div className="form-group">
                            <label className="form-label" htmlFor="password">Password</label>
                            <input type="password" id="password" className="form-control" placeholder="Create a password" required />
                        </div>
                        <div className="form-group">
                            <label className="form-label" htmlFor="confirm-password">Confirm Password</label>
                            <input type="password" id="confirm-password" className="form-control" placeholder="Confirm your password" required />
                        </div>
                        <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>Sign Up</button>
                        <p style={{ textAlign: 'center', marginTop: '1.5rem' }}>Already have an account? <Link to="/login">Log In</Link></p>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default SignUp;
