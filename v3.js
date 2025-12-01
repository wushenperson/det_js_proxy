function isProxy(obj) {
  let prop = "has";
  let flag = "_*_";
  Object.defineProperty(Object.prototype, prop, {
    value: function () {
      return true;
    },
    configurable: true,
  });
  let res = false;
  if (flag in obj) {
    res = true;
  }
  delete Object.prototype[prop];
  return res;
}
console.log(isProxy(document), isProxy(new Proxy(document, {})));
