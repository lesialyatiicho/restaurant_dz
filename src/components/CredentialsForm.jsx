import { useState } from "react";
import PropTypes from "prop-types";

export default function CredentialsForm({ title, initialLogin = "" }) {
    const [login, setLogin] = useState(initialLogin);
    const [password, setPassword] = useState("");
    const [show, setShow] = useState(false);

    return (
        <div className="card">
            <div className="cardHeader">
                <h3 className="cardTitle">{title}</h3>
                <button className="btn" onClick={() => setShow((p) => !p)}>
                    {show ? "Hide" : "Show"}
                </button>
            </div>

            <div className="cardBody">
                <div className="grid2">
                    <label className="field">
                        <span className="label">Login</span>
                        <input className="input" value={login} onChange={(e) => setLogin(e.target.value)} />
                    </label>

                    <label className="field">
                        <span className="label">Password</span>
                        <input
                            className="input"
                            type={show ? "text" : "password"}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </label>
                </div>

                <div style={{ marginTop: 12 }}>
                    <div className="row">
                        <span className="label">Current login</span>
                        <b>{login || "(empty)"}</b>
                    </div>
                    <div className="row">
                        <span className="label">Current password</span>
                        <b>{password ? "•".repeat(password.length) : "(empty)"}</b>
                    </div>
                </div>
            </div>
        </div>
    );
}

CredentialsForm.propTypes = {
    title: PropTypes.string.isRequired,
    initialLogin: PropTypes.string,
};
