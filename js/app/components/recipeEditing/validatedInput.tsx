import * as React from "react";

interface ValidatedInputProps {
    className?: string;
    name?: string;
    type?: string;
    value: string | number;
    onChange: any;
    validators: ((input: string | number) => any)[];
    onKeyDown?: any;
}

export const ValidatedInput: React.SFC<ValidatedInputProps> = props => {
    const { validators, className, ...inputProps } = props;
    const validatedClassName = className.concat(
        " ",
        satisfyAllValidators(validators, props.value) ? "valid" : "invalid"
    );

    return (
        <div className="validated-input">
            <input className={validatedClassName} {...inputProps} />
        </div>
    );
};

const satisfyAllValidators = (validators, input) => {
    return validators.every(validator => validator(input));
};
