import { LogDatasource } from "../../domain/datasources/log.datasource";
import {
    LogEntity,
    LogSeverityLevel,
} from "../../domain/entities/log.entities";
import { PrismaClient } from "../../generated/prisma";
import { SeverityLevel } from "../../generated/prisma/index";

const prismaClient = new PrismaClient();

const severityEnum = {
    low: SeverityLevel.LOW,
    high: SeverityLevel.HIGH,
    medium: SeverityLevel.MEDIUM,
};

export class PostgresLogDatasource implements LogDatasource {
    async saveLog(log: LogEntity): Promise<void> {
        const level = severityEnum[log.level];

        const newLog = await prismaClient.logModel.create({
            data: {
                ...log,
                level: level,
            },
        });
    }
    async getLogs(level: LogSeverityLevel): Promise<LogEntity[]> {
        const prismaLevel = severityEnum[level];
        const dbLogs = await prismaClient.logModel.findMany({
            where: { level: prismaLevel },
        });

        return dbLogs.map((dbLog) => LogEntity.fromObject(dbLog));
    }
}
