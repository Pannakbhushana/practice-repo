import "../styles/Auth.css";
import { Link } from "react-router-dom";

const SignupPage = () => {
    return (
        <div className="auth-page">
            <div className="auth-card">
                <div className="auth-brand">
                    <div className="brand-icon">✓</div>
                    <h1>TaskFlow</h1>
                </div>

                <div className="auth-heading">
                    <h2>Create an account</h2>
                    <p>Start organizing your tasks today.</p>
                </div>

                <div className="auth-form">
                    <div className="form-group">
                        <label>Full name</label>
                        <input
                            type="text"
                            placeholder="Enter your name"
                        />
                    </div>

                    <div className="form-group">
                        <label>Email address</label>
                        <input
                            type="email"
                            placeholder="Enter your email"
                        />
                    </div>

                    <div className="form-group">
                        <label>Password</label>
                        <input
                            type="password"
                            placeholder="Create a password"
                        />
                    </div>

                    <div className="form-group">
                        <label>Confirm password</label>
                        <input
                            type="password"
                            placeholder="Confirm your password"
                        />
                    </div>

                    <button className="primary-btn">
                        Create Account
                    </button>
                </div>

                <p className="auth-switch">
                    Already have an account?{" "}
                    <Link to="/login">Sign in</Link>
                </p>
            </div>

            <div className="auth-footer">
                Organize your day. Accomplish more.
            </div>
        </div>
    );
}

export default SignupPage;
