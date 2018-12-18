export function bindAll(object: any, ...methods: string[]) {
    methods.forEach(methodName => (object[methodName] = object[methodName].bind(object)));
    return object;
}
