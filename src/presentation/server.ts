import { CheckService } from "../domain/use-cases/checks/check-service";
import { FileSystemDatasource } from "../infrastructure/datasources/file-system.datasource";
import { MongoLogDatasource } from "../infrastructure/datasources/mongo-log.datasource";
import { PostgresLogDatasource } from "../infrastructure/datasources/postgres-log.datasource";
import { LogRepositoryImpl } from "../infrastructure/repositories/log.repository.impl";
import { CronService } from "./cron/cron-service";
import { EmailService } from "./email/email.service";

const LogRepository = new LogRepositoryImpl(
    // new FileSystemDatasource());
    // new MongoLogDatasource()
    new PostgresLogDatasource()
);

export class Server {
    public static start() {
        console.log("Server started...");

        //mandar email
        const emailService = new EmailService(LogRepository);
        emailService.sendEmailWithFileSystemLogs([
            "torta3run@gmail.com",
            "tortaurc@gmail.com",
        ]);

        CronService.createJob("*/5 * * * * *", () => {
            const url = "https://google.com";
            new CheckService(
                LogRepository,
                () => console.log(`${url} is ok`),
                (error) => console.log(error)
            ).execute(url);
        });
    }
}
