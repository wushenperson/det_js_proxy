function isProxy(obj) {
  try {
    structuredClone(obj);
    return false;
  } catch (e) {
    console.log(e);
    return true;
  }
}

var a = {},
  b = new Proxy({}, {});

console.log(isProxy(a), isProxy(b), isProxy(globalThis));
debugger
