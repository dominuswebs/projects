function messageDispatcher(eventName, message) {
  const event = new CustomEvent(eventName, {
    detail: { message: message },
  });
  document.dispatchEvent(event);
}

export { messageDispatcher };
