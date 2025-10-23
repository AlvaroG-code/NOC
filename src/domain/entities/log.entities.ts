export enum LogSeverityLevel {
    low = "low",
    medium = "medium",
    high = "high",
}

export class LogEntity {
    public level: LogSeverityLevel;
    public message: string;
    public createdAt: Date;

    constructor(message: string, level: LogSeverityLevel) {
        this.message = message;
        this.level = level;
        this.createdAt = new Date();
    }

    static fromJson = (json: string): LogEntity => {
        const { level, message, createdAt } = JSON.parse(json);
        if (!message) throw new Error("Invalid log JSON: missing message");
        if (!level) throw new Error("Invalid log JSON: missing level");
        if (!createdAt) throw new Error("Invalid log JSON: missing createdAt");

        const log = new LogEntity(message, level);
        log.createdAt = new Date(createdAt);
        return log;
    };

    static fromObject = (object: { [key: string]: any }): LogEntity => {
        const { message, level, createdAt } = object;
        const log = new LogEntity(message, level);
        return log;
    };
}
