import { DataTypes } from 'sequelize';

export default function model(sequelize: any) {
    const attributes : any = {
        token : { type: DataTypes.STRING },
        expires : { type : DataTypes.DATE },
        created : { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
        createdByIp : { type: DataTypes.STRING },
        revoked : { type: DataTypes.DATE },
        revokedByIp : { type: DataTypes.STRING },
        replacedByToken : { type: DataTypes.STRING }, // Fixed: Added missing comma here
        // in refresh-token.model.ts
        isExpired : {
            type: DataTypes.VIRTUAL,
            get(this: any) { 
                return Date.now() >= this.expires; 
            }
        },
        isActive : {
            type: DataTypes.VIRTUAL,
            get(this: any) { 
                return !this.revoked && !this.isExpired; 
            }
        }
    };

    const options = { timestamps: false };
    return sequelize.define('RefreshToken', attributes, options);
}