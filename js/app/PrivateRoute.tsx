import React from "react";
import { Redirect, Route } from "react-router-dom";
import * as $ from 'jquery';
import { environment } from '../environments/environment'

const auth = {
    isAuthenthicated: false,
    login() {
        this.isAuthenthicated = true;
    },
    logout() {
        this.isAuthenthicated = false;
    }
}

export function PrivateRoute({component: Component, ...rest}) {
    return <Route {...rest} render={props =>
        auth.isAuthenthicated
        ? <Component {...props} />
        : <Redirect to={{pathname: "/kirjaudu"}} />
    } />
}

export function checkAuthenthication() {
    checkTokenValidity(localStorage.getItem("auth_token")).then(isValid => {
        auth.isAuthenthicated = isValid;
    });
}

export function LoginPage(props:any) {
    return <div className="content">
    <div className="login-header">Salasana vaaditaan
        <input id="password-input" type="password" className="password-input" />
        <button className="submitbutton submit" onClick={() => {
            const password = (document.getElementById("password-input") as HTMLInputElement).value;
            onSubmit(password)
        }}>Kirjaudu</button>
    </div>
    </div>
}

function onSubmit(password:any) {
    login(password).then(() => {
        window.location.replace(window.location.origin + "/#/hallitse");        
    });
}

function login(password: string) {
    return $.ajax({
        type: "post",
        url: environment.apiUrl + "/login",
        data: JSON.stringify({password}),
        contentType: "application/json"
    }).then((res: any) => {
        if (res !== "Unathorized") {
            localStorage.setItem('auth_token', res);
            auth.login()
        }
    });
}

function checkTokenValidity(token) {
    return $.ajax({
        type: "post",
        url: environment.apiUrl + "/check_token",
        data: JSON.stringify({token}),
        contentType: "application/json"
    }).then((res: any) => {
        if (res === "OK") {
            return true;
        } else {
            return false;
        }
    }).catch(() => {
        return false;
    });
}

