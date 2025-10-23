import { PrismaClient } from "./generated/prisma";
import { MongoDatabase } from "./data/mongo/init";
import { Server } from "./presentation/server";
import "dotenv/config";

(async () => {
    await main();
})();

async function main() {
    await MongoDatabase.connect({
        mongoUrl: process.env.MONGO_URL ?? "",
        dbName: process.env.MONGO_DB_NAME ?? "",
    });

    const prisma = new PrismaClient();

    const newLog = await prisma.logModel.create({
        data: {
            level: "HIGH",
            message: "Test message",
        },
    });

    const logs = await prisma.logModel.findMany({
        where: {
            level: "LOW",
        },
    });

    console.log("Logs:", logs);

    Server.start();
}
