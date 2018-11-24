import * as React from "react";
import { Route } from "react-router-dom";
import { bindAll } from "../utils/bindAll";
import { login, checkTokenValidity } from "../services/authService";

export class PrivateRoute extends React.Component<
    any,
    { isLoggedIn: boolean; isLoaded: boolean; isFirstTry: boolean }
> {
    constructor(props) {
        super(props);
        this.state = {
            isLoaded: false,
            isLoggedIn: false,
            isFirstTry: true,
        };

        this.checkAuthenthication();

        bindAll(this, "handleLogin", "LoginPage");
    }

    async checkAuthenthication() {
        try {
            const isValid = await checkTokenValidity(localStorage.getItem("auth_token"));
            this.setState({
                isLoaded: true,
                isLoggedIn: isValid,
            });
        } catch (error) {
            this.setState({
                isLoaded: true,
                isLoggedIn: false,
            });
        }
    }

    render() {
        if (this.state.isLoaded) {
            return (
                <Route
                    path={this.props.path}
                    render={props =>
                        this.state.isLoggedIn ? (
                            <this.props.component {...props} />
                        ) : (
                            <this.LoginPage />
                        )
                    }
                />
            );
        } else {
            return null;
        }
    }

    LoginPage() {
        return (
            <div className="content">
                <div className="login-header">Salasana vaaditaan</div>
                <div className="login-page__content">
                    <input
                        id="password-input"
                        type="password"
                        className={
                            this.state.isFirstTry
                                ? "password-input"
                                : "password-input incorrect-password"
                        }
                        onKeyPress={event => {
                            if (event.key === "Enter") {
                                this.handleLogin();
                            }
                        }}
                    />
                    {this.state.isFirstTry ? null : (
                        <div className="login-incorrect-password-text">Virheellinen salasana</div>
                    )}
                    <button className="submitbutton login" onClick={this.handleLogin}>
                        Kirjaudu
                    </button>
                </div>
            </div>
        );
    }

    async handleLogin() {
        const password = (document.getElementById("password-input") as HTMLInputElement).value;
        this.setState({
            isLoaded: false,
        });

        try {
            await login(password);

            this.setState({
                isLoggedIn: true,
                isLoaded: true,
            });
        } catch (error) {
            this.setState({
                isLoggedIn: false,
                isLoaded: true,
                isFirstTry: false,
            });
        }
    }
}
