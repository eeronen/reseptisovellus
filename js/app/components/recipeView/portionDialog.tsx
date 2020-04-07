import * as React from "react";
import { Modal } from "../../commonComponents/modalDialog";

export const PortionDialog: React.FC<{
    ingredientName: string;
    cancelFn: () => void;
    setFunction: (quantity: number) => void;
}> = props => {
    const getValueFromInput = () =>
        Number((document.getElementById("modal-input") as HTMLInputElement).value);

    return (
        <Modal>
            <div className="modal-dialog__background">
                <div className="modal-dialog">
                    <div className="modal-dialog__header">Muuta aineksen määrää</div>
                    <div className="modal-dialog__message">
                        {props.ingredientName}:
                        <input
                            className="modal-dialog__input"
                            type="number"
                            id="modal-input"
                            min="0"
                            max="100000"
                            onKeyDown={event =>
                                event.key === "Enter"
                                    ? props.setFunction(getValueFromInput())
                                    : null
                            }
                        />
                    </div>
                    <div className="modal-dialog__footer">
                        <div className="modal-dialog__footer__buttons">
                            <button
                                className="modal-dialog__secondary-button"
                                onClick={props.cancelFn}
                            >
                                Peruuta
                            </button>
                            <button
                                className="modal-dialog__primary-button"
                                onClick={() => props.setFunction(getValueFromInput())}
                            >
                                Ok
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </Modal>
    );
};
