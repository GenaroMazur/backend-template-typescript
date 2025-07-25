import { connect, Mongoose, MongooseOptions } from "mongoose";
import ApplicationModule from "../../domain/interfaces/ApplicationModule";
import { logger } from "../../utils/logger";

export default class MongoConnection implements ApplicationModule {
    public connection: Mongoose | null = null;
    private readonly uri: string;

    constructor(
        uri: string,
        private readonly options: MongooseOptions = {}
    ) {
        this.uri = uri;
    }

    public async start() {
        logger.debug("Starting MongoDb connection...");
        if (this.connection && this.connection.connection.readyState === 1) {
            logger.info(`Base de datos- MongoDB: ya está online 🟢`);
            return;
        }
        this.connection = await connect(this.uri, this.options);
        logger.info(`Base de datos- MongoDB: online 🟢`);
    }

    public async stop() {
        logger.debug("Stopping MongoDb connection...");
        if (this.connection && this.connection.connection.readyState === 0) {
            logger.warn(`Base de datos- MongoDB: ya está offline 🔴`);
            return;
        }
        await this.connection?.disconnect();

        logger.info(`Base de datos- MongoDB: offline 🔴`);
    }
}
