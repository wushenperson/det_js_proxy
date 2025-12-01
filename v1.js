function isProxy(obj) {
  let prop = "_p_";
  Object.defineProperty(obj, prop, {
    get() {
      return this;
    },
    configurable: true,
  });
  let r = obj[prop];
  if (r !== obj) {
    return true;
  }
  return false;
}

var a = new Proxy({}, {}),
  b = {},
  c = new Proxy(
    {},
    {
      get(target, p, receiver) {
        return target[p];
      },
    }
  ),
  d = new Proxy(
    {},
    {
      get(target, p, receiver) {
        return Reflect.get(target, p, target);
      },
    }
  );
console.log(isProxy(a), isProxy(b), isProxy(c), isProxy(d));
