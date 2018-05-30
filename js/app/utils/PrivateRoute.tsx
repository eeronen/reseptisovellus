import React from "react";
import { Redirect, Route } from "react-router-dom";
import * as $ from "jquery";
import { environment } from "../../environments/environment";
import { LoadingSpinner } from "../commonComponents/loadSpinner";
import _ from "underscore";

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

        _.bindAll(this, "handleLogin", "LoginPage");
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
            return <LoadingSpinner />;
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

function login(password: string) {
    return $
        .ajax({
            type: "post",
            url: environment.apiUrl + "/login",
            data: JSON.stringify({ password }),
            contentType: "application/json",
        })
        .then((res: any) => {
            if (res !== "Unathorized") {
                localStorage.setItem("auth_token", res);
            }
        });
}

function checkTokenValidity(token) {
    return $
        .ajax({
            type: "post",
            url: environment.apiUrl + "/check_token",
            data: JSON.stringify({ token }),
            contentType: "application/json",
        })
        .then((res: any) => {
            if (res === "OK") {
                return true;
            } else {
                return false;
            }
        })
        .catch(() => {
            return false;
        });
}
