type Callback = (...args: any[]) => void;
type EventStore = Record<string, Callback[]>;  

const eventStore: EventStore = {};

export const on = (event: string, callback: Callback): void => {
  if (!eventStore[event]) {
    eventStore[event] = [];
  }
  if (!eventStore[event].includes(callback)) {
    eventStore[event].push(callback);
  }
};


export const off = (event: string, callback: Callback): void => {
  if (!eventStore[event]) return;
  eventStore[event] = eventStore[event].filter(cb => cb !== callback);  
};

export const emit = (event: string, ...args: any[]): void => {
  if (!eventStore[event]) return;
  eventStore[event].forEach(cb => cb(...args));  
};
