let logs: any[] = [];

export function logAction(intent: any, status: string, message: string) {
  logs.unshift({
    intent,
    status,
    message,
    time: new Date().toLocaleTimeString(),
  });
}

export function getLogs() {
  return logs;
}