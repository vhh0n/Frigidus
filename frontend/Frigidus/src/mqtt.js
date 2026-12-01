import mqtt from 'mqtt';
const MQTT_BROKER_URL = 'wss://1fc6157e6caf4d6b86e34770d9f83882.s1.eu.hivemq.cloud:8884/mqtt';
const MQTT_USERNAME = import.meta.env.VITE_MQTT_USER;
const MQTT_PASSWORD = import.meta.env.VITE_MQTT_PASS;
// Tópicos originais do Principal
export const TOPICO_UMIDADE = 'projeto/14/umidade';
export const TOPICO_TEMPERATURA = 'projeto/14/temperatura';
export const TOPICO_NIVEL_BOIA = 'projeto/14/nivel';
// Tópicos do Frigidus
export const TOPICO_FRIGIDUS_UMIDADE = 'projeto/30/umidade';
export const TOPICO_FRIGIDUS_TEMPERATURA = 'projeto/30/temperatura';
export const TOPICO_ESTADO_LED = 'projeto/30/estadoLed';
const TOPICOS = [
    TOPICO_UMIDADE,
    TOPICO_TEMPERATURA,
    TOPICO_NIVEL_BOIA,
    TOPICO_FRIGIDUS_UMIDADE,
    TOPICO_FRIGIDUS_TEMPERATURA,
    TOPICO_ESTADO_LED
];
let cliente = null;
const listeners = {};
const ultimasMensagens = {};
const statusListeners = new Set();
let statusAtual = 'conectando';
function notificarStatus(status) {
    statusAtual = status;
    statusListeners.forEach((cb) => cb(status));
}
export function conectarMqtt() {
    if (cliente) return cliente;
    if (!MQTT_USERNAME || !MQTT_PASSWORD) {
        console.error('MQTT: configure VITE_MQTT_USER e VITE_MQTT_PASS no .env.local');
        notificarStatus('credenciais ausentes');
        return null;
    }
    cliente = mqtt.connect(MQTT_BROKER_URL, {
        username: MQTT_USERNAME,
        password: MQTT_PASSWORD,
        clientId: 'frigidus_front_' + Math.random().toString(16).slice(2),
        keepalive: 60,
        clean: true,
        reconnectPeriod: 3000,
        connectTimeout: 10000
    });
    cliente.on('connect', () => {
        console.log('MQTT conectado');
        notificarStatus('conectado');
        cliente.subscribe(TOPICOS, (erro) => {
            if (erro) {
                console.error('MQTT: erro ao assinar:', erro.message);
            } else {
                console.log('MQTT: inscrito nos tópicos:', TOPICOS);
            }
        });
    });
    cliente.on('message', (topic, payload) => {
        const texto = payload.toString();
        ultimasMensagens[topic] = texto;
        console.log('MQTT recebido:', topic, texto);
        listeners[topic]?.forEach((cb) => cb(texto));
    });
    cliente.on('reconnect', () => notificarStatus('reconectando'));
    cliente.on('offline', () => notificarStatus('offline'));
    cliente.on('close', () => notificarStatus('desconectado'));
    cliente.on('error', (erro) => console.error('MQTT erro:', erro.message));
    return cliente;
}
export const estaConectado = () => !!cliente?.connected;
export function onMessage(topic, callback) {
    if (!listeners[topic]) {
        listeners[topic] = new Set();
    }
    listeners[topic].add(callback);
    if (ultimasMensagens[topic] !== undefined) {
        callback(ultimasMensagens[topic]);
    }
    return () => listeners[topic].delete(callback);
}
export function onStatus(callback) {
    statusListeners.add(callback);
    callback(statusAtual);
    return () => statusListeners.delete(callback);
}
export function publicar(topic, message, { retain = false, qos = 0 } = {}) {
    return new Promise((resolve, reject) => {
        if (!cliente?.connected) {
            return reject(new Error('Cliente MQTT não está conectado'));
        }
        cliente.publish(topic, String(message), { retain, qos }, (erro) => {
            erro ? reject(erro) : resolve();
        });
    });
}
conectarMqtt();