import React from "react";
import ReactDOM from "react-dom";

export function showErrorDialog(error) {
    const errorHeader = error.header || "Otsikko";
    const errorMessage = error.msg || "serveriin ei saatu yhteyttä";

    ReactDOM.render(
        <ErrorDialog header={errorHeader} message={errorMessage} />,
        document.getElementById("modal-root")
    )
}

export function hideErrorDialog() {
    ReactDOM.render(null, document.getElementById("modal-root"))
}

function ErrorDialog(props) {
    return <div className="modal-dialog__background">
    <div className="error-dialog">
        <div className="error-dialog__header">{props.header}</div>
        <div className="error-dialog__message">{props.message}</div>
        <div className="error-dialog__footer">
            <div className="error-dialog__footer__buttons">
                <button className="error-dialog__primary-button" onClick={hideErrorDialog}>Sulje</button>
            </div>
        </div>
    </div>
    </div>
}

export function ModalDialog(props) {
    console.log("modal dialog")
    return <div className="modal-dialog__background">
    <div className="modal-dialog">
        <div className="modal-dialog__header">{props.header}</div>
        <div className="modal-dialog__message">{props.message}</div>
        <div className="modal-dialog__footer">
            <div className="modal-dialog__footer__buttons">
                <button className="modal-dialog__primary-button" onClick={hideErrorDialog}>Sulje</button>
            </div>
        </div>
    </div>
    </div>
}
