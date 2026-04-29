import config from '../config.json';
import mysql from 'mysql2/promise';
import { Sequelize } from 'sequelize';

// Import models - standard practice uses these names
import accountModel from '../accounts/account.model';
import refreshTokenModel from '../accounts/refresh-token.model';

const db: any = {};
export default db;

initialize();

async function initialize() {
    // 1. Fixed: Destructure 'port' (matching your config.json)
    const { host, port, user, password, database } = config.database;
    
    // 2. Fixed: Use 'port' instead of 'post' in the connection
    const connection = await mysql.createConnection({ host, port, user, password });

    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${database}\`;`);

    // 3. Connect Sequelize
    const sequelize = new Sequelize(database, user, password, { 
        host, 
        port, 
        dialect: 'mysql' 
    });

    // 4. Fixed: Match variable names to imports (no 'accoount' typo)
    db.Account = accountModel(sequelize);
    db.RefreshToken = refreshTokenModel(sequelize);

    // 5. Define relationships
    db.Account.hasMany(db.RefreshToken, { onDelete: 'CASCADE' });
    db.RefreshToken.belongsTo(db.Account);

    // Sync models to the database
    await sequelize.sync();
}