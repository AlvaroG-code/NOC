import { LogModel } from "../../data/mongo/models/log.model";
import { LogDatasource } from "../../domain/datasources/log.datasource";
import {
    LogEntity,
    LogSeverityLevel,
} from "../../domain/entities/log.entities";

// ...existing code...
export class MongoLogDatasource implements LogDatasource {
    async saveLog(log: LogEntity): Promise<void> {
        const newLog = await LogModel.create(log);
    }
    async getLogs(level: LogSeverityLevel): Promise<LogEntity[]> {
        // antes: const logs = await LogModel.find({ level: LogSeverityLevel });
        const logs = await LogModel.find({ level }).lean().exec();

        return (logs as any[]).map((mongoLog) =>
            LogEntity.fromObject(mongoLog)
        );
    }
}
// ...existing code...
