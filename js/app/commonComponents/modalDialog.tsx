import * as React from "react";
import * as ReactDOM from "react-dom";
import { noop } from "underscore";

interface IGenericDialog {
    header?: string;
    message?: string;
}

export function showErrorDialog(error: IGenericDialog) {
    const errorHeader = error.header || "Otsikko";
    const errorMessage = error.message || "Tuntematon virhe";

    ReactDOM.render(
        <ErrorDialog header={errorHeader} message={errorMessage} />,
        document.getElementById("modal-root")
    );
}

export function hideDialog() {
    ReactDOM.render(null, document.getElementById("modal-root"));
}

function ErrorDialog(props) {
    return (
        <div className="modal-dialog__background">
            <div className="error-dialog">
                <div className="error-dialog__header">{props.header}</div>
                <div className="error-dialog__message">{props.message}</div>
                <div className="error-dialog__footer">
                    <div className="error-dialog__footer__buttons">
                        <button
                            className="error-dialog__primary-button"
                            onClick={redirectToFrontpage}
                        >
                            Sulje
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

function redirectToFrontpage() {
    window.location.replace(window.location.origin);
}

interface IModalDialog extends IGenericDialog {
    primaryAction: Function;
}
export function showModalDialog(props: IModalDialog) {
    const headerText = props.header || "Imoitus";
    const messageText = props.message || "";
    const primaryAction = props.primaryAction || noop;

    ReactDOM.render(
        <ModalDialog header={headerText} message={messageText} primaryAction={primaryAction} />,
        document.getElementById("modal-root")
    );
}

function ModalDialog(props) {
    const onPrimaryClick = () => {
        props.primaryAction();
        hideDialog();
    };
    return (
        <div className="modal-dialog__background">
            <div className="modal-dialog">
                <div className="modal-dialog__header">{props.header}</div>
                <div className="modal-dialog__message">{props.message}</div>
                <div className="modal-dialog__footer">
                    <div className="modal-dialog__footer__buttons">
                        <button className="modal-dialog__primary-button" onClick={onPrimaryClick}>
                            Ok
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

const modalRoot = document.getElementById("modal-root");

export class Modal extends React.Component {
    el: any;

    constructor(props) {
        super(props);
        this.el = document.createElement("div");
    }

    componentDidMount() {
        modalRoot.appendChild(this.el);
    }

    componentWillUnmount() {
        modalRoot.removeChild(this.el);
    }

    render() {
        return ReactDOM.createPortal(this.props.children, this.el);
    }
}
