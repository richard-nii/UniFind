'use strict';

// In-process event bus (C4 L3, src/shared). Library still to be chosen
// (ADR-001); this Node EventEmitter wrapper is a placeholder.

const { EventEmitter } = require('node:events');

function createEventBus() {
  const emitter = new EventEmitter();
  return {
    publish(eventName, payload) {
      emitter.emit(eventName, payload);
    },
    subscribe(eventName, handler) {
      emitter.on(eventName, handler);
      return () => emitter.off(eventName, handler);
    },
  };
}

module.exports = { createEventBus };
