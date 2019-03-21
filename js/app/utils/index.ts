export * from "./inputUtils";

export function bindAll(thisObject: any, ...methods: string[]) {
    methods.forEach(
        methodName => (thisObject[methodName] = thisObject[methodName].bind(thisObject))
    );
    return thisObject;
}

export function classNames(classes: { [className: string]: boolean }) {
    return Object.keys(classes)
        .filter(className => classes[className])
        .join(" ");
}
