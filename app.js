const { createApp, onMounted, onUnmounted, ref } = Vue;

class PubSub {
  constructor() {
    this.channels = new Map();
  }

  subscribe(topic, listener) {
    if (!this.channels.has(topic)) {
      this.channels.set(topic, new Set());
    }
    this.channels.get(topic).add(listener);

    return () => {
      this.channels.get(topic)?.delete(listener);
    };
  }

  publish(topic, payload) {
    this.channels.get(topic)?.forEach((listener) => listener(payload));
  }
}

const bus = new PubSub();
const TOPIC = 'widget.communication';

createApp({
  setup() {
    const message = ref('Hello from publisher');
    const latestMessage = ref('');
    const history = ref([]);
    let unsubscribe = null;

    const publish = () => {
      const event = {
        content: message.value,
        sentAt: new Date().toLocaleTimeString(),
      };

      bus.publish(TOPIC, event);
    };

    onMounted(() => {
      unsubscribe = bus.subscribe(TOPIC, (event) => {
        latestMessage.value = `${event.content} (${event.sentAt})`;
        history.value.unshift(latestMessage.value);
      });
    });

    onUnmounted(() => {
      if (unsubscribe) {
        unsubscribe();
      }
    });

    return {
      history,
      latestMessage,
      message,
      publish,
    };
  },
}).mount('#app');
