import "../styles/Auth.css";
import { Link } from "react-router-dom";

const LoginPage = () => {
    return (
        <div className="auth-page">
            <div className="auth-card">
                <div className="auth-brand">
                    <div className="brand-icon">✓</div>
                    <h1>TaskFlow</h1>
                </div>

                <div className="auth-heading">
                    <h2>Welcome back!</h2>
                    <p>Sign in to continue managing your tasks.</p>
                </div>

                <div className="auth-form">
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
                            placeholder="Enter your password"
                        />
                    </div>

                    <div className="auth-options">
                        <label className="remember-option">
                            <input type="checkbox" />
                            Remember me
                        </label>
                        <a href="#">Forgot password?</a>
                    </div>

                    <button className="primary-btn">
                        Sign In
                    </button>
                </div>

                <p className="auth-switch">
                    Don't have an account?{" "}
                    <Link to="/signup">Create account</Link>
                </p>
            </div>

            <div className="auth-footer">
                Organize your day. Accomplish more.
            </div>
        </div>
    );
}

export default LoginPage;
